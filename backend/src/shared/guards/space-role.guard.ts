import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { Request } from 'express';
import { UserRole } from 'src/modules/user/domain/user.entity';
import { SpaceMemberRole } from '../../modules/spaceMember/domain/spaceMember.entity';
import { SPACE_ROLES_KEY } from 'src/shared/decorators/space-roles.decorator';

@Injectable()
export class SpaceRoleGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredSpaceRoles = this.reflector.getAllAndOverride<
      SpaceMemberRole[]
    >(SPACE_ROLES_KEY, [context.getHandler(), context.getClass()]);

    if (!requiredSpaceRoles || requiredSpaceRoles.length === 0) {
      return true;
    }

    let spaceId: string | undefined;
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user as UserResponseDto;

    if (request.params && typeof request.params.spaceId === 'string') {
      spaceId = request.params.spaceId;
    } else {
      const body = request.body as { spaceId?: unknown };

      if (body && typeof body.spaceId === 'string') {
        spaceId = body.spaceId;
      }
    }

    if (!user) {
      return false;
    }

    if (user.userRole === UserRole.ADMIN) {
      return true;
    }

    if (!spaceId) {
      console.error(
        'SpaceRoleGuard: spaceId parameter is missing in the request URL.',
      );
      throw new BadRequestException(
        'Collaboration space ID is required in route parameters.',
      );
    }

    const membership = await this.prisma.spaceMember.findUnique({
      where: {
        spaceId_userId: {
          spaceId: spaceId,
          userId: user.id,
        },
      },
      select: { spaceRole: true },
    });

    if (!membership) {
      throw new ForbiddenException(
        'You are not a member of this collaboration space.',
      );
    }

    const hasRequiredSpaceRole = requiredSpaceRoles.some(
      (role) => membership.spaceRole === role,
    );

    if (!hasRequiredSpaceRole) {
      throw new ForbiddenException(
        `You do not have the necessary permissions (${requiredSpaceRoles.join(' or ')}) within this space.`,
      );
    }

    return true;
  }
}
