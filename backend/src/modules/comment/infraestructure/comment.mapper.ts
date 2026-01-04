import {
  Comment as PrismaComment,
  User as PrismaUser,
  SpaceMember as PrismaSpaceMember,
} from '@prisma/client';
import { Comment } from '../domain/comment.entity';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { CommentResponseDto } from '../presentation/comment.schema';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';

type PrismaCommentWithRelations = PrismaComment & {
  author: PrismaUser & { SpaceMember?: Pick<PrismaSpaceMember, 'spaceRole'>[] };
};

export class CommentMapper {
  public static toDomain(prismaComment: PrismaCommentWithRelations): Comment {
    const author = prismaComment.author
      ? UserMapper.toDomain(prismaComment.author)
      : undefined;

    const memberRecord = prismaComment.author?.SpaceMember?.[0];
    const authorRole = memberRecord?.spaceRole;

    return Comment.fromPersistence({
      id: prismaComment.id,
      content: prismaComment.content,
      postId: Identifier.create(prismaComment.postId),
      authorId: Identifier.create(prismaComment.authorId),
      createdAt: prismaComment.createdAt,
      updatedAt: prismaComment.updatedAt,
      author: author,
      authorSpaceRole: authorRole as SpaceMemberRole,
    });
  }

  public static toPersistence(entity: Comment) {
    return {
      content: entity.content,
      postId: entity.postId.value,
      authorId: entity.authorId.value,
    };
  }

  public static toResponseDto(entity: Comment): CommentResponseDto {
    const dto = new CommentResponseDto();
    dto.id = entity.id;
    dto.content = entity.content;
    dto.postId = entity.postId.value;
    dto.authorId = entity.authorId.value;
    dto.updatedAt = entity.updatedAt;
    dto.createdAt = entity.createdAt;
    if (entity.author) {
      dto.author = UserMapper.toBaseResponseDto(entity.author);
    }
    dto.authorSpaceRole = entity.authorSpaceRole;
    return dto;
  }
}
