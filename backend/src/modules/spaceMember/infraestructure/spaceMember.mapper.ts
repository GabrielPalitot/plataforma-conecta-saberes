import {
  SpaceMember as PrismaSpaceMember,
  User as PrismaUser,
  CollaborationSpaces as PrismaCollaborationSpace,
} from '@prisma/client';
import {
  SpaceMember,
  SpaceMemberRole,
} from '../../spaceMember/domain/spaceMember.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import {
  PaginatedSpaceMemberResponseDto,
  SpaceMemberBaseResponseDto,
  SpaceMemberResponseDto,
} from '../presentation/spaceMember.schema';
import { CollaborationSpaceMapper } from 'src/modules/collaborationSpace/infraestructure/collaborationSpace.mapper';

export type PrismaSpaceMemberWithRelations = PrismaSpaceMember & {
  user?: PrismaUser;
  collaborationSpace?: PrismaCollaborationSpace;
};

export class SpaceMemberMapper {
  public static toDomain(
    prismaSpaceMember: PrismaSpaceMemberWithRelations,
  ): SpaceMember {
    const user = prismaSpaceMember.user
      ? UserMapper.toDomain(prismaSpaceMember.user)
      : undefined;

    const collaborationSpace = prismaSpaceMember.collaborationSpace
      ? CollaborationSpaceMapper.toDomain(prismaSpaceMember.collaborationSpace)
      : undefined;

    return SpaceMember.fromPersistence({
      id: prismaSpaceMember.id,
      userId: Identifier.create(prismaSpaceMember.userId),
      spaceId: Identifier.create(prismaSpaceMember.spaceId),
      user: user,
      collaborationSpace: collaborationSpace,
      spaceRole: prismaSpaceMember.spaceRole as SpaceMemberRole,
      createdAt: prismaSpaceMember.createdAt,
      updatedAt: prismaSpaceMember.updatedAt,
    });
  }

  public static toPaginatedResponseDto(
    entities: SpaceMember[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedSpaceMemberResponseDto {
    const dto = new PaginatedSpaceMemberResponseDto(
      entities.map((entity) => this.toResponseDto(entity)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toResponseDto(entity: SpaceMember) {
    const dto = new SpaceMemberResponseDto();
    dto.id = entity.id;
    dto.userId = entity.userId.value;
    dto.spaceId = entity.spaceId.value;
    dto.spaceRole = entity.spaceRole;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    if (entity.user) {
      dto.user = UserMapper.toBaseResponseDto(entity.user);
    }
    return dto;
  }

  public static toBaseResponseDto(entity: SpaceMember) {
    const dto = new SpaceMemberBaseResponseDto();
    dto.id = entity.id;
    dto.userId = entity.userId.value;
    dto.spaceId = entity.spaceId.value;
    dto.spaceRole = entity.spaceRole;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
