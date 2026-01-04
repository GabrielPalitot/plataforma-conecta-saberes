import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { UsersService } from 'src/modules/user/user.service';

interface JwtPayload {
  sub: string;
  email: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {
    const jwtSecret = configService.get<string>('JWT_SECRET');
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: JwtPayload): Promise<UserResponseDto> {
    const userEntity = await this.usersService.findById(payload.sub);
    if (!userEntity) {
      throw new UnauthorizedException('User not found');
    }
    if (!userEntity.isActive) {
      throw new UnauthorizedException('User account is inactive');
    }
    const userResponse = new UserResponseDto();
    userResponse.id = userEntity.id;
    userResponse.email = userEntity.email.value;
    userResponse.userRole = userEntity.role;
    userResponse.createdAt = userEntity.createdAt;
    userResponse.updatedAt = userEntity.updatedAt;
    userResponse.name = userEntity.name;
    userResponse.isActive = userEntity.isActive;
    return userResponse;
  }
}
