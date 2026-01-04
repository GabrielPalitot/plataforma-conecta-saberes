import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { CollaborationSpace } from './collaborationSpace.entity';
import {
  SpaceMember,
  SpaceMemberRole,
} from '../../spaceMember/domain/spaceMember.entity';
import { WallPost } from './wallPost.entity';
import { SpaceStats } from '../collaborationSpace.service';

export interface FindSpaceParams {
  options?: OptionsCollaborationSpaceBuild;
  includes?: CollaborationSpaceIncludes;
  paginated?: PaginatedCollaborationSpaceOptions;
}

export interface OptionsCollaborationSpaceBuild {
  spaceName?: string;
  creatorId?: string;
  disciplineId?: string;
  courseId?: string;
  memberId?: string;
  isActive?: boolean;
}

export interface PaginatedCollaborationSpaceOptions {
  search?: string;
  page?: number;
  limit?: number;
}

export interface CollaborationSpaceIncludes {
  includeDiscipline?: boolean;
  includeCreator?: boolean;
  includeMembers?: boolean;
  includeWallPosts?: boolean;
  includeNextEvent?: boolean;
}

export interface FindWallPostParams {
  options?: OptionsWallPostBuild;
  paginated?: PaginatedWallPostOptions;
  includes?: Omit<WallPostIncludes, 'includeSpace'>;
}

export interface PaginatedWallPostOptions {
  page?: number;
  limit?: number;
}

export interface OptionsWallPostBuild {
  creator?: string;
  search?: string;
}

export interface WallPostIncludes {
  includeCreator?: boolean;
  includeSpace?: boolean;
  includeAttachments?: boolean;
}

export interface FindSpaceMemberParams {
  options?: OptionsSpaceMemberBuild;
  paginated?: PaginatedSpaceMemberOptions;
  includes?: SpaceMemberIncludes;
}

export interface OptionsSpaceMemberBuild {
  spaceRole?: SpaceMemberRole;
  search?: string;
}

export interface PaginatedSpaceMemberOptions {
  page?: number;
  limit?: number;
}

export interface SpaceMemberIncludes {
  includeUser?: boolean;
}

export abstract class ICollaborationSpaceRepository {
  abstract findById(
    id: string,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace | null>;
  abstract findAndCount(
    params: FindSpaceParams,
  ): Promise<[CollaborationSpace[], number]>;
  abstract createSpace(
    data: CollaborationSpace,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace>;
  abstract save(
    space: CollaborationSpace,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace>;
  abstract getSpaceStats(spaceId: string): Promise<SpaceStats>;

  abstract addMemberToSpace(member: SpaceMember): Promise<void>;

  abstract removeMemberFromSpace(
    spaceId: Identifier,
    userId: Identifier,
  ): Promise<void>;

  abstract updateMemberInSpace(member: SpaceMember): Promise<void>;

  abstract findMemberInSpace(
    spaceId: string,
    userId: string,
  ): Promise<SpaceMember | null>;

  abstract findMembersInSpace(
    spaceId: string,
    params: FindSpaceMemberParams,
  ): Promise<[SpaceMember[], number]>;

  abstract delete(id: string): Promise<void>;

  abstract getMembersStats(spaceId: string): Promise<{
    total: number;
    moderators: number;
    participants: number;
  }>;

  abstract addWallPostToSpace(
    wallPost: WallPost,
    resourceIds?: string[],
    options?: WallPostIncludes,
  ): Promise<WallPost>;
  abstract removeWallPostFromSpace(wallPostId: string): Promise<void>;

  abstract findWallPostById(
    wallPostId: string,
    options?: WallPostIncludes,
  ): Promise<WallPost | null>;

  abstract saveWallPost(
    wallPost: WallPost,
    resourceIds?: string[],
    options?: WallPostIncludes,
  ): Promise<WallPost>;

  abstract findWallPostBySpaceId(
    spaceId: string,
    params: FindWallPostParams,
  ): Promise<[WallPost[], number]>;

  abstract findEmailsBySpaceId(spaceId: string): Promise<string[]>;
}
