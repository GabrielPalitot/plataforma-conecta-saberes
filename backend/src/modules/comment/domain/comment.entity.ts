import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';

interface CommentProps {
  id?: string;
  content: string;
  postId: Identifier;
  authorId: Identifier;
  author?: User;
  authorSpaceRole?: SpaceMemberRole;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Comment {
  readonly id: string;
  readonly content: string;
  readonly postId: Identifier;
  readonly authorId: Identifier;
  readonly author?: User;
  readonly authorSpaceRole?: SpaceMemberRole;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: CommentProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    content: string;
    postId: Identifier;
    authorId: Identifier;
  }): Comment {
    if (!params.content || params.content.trim().length === 0) {
      throw new DomainError('Comment content cannot be empty');
    }
    if (params.content.length > 500) {
      throw new DomainError('Comment cannot exceed 500 characters');
    }
    return new Comment({
      content: params.content,
      postId: params.postId,
      authorId: params.authorId,
    });
  }

  public updateContent(newContent: string): Comment {
    if (!newContent || newContent.trim().length === 0) {
      throw new DomainError('Comment content cannot be empty');
    }
    if (newContent.length > 500) {
      throw new DomainError('Comment cannot exceed 500 characters');
    }
    return new Comment({
      ...this,
      content: newContent,
      updatedAt: new Date(),
    });
  }

  public isAuthoredBy(comment: Comment, userId: Identifier): boolean {
    return comment.authorId.value === userId.value;
  }

  public static fromPersistence(props: CommentProps): Comment {
    return new Comment(props);
  }
}
