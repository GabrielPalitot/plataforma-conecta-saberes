import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AuthService } from '../auth.service';
import {
  AuthResponseDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  SignInDto,
} from './auth.schema';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { UsersService } from 'src/modules/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService, private usersService: UsersService) {}

  @ApiResponseSchema({
    model: AuthResponseDto,
    description: 'User logged in successfully',
    status: 200,
    skipSerialization: true,
  })
  @Post('login')
  async login(@Body() signInDto: SignInDto): Promise<AuthResponseDto> {
    const response = await this.authService.signIn(
      signInDto.email,
      signInDto.password,
    );
    const dto = new AuthResponseDto();
    dto.token = response.token;
    return dto;
  }

  @Post('forgot-password')
  @ApiResponseSchema({ status: 200, description: 'Email enviado' })
  async forgotPassword(@Body() body: ForgotPasswordDto): Promise<void> {
    await this.authService.forgotPassword(body.email);
  }

  @Post('reset-password')
  @ApiResponseSchema({ status: 200, description: 'Senha alterada' })
  async resetPassword(@Body() body: ResetPasswordDto): Promise<void> {
    await this.authService.resetPassword(body);
  }

  @Get('confirm-email')
  @ApiResponseSchema({ status: 200, description: 'Email confirmed'})
  async confirmEmail(@Query('token') token: string): Promise<void> {
    await this.usersService.activateAccount(token);
  }
}
