import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import {
  SpaceMember,
  SpaceMemberRole,
} from '../../spaceMember/domain/spaceMember.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { Discipline } from 'src/modules/discipline/domain/discipline.entity';
import { WallPost } from './wallPost.entity';
import { Event } from 'src/modules/event/domain/event.entity';

interface CollaborationSpaceProps {
  id?: string;
  spaceName: string;
  description?: string;
  disciplineId: Identifier;
  creatorId: Identifier;
  isActive: boolean;
  discipline?: Discipline;
  wallPosts?: WallPost[];
  events?: Event[];
  members?: SpaceMember[];
  membersCount?: number;
  creator?: User;
  currentUserRole?: SpaceMemberRole;
  createdAt?: Date;
  updatedAt?: Date;
}

export class CollaborationSpace {
  readonly id: string;
  readonly spaceName: string;
  readonly description?: string;
  readonly disciplineId: Identifier;
  readonly creatorId: Identifier;
  readonly isActive: boolean;
  readonly discipline?: Discipline;
  readonly wallPosts?: WallPost[];
  readonly events?: Event[];
  readonly members?: SpaceMember[];
  readonly membersCount?: number;
  readonly creator?: User;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  currentUserRole?: SpaceMemberRole;

  private constructor(props: CollaborationSpaceProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    spaceName: string;
    disciplineId: Identifier;
    creatorId: Identifier;
    description?: string;
  }): CollaborationSpace {
    if (!params.spaceName) throw new DomainError('Space name is required');
    if (!params.disciplineId)
      throw new DomainError('Discipline ID is required');
    if (!params.creatorId) throw new DomainError('Creator ID is required');
    return new CollaborationSpace({
      spaceName: params.spaceName,
      disciplineId: params.disciplineId,
      creatorId: params.creatorId,
      description: params.description,
      isActive: true,
    });
  }

  public changeSpaceName(newName: string): CollaborationSpace {
    if (!newName) throw new DomainError('Space name is required');
    return new CollaborationSpace({
      ...this,
      spaceName: newName,
      updatedAt: new Date(),
    });
  }

  public setCurrentUserRole(role: SpaceMemberRole): void {
    this.currentUserRole = role;
  }

  public changeDescription(
    newDescription: string | undefined,
  ): CollaborationSpace {
    return new CollaborationSpace({
      ...this,
      description: newDescription,
      updatedAt: new Date(),
    });
  }

  public changeDiscipline(newDisciplineId: Identifier): CollaborationSpace {
    if (!newDisciplineId) throw new DomainError('Discipline ID is required');
    return new CollaborationSpace({
      ...this,
      disciplineId: newDisciplineId,
      updatedAt: new Date(),
    });
  }

  public activate(): CollaborationSpace {
    if (this.isActive) {
      throw new DomainError('Space is already active');
    }
    return new CollaborationSpace({
      ...this,
      isActive: true,
      updatedAt: new Date(),
    });
  }

  public deactivate(): CollaborationSpace {
    if (!this.isActive) {
      throw new DomainError('Space is already inactive');
    }
    return new CollaborationSpace({
      ...this,
      isActive: false,
      updatedAt: new Date(),
    });
  }

  public static fromPersistence(
    props: CollaborationSpaceProps,
  ): CollaborationSpace {
    return new CollaborationSpace(props);
  }

  public addMember(
    userId: Identifier,
    spaceRole: SpaceMemberRole,
  ): CollaborationSpace {
    if (!this.isActive) {
      throw new DomainError('Cannot add members to an inactive space');
    }
    const isAlreadyMember = this.members?.some((m) => m.userId === userId);
    if (isAlreadyMember) {
      throw new DomainError('User is already a member of the space');
    }
    const newMember = SpaceMember.create({
      spaceRole: spaceRole,
      userId: userId,
      spaceId: Identifier.create(this.id),
    });
    return new CollaborationSpace({
      ...this,
      members: [...(this.members || []), newMember],
      updatedAt: new Date(),
    });
  }
  public removeMember(userId: Identifier): CollaborationSpace {
    if (!this.isActive) {
      throw new DomainError('Cannot remove members from an inactive space');
    }
    const isMember = this.members?.some((m) => m.userId.equals(userId));
    if (!isMember) {
      throw new DomainError('User is not a member of the space');
    }
    const updatedMembers = this.members?.filter(
      (m) => !m.userId.equals(userId),
    );
    return new CollaborationSpace({
      ...this,
      members: updatedMembers,
      updatedAt: new Date(),
    });
  }

  public updateMemberInSpace(
    userId: Identifier,
    role: SpaceMemberRole,
  ): CollaborationSpace {
    if (!this.isActive) {
      throw new DomainError('Cannot update members in an inactive space');
    }
    const memberToUpdate = this.members?.find((m) => m.userId.equals(userId));
    if (!memberToUpdate) {
      throw new DomainError('User is not a member of the space');
    }
    if (memberToUpdate.spaceRole === role) {
      throw new DomainError('Member already has the specified role');
    }
    if (
      memberToUpdate.spaceRole === SpaceMemberRole.PARTICIPANT &&
      role !== SpaceMemberRole.MODERATOR
    ) {
      throw new DomainError('Can only upgrade PARTICIPANT to MODERATOR');
    }
    if (memberToUpdate.spaceRole === SpaceMemberRole.OWNER) {
      throw new DomainError('Cannot upgrade an OWNER member');
    }
    const upgradedMember = memberToUpdate.modifyRoleOfMember(role);
    const updatedMembers = this.members?.map((m) =>
      m.userId.equals(userId) ? upgradedMember : m,
    );
    return new CollaborationSpace({
      ...this,
      members: updatedMembers,
      updatedAt: new Date(),
    });
  }

  public addWallPost(wallPost: WallPost): CollaborationSpace {
    if (!this.isActive) {
      throw new DomainError('Cannot add wall posts to an inactive space');
    }
    const updatedWallPosts = [...(this.wallPosts || []), wallPost];
    return new CollaborationSpace({
      ...this,
      wallPosts: updatedWallPosts,
      updatedAt: new Date(),
    });
  }

  public removeWallPost(wallPostId: string): CollaborationSpace {
    if (!this.isActive) {
      throw new DomainError('Cannot remove wall posts from an inactive space');
    }
    const isWallPostInSpace = this.wallPosts?.some(
      (wp) => wp.id === wallPostId,
    );
    if (!isWallPostInSpace) {
      throw new DomainError('Wall post not found in this space');
    }
    const updatedWallPosts = this.wallPosts?.filter(
      (wp) => wp.id !== wallPostId,
    );
    return new CollaborationSpace({
      ...this,
      wallPosts: updatedWallPosts,
      updatedAt: new Date(),
    });
  }
}
