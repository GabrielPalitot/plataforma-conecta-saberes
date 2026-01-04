import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from 'src/shared/decorators/roles.decorator';
import { UserRole } from 'src/modules/user/domain/user.entity';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { Request } from 'express';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user as UserResponseDto;

    if (!user || !user.userRole) {
      return false;
    }

    if (user.userRole === UserRole.ADMIN) {
      return true;
    }

    const hasRequiredRole = requiredRoles.some(
      (role) => user.userRole === role,
    );

    if (!hasRequiredRole) {
      throw new ForbiddenException(
        'You do not have the necessary permissions to access this resource.',
      );
    }

    return true;
  }
}
