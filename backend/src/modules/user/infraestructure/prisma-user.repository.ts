import { Injectable } from '@nestjs/common';
import {
  FindUserParams,
  IUserRepository,
  PaginatedUserOptions,
} from '../domain/user.repository.interface';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { User } from '../domain/user.entity';
import { UserMapper } from './user.mapper';
import { Email } from '../domain/email.vo';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: Email): Promise<User | null> {
    const prismaUser = await this.prisma.user.findUnique({
      where: { email: email.value },
    });
    if (!prismaUser) {
      return null;
    }
    return UserMapper.toDomain(prismaUser);
  }

  async findByResetToken(token: string): Promise<User | null> {
    const prismaUser = await this.prisma.user.findFirst({
      where: {
        resetPasswordToken: token,
        resetPasswordExpires: {
          gt: new Date(),
        },
      },
    });

    if (!prismaUser) {
      return null;
    }
    return UserMapper.toDomain(prismaUser);
  }

  async findByActivationToken(token: string): Promise<User | null> {
    const prismaUser = await this.prisma.user.findFirst({
      where: { activationToken: token },
    });
    if (!prismaUser) return null;
    return UserMapper.toDomain(prismaUser);
  }

  async createUser(data: User): Promise<User> {
    const userData = UserMapper.toPersistence(data);
    const prismaUser = await this.prisma.user.create({ data: userData });
    return UserMapper.toDomain(prismaUser);
  }
  async findById(id: string): Promise<User | null> {
    const prismaUser = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!prismaUser) {
      return null;
    }
    return UserMapper.toDomain(prismaUser);
  }
  async findAll(params?: FindUserParams): Promise<User[]> {
    const whereClause: Prisma.UserWhereInput = {};
    if (params?.options?.userRoles && params.options.userRoles.length > 0) {
      whereClause.role = { in: params.options.userRoles };
    }
    if (params?.options?.excludeSpaceId) {
      whereClause.SpaceMember = {
        none: {
          spaceId: params.options.excludeSpaceId,
        },
      };
    }
    if (params?.options?.search) {
      whereClause.OR = [
        { name: { contains: params.options.search, mode: 'insensitive' } },
        { email: { contains: params.options.search, mode: 'insensitive' } },
      ];
    }
    const prismaUsers = await this.prisma.user.findMany({
      where: whereClause,
      take: 20,
      orderBy: { name: 'asc' },
    });
    return prismaUsers.map((user) => UserMapper.toDomain(user));
  }

  async findAndCountUsers(params: FindUserParams): Promise<[User[], number]> {
    const whereClause: Prisma.UserWhereInput = {};
    if (params?.options?.userRoles && params.options.userRoles.length > 0) {
      whereClause.role = { in: params.options.userRoles };
    }
    if (params?.options?.excludeSpaceId) {
      whereClause.SpaceMember = {
        none: {
          spaceId: params.options.excludeSpaceId,
        },
      };
    }
    if (params?.options?.search) {
      whereClause.OR = [
        { name: { contains: params.options.search, mode: 'insensitive' } },
        { email: { contains: params.options.search, mode: 'insensitive' } },
      ];
    }
    return this.returnUsersPaginated(params.paginated || {}, whereClause);
  }

  async saveUser(user: User): Promise<User> {
    const data = UserMapper.toPersistence(user);

    const updatedUser = await this.prisma.user.update({
      where: { id: user.id },
      data: data,
    });

    return UserMapper.toDomain(updatedUser);
  }

  private async returnUsersPaginated(
    params: PaginatedUserOptions,
    whereClause: Prisma.UserWhereInput,
  ): Promise<[User[], number]> {
    const { page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    const [prismaUsers, totalCount] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where: whereClause,
        skip,
        take: limit,
      }),
      this.prisma.user.count({ where: whereClause }),
    ]);
    const users = prismaUsers.map((user) => UserMapper.toDomain(user));
    return [users, totalCount];
  }
}
