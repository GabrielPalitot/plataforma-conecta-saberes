import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import {
  IsDefined,
  IsEmail,
  IsString,
  IsStrongPassword,
} from 'class-validator';

@Exclude()
export class SignInDto {
  @Expose()
  @ApiProperty({
    example: 'user@example.com',
    description: 'The email of the user',
  })
  @IsEmail({}, { message: 'Invalid email format' })
  @IsDefined()
  email: string;

  @Expose()
  @ApiProperty({
    example: 'strongPassword123.',
    description: 'The password of the user',
  })
  @IsStrongPassword({}, { message: 'Weak password' })
  @IsDefined()
  password: string;
}

@Exclude()
export class AuthResponseDto {
  @Expose()
  @ApiProperty({
    example: 'jwt-token-string',
    description: 'The JWT token for authenticated access',
  })
  token: string;
}

export class ForgotPasswordDto {
  @ApiProperty({ example: 'user@alu.ufc.br' })
  @IsEmail()
  @IsDefined()
  email: string;
}

export class ResetPasswordDto {
  @ApiProperty()
  @IsString()
  @IsDefined()
  token: string;

  @ApiProperty({ example: 'NewStrongP@ss123' })
  @IsStrongPassword({}, { message: 'Weak password' })
  @IsDefined()
  newPassword: string;
}
