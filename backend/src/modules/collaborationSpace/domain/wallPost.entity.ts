import { User } from 'src/modules/user/domain/user.entity';
import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { CollaborationSpace } from './collaborationSpace.entity';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { Resource } from 'src/modules/resource/domain/resource.entity';

interface WallPostProps {
  id?: string;
  spaceId: Identifier;
  authorId: Identifier;
  content: string;
  attachmentUrl?: string;
  isPinned?: boolean;
  creator?: User;
  authorSpaceRole?: SpaceMemberRole;
  space?: CollaborationSpace;
  attachments?: Resource[];
  commentsCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class WallPost {
  readonly id: string;
  readonly spaceId: Identifier;
  readonly authorId: Identifier;
  readonly content: string;
  readonly attachmentUrl?: string;
  readonly isPinned: boolean;
  readonly creator?: User;
  readonly space?: CollaborationSpace;
  readonly authorSpaceRole?: SpaceMemberRole;
  readonly attachments?: Resource[];
  readonly commentsCount?: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: WallPostProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    spaceId: Identifier;
    authorId: Identifier;
    content: string;
    attachmentUrl?: string;
    isPinned?: boolean;
  }): WallPost {
    if (!params.spaceId) throw new DomainError('Space ID is required');
    if (!params.authorId) throw new DomainError('Author ID is required');
    if (!params.content) throw new DomainError('Content is required');
    if (params.content.trim().length === 0) {
      throw new DomainError('Content cannot be empty');
    }
    if (params.content.length > 1000) {
      throw new DomainError('Content cannot exceed 1000 characters');
    }

    return new WallPost({
      spaceId: params.spaceId,
      authorId: params.authorId,
      content: params.content,
      attachmentUrl: params.attachmentUrl,
      isPinned: params.isPinned ?? false,
    });
  }

  public updateContent(newContent: string): WallPost {
    if (!newContent) throw new DomainError('Content is required');
    if (newContent.trim().length === 0) {
      throw new DomainError('Content cannot be empty');
    }
    if (newContent.length > 1000) {
      throw new DomainError('Content cannot exceed 1000 characters');
    }
    return new WallPost({
      ...this,
      content: newContent,
      updatedAt: new Date(),
    });
  }

  public togglePin(): WallPost {
    return new WallPost({
      ...this,
      isPinned: !this.isPinned,
      updatedAt: new Date(),
    });
  }

  public updateAttachmentUrl(newUrl?: string): WallPost {
    return new WallPost({
      ...this,
      attachmentUrl: newUrl,
      updatedAt: new Date(),
    });
  }

  public isAuthoredBy(userId: Identifier): boolean {
    return this.authorId.equals(userId);
  }

  public static fromPersistence(props: WallPostProps): WallPost {
    return new WallPost(props);
  }
}
