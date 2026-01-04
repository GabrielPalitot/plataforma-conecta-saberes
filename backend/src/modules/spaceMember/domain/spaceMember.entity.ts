import { CollaborationSpace } from 'src/modules/collaborationSpace/domain/collaborationSpace.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';

export enum SpaceMemberRole {
  PARTICIPANT = 'PARTICIPANT',
  MODERATOR = 'MODERATOR',
  OWNER = 'OWNER',
}

interface SpaceMemberProps {
  id?: string;
  spaceId: Identifier;
  userId: Identifier;
  spaceRole: SpaceMemberRole;
  user?: User;
  collaborationSpace?: CollaborationSpace;
  createdAt?: Date;
  updatedAt?: Date;
}

export class SpaceMember {
  readonly id: string;
  readonly spaceId: Identifier;
  readonly userId: Identifier;
  readonly spaceRole: SpaceMemberRole;
  readonly user?: User;
  collaborationSpace?: CollaborationSpace;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: SpaceMemberProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    spaceId: Identifier;
    userId: Identifier;
    spaceRole: SpaceMemberRole;
  }): SpaceMember {
    if (!params.spaceId) throw new DomainError('Space ID is required');
    if (!params.userId) throw new DomainError('User ID is required');
    if (!params.spaceRole) throw new DomainError('Space Role is required');
    return new SpaceMember({
      spaceRole: params.spaceRole,
      spaceId: params.spaceId,
      userId: params.userId,
    });
  }

  public modifyRoleOfMember(role: SpaceMemberRole): SpaceMember {
    return new SpaceMember({
      ...this,
      spaceRole: role,
      updatedAt: new Date(),
    });
  }

  public setSpace(space: CollaborationSpace): void {
    this.collaborationSpace = space;
  }

  public static fromPersistence(props: SpaceMemberProps): SpaceMember {
    return new SpaceMember(props);
  }
}
