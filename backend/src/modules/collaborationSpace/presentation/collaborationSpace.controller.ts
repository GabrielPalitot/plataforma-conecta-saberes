import { ApiBody, ApiTags } from '@nestjs/swagger';
import { CollaborationSpaceService } from '../collaborationSpace.service';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  CollaborationSpaceBaseResponseDto,
  CollaborationSpaceCreateDto,
  CollaborationSpaceResponseDto,
  CollaborationSpaceUpdateDto,
  FindCollaborationSpaceQueryDto,
  PaginatedCollaborationSpaceResponseDto,
  SpaceStatsDto,
} from './collaborationSpace.schema';
import { CollaborationSpaceMapper } from '../infraestructure/collaborationSpace.mapper';
import {
  FindWallPostQueryDtoWithoutSpaceId,
  PaginatedWallPostResponseDto,
  WallPostCreateAndUpdateResponseDto,
  WallPostCreateDto,
  WallPostResponseDto,
  WallPostUpdateDto,
} from './wallPost.schema';
import { WallPostMapper } from '../infraestructure/wallPost.mapper';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { UserRole } from 'src/modules/user/domain/user.entity';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import {
  FindEventQueryToCollaborationSpaceDto,
  PaginatedEventsResponseDto,
} from 'src/modules/event/presentation/event.schema';
import { EventService } from 'src/modules/event/event.service';
import { BuildEventOptions } from 'src/modules/event/domain/event.repository.interface';
import { EventMapper } from 'src/modules/event/infraestructure/event.mapper';
import {
  OptionsWallPostBuild,
  PaginatedWallPostOptions,
  WallPostIncludes,
} from '../domain/collaborationSpace.repository.interface';

@ApiTags('Collaboration Spaces')
@Controller('CollaborationSpaces')
export class CollaborationSpaceController {
  constructor(
    private readonly collaborationSpaceService: CollaborationSpaceService,
    private readonly eventService: EventService,
  ) { }

  @Post()
  @ApiBody({
    type: CollaborationSpaceCreateDto,
  })
  @ApiResponseSchema({
    model: CollaborationSpaceBaseResponseDto,
    status: 201,
    description: 'Collaboration Space Created Successfully',
  })
  @Auth({
    userRoles: [UserRole.PROFESSOR],
  })
  async createCollaborationSpace(
    @Body() body: CollaborationSpaceCreateDto,
    @CurrentUser() currentUser: { id: string; role: UserRole },
  ): Promise<CollaborationSpaceBaseResponseDto> {
    const spaceEntity =
      await this.collaborationSpaceService.createCollaborationSpace({
        ...body,
        creatorId: currentUser.id,
        roleCreatorId: currentUser.role,
      });

    return CollaborationSpaceMapper.toResponseDto(spaceEntity);
  }

