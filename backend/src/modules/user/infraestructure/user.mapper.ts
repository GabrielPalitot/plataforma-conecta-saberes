import { User as PrismaUser } from '@prisma/client';
import { User, UserRole } from '../domain/user.entity';
import { Email } from '../domain/email.vo';
import {
  PaginatedUserResponseDto,
  UserResponseDto,
} from '../presentation/user.schema';

export class UserMapper {
  public static toDomain(prismaUser: PrismaUser): User {
    return User.fromPersistence({
      id: prismaUser.id,
      name: prismaUser.name,
      email: Email.restore(prismaUser.email),
      registration: prismaUser.registration ?? undefined,
      isActive: prismaUser.isActive,
      createdAt: prismaUser.createdAt,
      updatedAt: prismaUser.updatedAt,
      resetPasswordExpires: prismaUser.resetPasswordExpires,
      resetPasswordToken: prismaUser.resetPasswordToken,
      emailVerifiedAt: prismaUser.emailVerifiedAt,
      activationToken: prismaUser.activationToken,
      _password: prismaUser.password,
      _role: prismaUser.role as UserRole,
    });
  }

  public static toPersistence(
    user: User,
  ): Omit<PrismaUser, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name: user.name,
      email: user.email.value,
      registration: user.registration ?? null,
      isActive: user.isActive,
      password: user.password,
      resetPasswordToken: user.resetPasswordToken ?? null,
      resetPasswordExpires: user.resetPasswordExpires ?? null,
      emailVerifiedAt: user.emailVerifiedAt ?? null,
      activationToken: user.activationToken ?? null,
      role: user.role,
    };
  }

  public static toResponseDto(entity: User): UserResponseDto {
    const dto = new UserResponseDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.email = entity.email.value;
    dto.isActive = entity.isActive;
    dto.registration = entity.registration;
    dto.userRole = entity.role;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }

  public static toPaginatedResponseDto(
    entities: User[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedUserResponseDto {
    const dto = new PaginatedUserResponseDto(
      entities.map((entity) => this.toResponseDto(entity)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toBaseResponseDto(entity: User): UserResponseDto {
    const dto = new UserResponseDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.email = entity.email.value;
    dto.isActive = entity.isActive;
    dto.registration = entity.registration;
    dto.userRole = entity.role;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
