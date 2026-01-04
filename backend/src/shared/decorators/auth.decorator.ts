// src/shared/decorators/auth.decorator.ts
import {
  applyDecorators,
  UseGuards,
  SetMetadata,
  Type,
  CanActivate,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UserRole } from 'src/modules/user/domain/user.entity';
import { JwtAuthGuard } from '../../modules/auth/guards/jwt.guard';
import { RolesGuard } from '../../modules/auth/guards/roles.guard';
import { ROLES_KEY } from './roles.decorator';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { SPACE_ROLES_KEY } from './space-roles.decorator';
import { SpaceRoleGuard } from '../guards/space-role.guard';

interface AuthOptions {
  userRoles?: UserRole[];
  spaceRoles?: SpaceMemberRole[];
}

export function Auth(
  options: AuthOptions = {},
): MethodDecorator & ClassDecorator {
  const { userRoles = [], spaceRoles = [] } = options;
  const guardsToApply: Type<CanActivate>[] = [JwtAuthGuard];
  if (userRoles.length > 0) {
    guardsToApply.push(RolesGuard);
  }
  if (spaceRoles.length > 0) {
    guardsToApply.push(SpaceRoleGuard);
  }

  return applyDecorators(
    SetMetadata(ROLES_KEY, userRoles),
    SetMetadata(SPACE_ROLES_KEY, spaceRoles),

    UseGuards(...guardsToApply),

    ApiBearerAuth(),
  );
}