  @Get(':id/stats')
  @ApiResponseSchema({
    model: SpaceStatsDto,
    status: 200,
    description: 'Collaboration Space Stats Retrieved Successfully',
  })
  @Auth()
  async getSpaceStats(
    @Param('id') id: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<SpaceStatsDto> {
    await this.collaborationSpaceService.validateMemberAccess(id, currentUser);
    const stats = await this.collaborationSpaceService.getSpaceStats(id);
    return {
      weeklyPostsCount: stats.weeklyPostsCount,
      pastEventsCount: stats.pastEventsCount,
      averageParticipation: stats.averageParticipation,
    };
  }

  @Put(':id')
  @ApiBody({
    type: CollaborationSpaceUpdateDto,
  })
  @ApiResponseSchema({
    model: CollaborationSpaceBaseResponseDto,
    status: 200,
    description: 'Collaboration Space Updated Successfully',
  })
  @Auth({
    userRoles: [UserRole.PROFESSOR],
  })
  async updateCollaborationSpace(
    @Param('id') id: string,
    @Body() body: CollaborationSpaceUpdateDto,
  ): Promise<CollaborationSpaceBaseResponseDto> {
    const spaceEntity =
      await this.collaborationSpaceService.updateCollaborationSpace({
        id,
        ...body,
      });
    return CollaborationSpaceMapper.toResponseDto(spaceEntity);
  }

  @Get()
  @ApiResponseSchema({
    model: PaginatedCollaborationSpaceResponseDto,
    status: 200,
    description: 'Collaboration Spaces Retrieved Successfully',
  })
  @Auth()
  async findCollaborationSpaces(
    @Query() query: FindCollaborationSpaceQueryDto,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<PaginatedCollaborationSpaceResponseDto> {
    if (query.memberId === 'me') {
      query.memberId = currentUser.id;
    }
    const optionsBuild = {
      spaceName: query.spaceName,
      creatorId: query.creatorId,
      disciplineId: query.disciplineId,
      courseId: query.courseId,
      memberId: query.memberId,
      isActive: query.isActive,
    };
    const paginated = {
      page: query.page,
      limit: query.limit,
      search: query.search,
    };
    const includes = {
      includeCreator: query.includeCreator,
      includeDiscipline: query.includeDiscipline,
      includeMembers: query.includeMembers,
      includeWallPosts: query.includeWallPosts,
      includeNextEvent: query.includeNextEvent,
    };
    const paginatedResult =
      await this.collaborationSpaceService.findWithPagination(
        {
          options: optionsBuild,
          paginated: paginated,
          includes: includes,
        },
        currentUser,
      );
    return CollaborationSpaceMapper.toPaginatedResponseDto(
      paginatedResult.spaces,
      paginatedResult.total,
      paginatedResult.limit,
      paginatedResult.page,
      includes,
    );
  }

  @Delete(':spaceId')
  @ApiResponseSchema({
    status: 204,
    description: 'Collaboration Space Deleted Successfully',
  })
  @Auth()
  async deleteSpace(
    @Param('spaceId') spaceId: string,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ) {
    await this.collaborationSpaceService.deleteCollaborationSpace(
      spaceId,
      user,
    );
  }

  @Get(':spaceId/wall-posts')
  @ApiResponseSchema({
    model: PaginatedWallPostResponseDto,
    description: 'WallPosts retrieved successfully',
    status: 200,
  })
  @Auth()
  async findWallPostsForSpace(
    @Param('spaceId') spaceId: string,
    @Query() query: FindWallPostQueryDtoWithoutSpaceId,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<PaginatedWallPostResponseDto> {
    await this.collaborationSpaceService.validateMemberAccess(
      spaceId,
      currentUser,
    );
    const paginated: PaginatedWallPostOptions = {
      page: query.page,
      limit: query.limit,
    };
    const options: OptionsWallPostBuild = {
      creator: query.creatorId,
      search: query.search,
    };
    const includes: WallPostIncludes = {
      includeCreator: query.includeCreator,
      includeAttachments: query.includeAttachments,
    };
    const paginatedResult =
      await this.collaborationSpaceService.findWallPostBySpaceId(spaceId, {
        options: options,
        paginated: paginated,
        includes: includes,
      });
    return WallPostMapper.toPaginatedResponseDto(
      paginatedResult.wallPosts,
      paginatedResult.total,
      paginatedResult.page,
      paginatedResult.limit,
      includes,
    );
  }

  @Get(':spaceId/events')
  @ApiResponseSchema({
    model: PaginatedEventsResponseDto,
    status: 200,
    description: 'Events for Collaboration Space Retrieved Successfully',
  })
  @Auth()
  async findEventsForSpace(
    @Param('spaceId') spaceId: string,
    @Query() query: FindEventQueryToCollaborationSpaceDto,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<PaginatedEventsResponseDto> {
    await this.collaborationSpaceService.validateMemberAccess(
      spaceId,
      currentUser,
    );

    const options: BuildEventOptions = {
      ...query,
      spaceId: spaceId,
      userId: currentUser.id,
    };
    const paginated = {
      page: query.page,
      limit: query.limit,
    };
    const paginatedResult = await this.eventService.findEventsPaginated(
      {
        options: options,
        paginated: paginated,
      },
      currentUser,
    );
    return EventMapper.toPaginatedResponseDto(
      paginatedResult.events,
      paginatedResult.total,
      paginatedResult.page,
      paginatedResult.limit,
    );
  }

  @Get(':id')
  @ApiResponseSchema({
    model: CollaborationSpaceResponseDto,
    status: 200,
    description: 'Collaboration Space Retrieved Successfully',
  })
  @Auth()
  async findCollaborationSpaceById(
    @Param('id') id: string,
    @CurrentUser() currentUser: { id: string },
  ): Promise<CollaborationSpaceResponseDto> {
    const includes = {
      includeCreator: true,
      includeDiscipline: true,
      includeMembers: true,
      includeWallPosts: true,
      includeNextEvent: true,
    };
    const spaceEntity =
      await this.collaborationSpaceService.findSpaceDetailsForUser(
        id,
        currentUser.id,
        includes,
      );
    return CollaborationSpaceMapper.toResponseDto(spaceEntity, includes);
  }

  @Post(':id/wallPost')
  @ApiBody({
    type: WallPostCreateDto,
  })
  @ApiResponseSchema({
    model: WallPostCreateAndUpdateResponseDto,
    status: 200,
    description: 'Wall Post Added Successfully',
  })
  @Auth({
    userRoles: [UserRole.PROFESSOR, UserRole.STUDENT],
  })
  async addWallPost(
    @Param('id') id: string,
    @Body() body: WallPostCreateDto,
    @CurrentUser() currentUser: { id: string; userRole: UserRole, name: string },
  ): Promise<WallPostCreateAndUpdateResponseDto> {
    const wallPost = await this.collaborationSpaceService.addWallPostToSpace(
      {
        spaceId: id,
        ...body,
      },
      currentUser,
      { includeCreator: true },
    );
    const responseDto = WallPostMapper.toResponseDto(wallPost, {
      includeCreator: true,
    });
    return responseDto;
  }

  @Delete('/wallPost/:postId')
  @ApiResponseSchema({
    status: 204,
    description: 'Wall Post Removed Successfully',
  })
  @Auth({
    userRoles: [UserRole.PROFESSOR, UserRole.STUDENT],
  })
  async removeWallPost(
    @Param('postId') postId: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    await this.collaborationSpaceService.removeWallPostFromSpace(
      postId,
      currentUser,
    );
  }

  @Get('/wallPost/:postId')
  @ApiResponseSchema({
    model: WallPostResponseDto,
    status: 200,
    description: 'Wall Post Retrieved Successfully',
  })
  @Auth()
  async findWallPost(
    @Param('postId') postId: string,
  ): Promise<WallPostResponseDto> {
    const options: WallPostIncludes = {
      includeCreator: true,
      includeSpace: true,
      includeAttachments: true,
    };
    const wallPost = await this.collaborationSpaceService.findWallPostById(
      postId,
      options,
    );
    return WallPostMapper.toResponseDto(wallPost, options);
  }

  @Put('/wallPost/:postId')
  @ApiBody({
    type: WallPostUpdateDto,
  })
  @ApiResponseSchema({
    model: WallPostCreateAndUpdateResponseDto,
    status: 200,
    description: 'Wall Post Updated Successfully',
  })
  @Auth({
    userRoles: [UserRole.PROFESSOR, UserRole.STUDENT],
  })
  async updateWallPost(
    @Param('postId') postId: string,
    @Body() body: WallPostUpdateDto,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<WallPostCreateAndUpdateResponseDto> {
    const options = { includeCreator: true };
    const updatedPost = await this.collaborationSpaceService.updateWallPost(
      {
        id: postId,
        ...body,
      },
      currentUser,
      body.resourceIds,
      options,
    );
    return WallPostMapper.toResponseDto(updatedPost, options);
  }
}
