import {
  WallPost as PrismaWallPost,
  User as PrismaUser,
  SpaceMember as PrismaSpaceMember,
  Resource as PrismaResource,
} from '@prisma/client';
import { WallPost } from '../domain/wallPost.entity';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import {
  PaginatedWallPostResponseDto,
  WallPostResponseDto,
} from '../presentation/wallPost.schema';
import { CollaborationSpaceMapper } from './collaborationSpace.mapper';
import { WallPostIncludes } from '../domain/collaborationSpace.repository.interface';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { ResourceMapper } from 'src/modules/resource/infraestructure/resource.mapper';

export type PrismaWallPostWithRelations = PrismaWallPost & {
  creator?: PrismaUser & { SpaceMember?: PrismaSpaceMember[] };
  attachments?: PrismaResource[];
  _count?: { comments: number };
};

export class WallPostMapper {
  public static toDomain(
    prismaWallPost: PrismaWallPostWithRelations,
  ): WallPost {
    const memberRecord = prismaWallPost.creator?.SpaceMember?.[0];
    const authorRole = memberRecord?.spaceRole;

    const creator = prismaWallPost.creator
      ? UserMapper.toDomain(prismaWallPost.creator)
      : undefined;

    const attachments = prismaWallPost.attachments
      ? prismaWallPost.attachments.map((resource) =>
          ResourceMapper.toDomain(resource),
        )
      : undefined;

    const commentsCount = prismaWallPost._count?.comments ?? undefined;

    return WallPost.fromPersistence({
      id: prismaWallPost.id,
      spaceId: Identifier.create(prismaWallPost.spaceId),
      authorId: Identifier.create(prismaWallPost.authorId),
      content: prismaWallPost.content,
      attachmentUrl: prismaWallPost.attachmentUrl ?? undefined,
      isPinned: prismaWallPost.isPinned,
      creator: creator,
      authorSpaceRole: authorRole as SpaceMemberRole,
      attachments: attachments,
      commentsCount: commentsCount,
      createdAt: prismaWallPost.createdAt,
      updatedAt: prismaWallPost.updatedAt,
    });
  }

  public static toPersistence(
    wallPost: WallPost,
  ): Omit<PrismaWallPost, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      spaceId: wallPost.spaceId.value,
      authorId: wallPost.authorId.value,
      content: wallPost.content,
      attachmentUrl: wallPost.attachmentUrl ?? null,
      isPinned: wallPost.isPinned,
    };
  }

  public static toPaginatedResponseDto(
    entities: WallPost[],
    total: number,
    page: number,
    limit: number,
    includes?: WallPostIncludes,
  ): PaginatedWallPostResponseDto {
    const dto = new PaginatedWallPostResponseDto(
      entities.map((entity) => this.toResponseDto(entity, includes)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toResponseDto(
    entity: WallPost,
    includes?: WallPostIncludes,
  ): WallPostResponseDto {
    const dto = new WallPostResponseDto();
    dto.id = entity.id;
    dto.spaceId = entity.spaceId.value;
    dto.authorId = entity.authorId.value;
    dto.content = entity.content;
    dto.attachmentUrl = entity.attachmentUrl;
    dto.isPinned = entity.isPinned;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    if (includes?.includeCreator && entity.creator) {
      dto.creator = UserMapper.toBaseResponseDto(entity.creator);
    }
    if (includes?.includeSpace && entity.space) {
      dto.space = CollaborationSpaceMapper.toResponseDto(entity.space);
    }
    if (entity.attachments) {
      dto.attachments = entity.attachments.map((attachment) =>
        ResourceMapper.toResponseDto(attachment),
      );
    }
    if (entity.commentsCount !== undefined) {
      dto.commentsCount = entity.commentsCount;
    }
    dto.authorSpaceRole = entity.authorSpaceRole;
    return dto;
  }
}
