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
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { SpaceMemberRole } from '../domain/spaceMember.entity';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import {
  AddMemberDto,
  FindSpaceMemberQueryDto,
  PaginatedSpaceMemberResponseDto,
  SpaceMemberStatsDto,
  SpaceRoleResponseDto,
  UpdateMemberInSpaceDto,
} from './spaceMember.schema';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { SpaceMemberService } from '../spaceMember.service';
import { UserRole } from 'src/modules/user/domain/user.entity';
import {
  OptionsSpaceMemberBuild,
  PaginatedSpaceMemberOptions,
  SpaceMemberIncludes,
} from 'src/modules/collaborationSpace/domain/collaborationSpace.repository.interface';
import { SpaceMemberMapper } from '../infraestructure/spaceMember.mapper';
import { CollaborationSpaceService } from 'src/modules/collaborationSpace/collaborationSpace.service';

@ApiTags('Space Members')
@Controller('SpaceMembers')
export class SpaceMemberController {
  constructor(
    private readonly spaceMemberService: SpaceMemberService,
    private readonly collaborationSpaceService: CollaborationSpaceService,
  ) {}

  @Post(':spaceId/members')
  @ApiBody({
    type: AddMemberDto,
  })
  @ApiResponseSchema({
    status: 204,
    description: 'Member Added to Collaboration Space Successfully',
  })
  @Auth({
    spaceRoles: [SpaceMemberRole.OWNER, SpaceMemberRole.MODERATOR],
  })
  async addMemberToSpace(
    @Param('spaceId') spaceId: string,
    @Body() body: AddMemberDto,
    @CurrentUser() user: UserResponseDto,
  ): Promise<void> {
    await this.spaceMemberService.addMemberToSpace(spaceId, body.userId, {
      id: user.id,
      role: user.userRole,
    });
  }

  @Put(':spaceId/members/upgrade/:userId')
  @ApiBody({
    type: UpdateMemberInSpaceDto,
  })
  @ApiResponseSchema({
    status: 204,
    description:
      'Member Upgraded to Moderator Role in Collaboration Space Successfully',
  })
  @Auth({
    spaceRoles: [SpaceMemberRole.OWNER, SpaceMemberRole.MODERATOR],
  })
  async updateMemberInSpace(
    @Param('spaceId') spaceId: string,
    @Param('userId') userId: string,
    @Body() body: UpdateMemberInSpaceDto,
    @CurrentUser() user: UserResponseDto,
  ): Promise<void> {
    const updateParams = {
      spaceId,
      userIdToUpdate: userId,
      newRole: body.newRole,
      actingUser: {
        id: user.id,
        role: user.userRole,
      },
    };
    await this.spaceMemberService.updateMemberInSpace(updateParams);
  }

  @Delete(':spaceId/members/:userId')
  @ApiResponseSchema({
    status: 204,
    description: 'Member Removed from Collaboration Space Successfully',
  })
  @Auth({
    spaceRoles: [SpaceMemberRole.OWNER, SpaceMemberRole.MODERATOR],
  })
  async removeMemberFromSpace(
    @Param('spaceId') spaceId: string,
    @Param('userId') userId: string,
  ): Promise<void> {
    await this.spaceMemberService.removeMemberFromSpace(spaceId, userId);
  }

  @Get(':spaceId/members')
  @ApiResponseSchema({
    status: 200,
    description: 'Members Found in Collaboration Space Successfully',
    model: PaginatedSpaceMemberResponseDto,
  })
  @Auth()
  async findMembersInSpace(
    @Param('spaceId') spaceId: string,
    @Query() query: FindSpaceMemberQueryDto,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<PaginatedSpaceMemberResponseDto> {
    await this.collaborationSpaceService.validateMemberAccess(
      spaceId,
      currentUser,
    );
    const paginated: PaginatedSpaceMemberOptions = {
      page: query.page,
      limit: query.limit,
    };
    const options: OptionsSpaceMemberBuild = {
      spaceRole: query.spaceRole,
      search: query.search,
    };
    const includes: SpaceMemberIncludes = {
      includeUser: query.includeMember,
    };
    const paginatedResult = await this.spaceMemberService.findMembersInSpace(
      spaceId,
      {
        options,
        paginated,
        includes,
      },
    );
    return SpaceMemberMapper.toPaginatedResponseDto(
      paginatedResult.members,
      paginatedResult.total,
      paginatedResult.page,
      paginatedResult.limit,
    );
  }

  @Get(':spaceId/stats')
  @ApiResponseSchema({
    model: SpaceMemberStatsDto,
    status: 200,
  })
  @Auth()
  async getStats(
    @Param('spaceId') spaceId: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<SpaceMemberStatsDto> {
    await this.collaborationSpaceService.validateMemberAccess(
      spaceId,
      currentUser,
    );
    const stats = await this.spaceMemberService.getSpaceMemberStats(spaceId);
    const dto = new SpaceMemberStatsDto();
    dto.totalMembers = stats.total;
    dto.moderatorsCount = stats.moderators;
    dto.participantsCount = stats.participants;
    return dto;
  }

  @Get(':spaceId/my-role')
  @ApiResponseSchema({
    model: SpaceRoleResponseDto,
    status: 200,
  })
  @Auth()
  async getMyRole(
    @Param('spaceId') spaceId: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<SpaceRoleResponseDto> {
    if (currentUser.userRole === UserRole.ADMIN) {
      return { role: SpaceMemberRole.OWNER };
    }
    const member = await this.spaceMemberService.findMemberInSpace(
      spaceId,
      currentUser.id,
    );
    const dto = new SpaceRoleResponseDto();
    dto.role = member.spaceRole;
    return dto;
  }
}
