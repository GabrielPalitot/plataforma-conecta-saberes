import { SetMetadata } from '@nestjs/common';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';

export const SPACE_ROLES_KEY = 'space_roles';
export const SpaceRoles = (...roles: SpaceMemberRole[]) =>
  SetMetadata(SPACE_ROLES_KEY, roles);
