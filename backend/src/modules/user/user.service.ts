import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  FindUserParams,
  IUserRepository,
} from './domain/user.repository.interface';
import { User, UserRole } from './domain/user.entity';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { IBcrypt } from 'src/infra/adapters/bcrypt/bcrypt.interface';
import { Email } from './domain/email.vo';
import { randomBytes } from 'node:crypto';
import { IMailProvider } from 'src/infra/adapters/mail/mail.interface';
import { MailTemplateService } from 'src/infra/adapters/mail/templates/mail-template.service';

export interface UserCreateParams {
  email: string;
  password: string;
  name: string;
  userRole: UserRole;
  registration?: number;
}

export interface UpdateUserParams {
  role?: UserRole;
  isActive?: boolean;
}

export interface UpdateProfileParams {
  name?: string;
  password?: string;
}

@Injectable()
export class UsersService {
  constructor(
    @Inject(IBcrypt) private readonly hasher: IBcrypt,
    @Inject(ILogger) private readonly logger: ILogger,
    @Inject(IUserRepository) private readonly userRepository: IUserRepository,
    @Inject(IMailProvider) private readonly mailProvider: IMailProvider,
    private readonly mailTemplateService: MailTemplateService,
  ) {}

  async create(params: UserCreateParams): Promise<User> {
    this.logger.log('USER CREATION INITIATED', UsersService.name);
    const emailVO = Email.create(params.email);
    const hashedPassword = await this.hasher.hash(params.password);
    const activationToken = randomBytes(20).toString('hex');
    const userEntity = User.create({
      name: params.name,
      email: emailVO,
      hashedPassword: hashedPassword,
      registration: params.registration,
      userRole: params.userRole,
      activationToken: activationToken,
    });
    const createdUser = await this.userRepository.createUser(userEntity);

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    const link = `${frontendUrl}/confirm-email?token=${activationToken}`;

    const { html } = this.mailTemplateService.getConfirmationEmail(
      createdUser.name,
      link,
    );

    await this.mailProvider.sendMail({
      to: createdUser.email.value,
      subject: 'Bem-vindo ao Conecta Sabres! Confirme seu e-mail',
      body: html,
    });

    this.logger.log('USER CREATION FINISHED', UsersService.name);
    return createdUser;
  }

  async activateAccount(token: string): Promise<void> {
    const user = await this.userRepository.findByActivationToken(token);
    if (!user) {
      throw new NotFoundException('User not found or Token not found');
    }
    if (user.isEmailVerified()) return;

    const activatedUser = user.confirmEmail();
    await this.userRepository.saveUser(activatedUser);
  }

  async findByEmail(email: Email): Promise<User | null> {
    this.logger.log('FIND BY EMAIL INITIATED', UsersService.name);
    const user = this.userRepository.findByEmail(email);
    this.logger.log('FIND BY EMAIL FINISHED', UsersService.name);
    return user;
  }

  async findById(id: string): Promise<User> {
    this.logger.log('FIND BY ID INITIATED', UsersService.name);
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    this.logger.log('FIND BY ID FINISHED', UsersService.name);
    return user;
  }

  async findAllUsers(
    query: FindUserParams,
  ): Promise<{ users: User[]; total: number; page: number; limit: number }> {
    this.logger.log('FIND PAGINATED USERS', UsersService.name);
    const { page = 1, limit = 10 } = query.paginated || {};
    const [users, total] = await this.userRepository.findAndCountUsers(query);
    this.logger.log('FIND PAGINATED USERS FINISHED', UsersService.name);
    return { users, total, page, limit };
  }

  async findAll(params?: FindUserParams): Promise<User[]> {
    this.logger.log('FIND ALL INITIATED', UsersService.name);
    const users = this.userRepository.findAll(params);
    this.logger.log('FIND ALL FINISHED', UsersService.name);
    return users;
  }

  async updateUser(id: string, data: UpdateUserParams): Promise<User> {
    this.logger.log(`UPDATING USER ${id}`, UsersService.name);

    let userEntity = await this.findById(id);

    if (data.role && data.role !== userEntity.role) {
      userEntity = userEntity.changeRole(data.role);
    }

    if (data.isActive !== undefined && data.isActive !== userEntity.isActive) {
      if (data.isActive) {
        userEntity = userEntity.activate();
      } else {
        userEntity = userEntity.deactivate();
      }
    }

    return this.userRepository.saveUser(userEntity);
  }

  async saveResetToken(
    userId: string,
    token: string,
    expires: Date,
  ): Promise<void> {
    this.logger.log(`SAVING RESET TOKEN FOR USER ${userId}`, UsersService.name);

    const user = await this.findById(userId);

    const userWithToken = user.setResetToken(token, expires);

    await this.userRepository.saveUser(userWithToken);
    this.logger.log(`RESET TOKEN SAVED FOR USER ${userId}`, UsersService.name);
  }

  async findByResetToken(token: string): Promise<User | null> {
    const user = await this.userRepository.findByResetToken(token);

    if (
      user &&
      user.resetPasswordExpires &&
      user.resetPasswordExpires < new Date()
    ) {
      return null;
    }

    this.logger.log(`FIND BY RESET TOKEN FINISHED`, UsersService.name);
    return user;
  }

  async updatePasswordAndClearToken(
    userId: string,
    newHashedPassword: string,
  ): Promise<void> {
    this.logger.log(`UPDATING PASSWORD FOR USER ${userId}`, UsersService.name);

    const user = await this.findById(userId);

    const userUpdated = user.updatePassword(newHashedPassword);

    await this.userRepository.saveUser(userUpdated);
  }

  async updateProfileUser(
    user: { id: string; role: UserRole },
    data: UpdateProfileParams,
  ): Promise<User> {
    this.logger.log(`UPDATING PROFILE FOR USER ${user.id}`, UsersService.name);

    let userEntity = await this.findById(user.id);

    if (data.password) {
      const hashedPassword = await this.hasher.hash(data.password);
      userEntity = userEntity.updatePassword(hashedPassword);
    }

    if (data.name) {
      userEntity = userEntity.changeName(data.name);
    }

    return this.userRepository.saveUser(userEntity);
  }
}
