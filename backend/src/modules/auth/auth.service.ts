import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { IBcrypt } from 'src/infra/adapters/bcrypt/bcrypt.interface';
import { Email } from '../user/domain/email.vo';
import { IMailProvider } from 'src/infra/adapters/mail/mail.interface';
import { randomBytes } from 'crypto';
import { MailTemplateService } from 'src/infra/adapters/mail/templates/mail-template.service';

export interface ResetPasswordParams {
  token: string;
  newPassword: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    @Inject(IBcrypt) private readonly hasher: IBcrypt,
    @Inject(IMailProvider) private readonly mailProvider: IMailProvider,
    private readonly mailTemplateService: MailTemplateService,
  ) {}

  async signIn(email: string, pass: string): Promise<{ token: string }> {
    const emailVO = Email.create(email);
    const user = await this.usersService.findByEmail(emailVO);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    if (!user.isEmailVerified()) {
      throw new ForbiddenException('User not verified');
    }
    if (!user.isActive) {
      throw new ForbiddenException('User not active');
    }
    const isPasswordMatching = await this.hasher.compare(pass, user.password);

    if (!isPasswordMatching) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, email: user.email };
    return {
      token: this.jwtService.sign(payload),
    };
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await this.usersService.findByEmail(Email.create(email));
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const token = randomBytes(20).toString('hex');

    const now = new Date();
    now.setHours(now.getHours() + 1);

    await this.usersService.saveResetToken(user.id, token, now);

    const frontUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const resetLink = `${frontUrl}/reset-password?token=${token}`;

    const { html } = this.mailTemplateService.getForgotPasswordEmail(
      user.name,
      resetLink,
    );

    await this.mailProvider.sendMail({
      to: user.email.value,
      subject: 'Recuperação de Senha - Conecta Saberes',
      body: html,
    });
  }

  async resetPassword(dto: ResetPasswordParams): Promise<void> {
    const user = await this.usersService.findByResetToken(dto.token);

    if (!user) {
      throw new BadRequestException('Token inválido ou expirado');
    }

    const hashedPassword = await this.hasher.hash(dto.newPassword);

    await this.usersService.updatePasswordAndClearToken(
      user.id,
      hashedPassword,
    );
  }
}
