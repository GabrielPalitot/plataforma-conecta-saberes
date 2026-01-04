import {
  CollaborationSpaces as PrismaCollaborationSpace,
  SpaceMember as PrismaSpaceMember,
  User as PrismaUser,
  Disciplines as PrismaDiscipline,
  WallPost as PrismaWallPost,
  Event as PrismaEvent,
} from '@prisma/client';
import { CollaborationSpace } from '../domain/collaborationSpace.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { SpaceMemberMapper } from 'src/modules/spaceMember/infraestructure/spaceMember.mapper';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import { DisciplineMapper } from 'src/modules/discipline/infraestructure/discipline.mapper';
import {
  CollaborationSpaceResponseDto,
  CollaborationSpaceRoleEnum,
  PaginatedCollaborationSpaceResponseDto,
} from '../presentation/collaborationSpace.schema';
import { WallPostMapper } from './wallPost.mapper';
import { CollaborationSpaceIncludes } from '../domain/collaborationSpace.repository.interface';
import { EventMapper } from 'src/modules/event/infraestructure/event.mapper';
import { MappingOptionsSpacesAndEvents } from 'src/shared/mappers/mapper.options';

type PrismaCollaborationSpaceWithRelations = PrismaCollaborationSpace & {
  members?: PrismaSpaceMember[];
  creator?: PrismaUser;
  discipline?: PrismaDiscipline;
  wallPosts?: PrismaWallPost[];
  events?: PrismaEvent[];
  _count?: { members: number };
};

export class CollaborationSpaceMapper {
  public static toDomain(
    prismaSpace: PrismaCollaborationSpaceWithRelations,
    options?: MappingOptionsSpacesAndEvents,
  ): CollaborationSpace {
    const members = prismaSpace.members
      ? prismaSpace.members.map((member) => SpaceMemberMapper.toDomain(member))
      : undefined;

    const creator = prismaSpace.creator
      ? UserMapper.toDomain(prismaSpace.creator)
      : undefined;

    const discipline = prismaSpace.discipline
      ? DisciplineMapper.toDomain(prismaSpace.discipline)
      : undefined;

    const wallPosts = prismaSpace.wallPosts
      ? prismaSpace.wallPosts.map((post) => WallPostMapper.toDomain(post))
      : undefined;

    const events =
      !options?.skipEvents && prismaSpace.events
        ? prismaSpace.events.map((event) =>
            EventMapper.toDomain(event, { skipCollaborationSpace: true }),
          )
        : undefined;

    const membersCount = prismaSpace._count
      ? prismaSpace._count.members
      : undefined;

    return CollaborationSpace.fromPersistence({
      id: prismaSpace.id,
      spaceName: prismaSpace.spaceName,
      description: prismaSpace.description ?? undefined,
      disciplineId: Identifier.create(prismaSpace.disciplineId),
      creatorId: Identifier.create(prismaSpace.creatorId),
      createdAt: prismaSpace.createdAt,
      updatedAt: prismaSpace.updatedAt,
      isActive: prismaSpace.isActive,
      discipline: discipline,
      members: members,
      membersCount: membersCount,
      creator: creator,
      wallPosts: wallPosts,
      events: events,
    });
  }

  public static toPersistence(
    space: CollaborationSpace,
  ): Omit<PrismaCollaborationSpace, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      spaceName: space.spaceName,
      description: space.description ?? null,
      disciplineId: space.disciplineId.value,
      creatorId: space.creatorId.value,
      isActive: space.isActive,
    };
  }

  public static toPaginatedResponseDto(
    entities: CollaborationSpace[],
    total: number,
    limit: number,
    page: number,
    includes?: CollaborationSpaceIncludes,
  ): PaginatedCollaborationSpaceResponseDto {
    const dto = new PaginatedCollaborationSpaceResponseDto(
      entities.map((entity) => this.toResponseDto(entity, includes)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toResponseDto(
    entity: CollaborationSpace,
    includes?: CollaborationSpaceIncludes,
  ): CollaborationSpaceResponseDto {
    const dto = new CollaborationSpaceResponseDto();
    dto.id = entity.id;
    dto.spaceName = entity.spaceName;
    dto.description = entity.description;
    dto.disciplineId = entity.disciplineId.value;
    dto.creatorId = entity.creatorId.value;
    dto.isActive = entity.isActive;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    dto.currentUserRole =
      entity.currentUserRole as unknown as CollaborationSpaceRoleEnum;
    if (includes?.includeMembers && entity.members) {
      dto.members = entity.members.map((member) =>
        SpaceMemberMapper.toResponseDto(member),
      );
    }
    if (includes?.includeCreator && entity.creator) {
      dto.creator = UserMapper.toBaseResponseDto(entity.creator);
    }
    if (includes?.includeDiscipline && entity.discipline) {
      dto.discipline = DisciplineMapper.toResponseDto(entity.discipline);
    }
    if (includes?.includeWallPosts && entity.wallPosts) {
      dto.wallPosts = entity.wallPosts.map((post) =>
        WallPostMapper.toResponseDto(post),
      );
    }
    if (includes?.includeNextEvent && entity.events) {
      dto.nextEvent = entity.events.map((event) =>
        EventMapper.toResponseDto(event),
      );
    }
    if (entity.membersCount) {
      dto.membersCount = entity.membersCount;
    }
    return dto;
  }
}
