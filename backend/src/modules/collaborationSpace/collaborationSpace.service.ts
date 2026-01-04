import {
  BadRequestException,
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../user/user.service';
import {
  WallPostIncludes,
  ICollaborationSpaceRepository,
  FindSpaceParams,
  CollaborationSpaceIncludes,
  FindWallPostParams,
} from './domain/collaborationSpace.repository.interface';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { DisciplineService } from '../discipline/discipline.service';
import { CollaborationSpace } from './domain/collaborationSpace.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { WallPost } from './domain/wallPost.entity';
import { SpaceMemberService } from '../spaceMember/spaceMember.service';
import { UserRole } from '../user/domain/user.entity';
import { SpaceMemberRole } from '../spaceMember/domain/spaceMember.entity';
import { IResourceRepository } from '../resource/domain/resource.repository.interface';
import { IStorageProvider } from 'src/infra/adapters/storage/storage.interface';
import { IMailProvider } from 'src/infra/adapters/mail/mail.interface';
import { NotificationService } from '../notification/notification.service';

export interface CollaborationSpaceCreateParams {
  spaceName: string;
  disciplineId: string;
  creatorId: string;
  roleCreatorId: UserRole;
  description?: string;
}

export interface CollaborationSpaceUpdateParams {
  id: string;
  spaceName?: string;
  description?: string;
  disciplineId?: string;
}

export interface AddWallPostToSpaceParams {
  spaceId: string;
  authorId: string;
  content: string;
  attachmentUrl?: string;
  isPinned?: boolean;
  resourceIds?: string[];
  notifyMembers?: boolean;
}

export interface UpdateWallPostParams {
  id: string;
  content?: string;
  attachmentUrl?: string;
  isPinned?: boolean;
  resourceIds?: string[];
}

export interface SpaceStats {
  weeklyPostsCount: number;
  pastEventsCount: number;
  averageParticipation: number;
}

@Injectable()
export class CollaborationSpaceService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly usersService: UsersService,
    @Inject(ICollaborationSpaceRepository)
    private readonly collaborationSpaceRepository: ICollaborationSpaceRepository,
    private readonly disciplineService: DisciplineService,
    @Inject(forwardRef(() => SpaceMemberService))
    private readonly spaceMemberService: SpaceMemberService,
    private readonly resourceRepository: IResourceRepository,
    private readonly storageService: IStorageProvider,
    private readonly notificationService: NotificationService,
  ) { }

  async getSpaceStats(spaceId: string): Promise<SpaceStats> {
    this.logger.log(
      'GETTING COLLABORATION SPACE STATS',
      CollaborationSpaceService.name,
    );
    const stats =
      await this.collaborationSpaceRepository.getSpaceStats(spaceId);
    this.logger.log(
      'COLLABORATION SPACE STATS RETRIEVED',
      CollaborationSpaceService.name,
    );
    return stats;
  }

  async createCollaborationSpace(
    params: CollaborationSpaceCreateParams,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace> {
    this.logger.log(
      'COLLABORATION SPACE CREATION INITIATED',
      CollaborationSpaceService.name,
    );
    await this.disciplineService.findById(params.disciplineId);
    const newSpace = CollaborationSpace.create({
      spaceName: params.spaceName,
      disciplineId: Identifier.create(params.disciplineId),
      creatorId: Identifier.create(params.creatorId),
      description: params.description,
    });
    const createdSpace = await this.collaborationSpaceRepository.createSpace(
      newSpace,
      options,
    );
    await this.spaceMemberService.addOwnerMemberToSpace(
      createdSpace.id,
      params.creatorId,
      { id: params.creatorId, role: params.roleCreatorId },
    );

    this.logger.log(
      'COLLABORATION SPACE CREATED',
      CollaborationSpaceService.name,
    );
    return createdSpace;
  }

  async findWithPagination(
    params: FindSpaceParams,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<{
    spaces: CollaborationSpace[];
    total: number;
    limit: number;
    page: number;
  }> {
    this.logger.log(
      'FINDING COLLABORATION SPACES WITH PAGINATION',
      CollaborationSpaceService.name,
    );
    if (
      params.options?.memberId &&
      params.options?.memberId != currentUser.id &&
      currentUser.userRole !== UserRole.ADMIN
    ) {
      throw new ForbiddenException(
        'You do not have permission to view spaces for other users',
      );
    }
    const { page = 1, limit = 10 } = params.paginated || {};
    const [spaces, total] =
      await this.collaborationSpaceRepository.findAndCount(params);
    this.logger.log(
      `COLLABORATION SPACES FOUND ${spaces.length} of ${total} WITH PAGINATION`,
      CollaborationSpaceService.name,
    );
    return { spaces, total, limit, page };
  }

  async findSpaceDetailsForUser(
    id: string,
    userId: string,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace> {
    this.logger.log(
      'FINDING COLLABORATION SPACE DETAILS FOR USER',
      CollaborationSpaceService.name,
    );
    const collaborationSpace = await this.findCollaborationSpaceById(
      id,
      options,
    );

    const member = await this.collaborationSpaceRepository.findMemberInSpace(
      id,
      userId,
    );
    if (member) {
      collaborationSpace.setCurrentUserRole(member.spaceRole);
    }
    return collaborationSpace;
  }

  async validateMemberAccess(
    spaceId: string,
    user: { id: string; userRole: UserRole },
  ): Promise<void> {
    if (user.userRole === UserRole.ADMIN) return;

    const member = await this.collaborationSpaceRepository.findMemberInSpace(
      spaceId,
      user.id,
    );
    if (!member) {
      throw new ForbiddenException('You are not member of this space');
    }
    return;
  }

  async findCollaborationSpaceById(
    id: string,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace> {
    this.logger.log(
      'FINDING COLLABORATION SPACE BY ID',
      CollaborationSpaceService.name,
    );
    const collaborationSpace = await this.collaborationSpaceRepository.findById(
      id,
      options,
    );
    if (!collaborationSpace) {
      throw new NotFoundException(
        'Collaboration Space with given ID ' + id + ' not found',
      );
    }
    this.logger.log(
      'COLLABORATION SPACE FOUND',
      CollaborationSpaceService.name,
    );
    return collaborationSpace;
  }

  async deactivateCollaborationSpace(id: string): Promise<void> {
    this.logger.log(
      'DEACTIVATING COLLABORATION SPACE',
      CollaborationSpaceService.name,
    );
    const spaceToDeactivate = await this.findCollaborationSpaceById(id);
    const deactivatedSpace = spaceToDeactivate.deactivate();
    await this.collaborationSpaceRepository.save(deactivatedSpace);
    this.logger.log(
      'COLLABORATION SPACE DEACTIVATED',
      CollaborationSpaceService.name,
    );
  }

  async updateCollaborationSpace(
    space: CollaborationSpaceUpdateParams,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace> {
    this.logger.log(
      'UPDATING/SAVING COLLABORATION SPACE',
      CollaborationSpaceService.name,
    );
    let spaceToUpdate = await this.findCollaborationSpaceById(space.id);
    if (spaceToUpdate.isActive === false) {
      throw new BadRequestException(
        'Cannot update an inactive collaboration space',
      );
    }
    if (space.spaceName) {
      spaceToUpdate = spaceToUpdate.changeSpaceName(space.spaceName);
    }
    if (space.description) {
      spaceToUpdate = spaceToUpdate.changeDescription(space.description);
    }
    if (space.disciplineId) {
      await this.disciplineService.findById(space.disciplineId);
      spaceToUpdate = spaceToUpdate.changeDiscipline(
        Identifier.create(space.disciplineId),
      );
    }
    const updatedSpace = await this.collaborationSpaceRepository.save(
      spaceToUpdate,
      options,
    );
    this.logger.log(
      'COLLABORATION SPACE UPDATED/SAVED',
      CollaborationSpaceService.name,
    );
    return updatedSpace;
  }

  async deleteCollaborationSpace(
    spaceId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    this.logger.log(
      `DELETING SPACE ${spaceId}`,
      CollaborationSpaceService.name,
    );

    const space = await this.findCollaborationSpaceById(spaceId);

    if (
      currentUser.userRole !== UserRole.ADMIN &&
      space.creatorId.value !== currentUser.id
    ) {
      throw new ForbiddenException(
        'You are not authorized to delete this space',
      );
    }
    const resources = await this.resourceRepository.findMany({
      spaceId: spaceId,
    });

    for (const resource of resources) {
      await this.storageService.delete(resource.filename);
    }

    await this.collaborationSpaceRepository.delete(spaceId);

    this.logger.log(`SPACE ${spaceId} DELETED`, CollaborationSpaceService.name);
  }

  async addWallPostToSpace(
    params: AddWallPostToSpaceParams,
    currentUser: { id: string; userRole: UserRole, name: string },
    options?: WallPostIncludes,
  ): Promise<WallPost> {
    this.logger.log(
      'ADDING WALL POST TO COLLABORATION SPACE',
      CollaborationSpaceService.name,
    );
    const space = await this.findCollaborationSpaceById(params.spaceId);
    await this.usersService.findById(params.authorId);

    const canManagePost = await this.spaceMemberService.isAuthorityInSpace(params.spaceId, currentUser);

    if (params.isPinned) {
      if (!canManagePost) {
        throw new ForbiddenException(
          'You are not authorized to pin/unpin posts.',
        );
      }
    }

    const newPost = WallPost.create({
      content: params.content,
      spaceId: Identifier.create(params.spaceId),
      authorId: Identifier.create(params.authorId),
      attachmentUrl: params.attachmentUrl,
      isPinned: params.isPinned,
    });
    space.addWallPost(newPost);
    const wallPost = await this.collaborationSpaceRepository.addWallPostToSpace(
      newPost,
      params.resourceIds,
      options,
    );

    if (params.notifyMembers) {
      if (!canManagePost) {
        throw new ForbiddenException(
          'You are not authorized to notify members.',
        );
      }

      const authorName = wallPost.creator?.name || 'Um membro';

      this.notificationService.notifyNewPost({
        spaceId: space.id,
        spaceName: space.spaceName,
        postContent: params.content,
        authorName: authorName
      });
    }
    this.logger.log(
      'WALL POST ADDED TO COLLABORATION SPACE',
      CollaborationSpaceService.name,
    );
    return wallPost;
  }

  async findWallPostById(
    wallPostId: string,
    options?: WallPostIncludes,
  ): Promise<WallPost> {
    this.logger.log('FINDING WALL POST BY ID', CollaborationSpaceService.name);
    const wallPost = await this.collaborationSpaceRepository.findWallPostById(
      wallPostId,
      options,
    );
    if (!wallPost) {
      throw new BadRequestException('Wall post with given ID not found');
    }
    this.logger.log('WALL POST FOUND', CollaborationSpaceService.name);
    return wallPost;
  }

  async removeWallPostFromSpace(
    wallPostId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    this.logger.log(
      'REMOVING WALL POST FROM COLLABORATION SPACE',
      CollaborationSpaceService.name,
    );

    const wallPost = await this.findWallPostById(wallPostId);

    const isAdmin = currentUser.userRole === UserRole.ADMIN;

    const isAuthor = wallPost.isAuthoredBy(Identifier.create(currentUser.id));

    let isModeratorOrOwner = false;

    const isPinned = wallPost.isPinned;

    if (isPinned && !isAdmin) {
      throw new BadRequestException('Cannot remove pinned post');
    }

    if (!isAdmin && !isAuthor) {
      const member = await this.spaceMemberService.findMemberInSpace(
        wallPost.spaceId.value,
        currentUser.id,
      );

      if (member) {
        isModeratorOrOwner =
          member.spaceRole === SpaceMemberRole.OWNER ||
          member.spaceRole === SpaceMemberRole.MODERATOR;
      }
    }

    if (!isAdmin && !isAuthor && !isModeratorOrOwner) {
      throw new ForbiddenException(
        'You do not have permission to remove this post.',
      );
    }

    await this.collaborationSpaceRepository.removeWallPostFromSpace(
      wallPost.id,
    );

    this.logger.log(
      'WALL POST REMOVED FROM COLLABORATION SPACE',
      CollaborationSpaceService.name,
    );
  }

  async updateWallPost(
    wallPost: UpdateWallPostParams,
    currentUser: { id: string; userRole: UserRole },
    resourceIds?: string[],
    options?: WallPostIncludes,
  ): Promise<WallPost> {
    this.logger.log('UPDATING WALL POST', CollaborationSpaceService.name);

    let wallPostToUpdate = await this.findWallPostById(wallPost.id);

    const isAdmin = currentUser.userRole === UserRole.ADMIN;
    const isAuthor = wallPostToUpdate.isAuthoredBy(
      Identifier.create(currentUser.id),
    );

    if (!isAdmin && !isAuthor) {
      throw new ForbiddenException('You can only edit your own posts.');
    }

    if (wallPost.content) {
      wallPostToUpdate = wallPostToUpdate.updateContent(wallPost.content);
    }
    if (wallPost.attachmentUrl !== undefined) {
      wallPostToUpdate = wallPostToUpdate.updateAttachmentUrl(
        wallPost.attachmentUrl,
      );
    }

    if (wallPost.isPinned !== undefined) {
      let canPin = isAdmin;
      if (!canPin) {
        const member = await this.spaceMemberService.findMemberInSpace(
          wallPostToUpdate.spaceId.value,
          currentUser.id,
        );

        if (
          member &&
          (member.spaceRole === SpaceMemberRole.OWNER ||
            member.spaceRole === SpaceMemberRole.MODERATOR)
        ) {
          canPin = true;
        }
      }

      if (canPin) {
        wallPostToUpdate = wallPostToUpdate.togglePin();
      } else {
        throw new ForbiddenException(
          'You are not authorized to pin/unpin posts.',
        );
      }
    }

    const savedWallPost = await this.collaborationSpaceRepository.saveWallPost(
      wallPostToUpdate,
      resourceIds,
      options,
    );

    this.logger.log('WALL POST UPDATED', CollaborationSpaceService.name);
    return savedWallPost;
  }

  async findWallPostBySpaceId(
    spaceId: string,
    params: FindWallPostParams,
  ): Promise<{
    wallPosts: WallPost[];
    total: number;
    page: number;
    limit: number;
  }> {
    this.logger.log(
      'FINDING PAGINATED WALLPOST BY SPACE ID',
      CollaborationSpaceService.name,
    );
    const { page = 1, limit = 10 } = params.paginated || {};
    const [wallPosts, total] =
      await this.collaborationSpaceRepository.findWallPostBySpaceId(
        spaceId,
        params,
      );
    this.logger.log(
      `FOUND ${total} WALLPOSTS - PAGE ${page} - LIMIT ${limit}`,
      CollaborationSpaceService.name,
    );
    return { wallPosts, total, page, limit };
  }
}
