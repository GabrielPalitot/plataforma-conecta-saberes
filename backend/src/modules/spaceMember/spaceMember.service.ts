import {
  BadRequestException,
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { CollaborationSpaceService } from '../collaborationSpace/collaborationSpace.service';
import { UsersService } from '../user/user.service';
import { UserRole } from '../user/domain/user.entity';
import { SpaceMember, SpaceMemberRole } from './domain/spaceMember.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import {
  FindSpaceMemberParams,
  ICollaborationSpaceRepository,
} from '../collaborationSpace/domain/collaborationSpace.repository.interface';

export interface ActingUserParams {
  id: string;
  role: UserRole;
}

export interface UpdateSpaceMemberParams {
  spaceId: string;
  userIdToUpdate: string;
  newRole: SpaceMemberRole;
  actingUser: ActingUserParams;
}

@Injectable()
export class SpaceMemberService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly usersService: UsersService,
    @Inject(forwardRef(() => CollaborationSpaceService))
    private readonly collaborationSpaceService: CollaborationSpaceService,
    @Inject(ICollaborationSpaceRepository)
    private readonly collaborationSpaceRepository: ICollaborationSpaceRepository,
  ) {}
  async addMemberToSpace(
    spaceId: string,
    userIdToAdd: string,
    actingUser: ActingUserParams,
  ): Promise<void> {
    this.logger.log(
      'ADDING MEMBER TO COLLABORATION SPACE',
      SpaceMemberService.name,
    );
    const collaborationSpace =
      await this.collaborationSpaceService.findCollaborationSpaceById(spaceId, {
        includeMembers: true,
      });

    if (actingUser.role !== UserRole.ADMIN) {
      const isActingUserMember = collaborationSpace.members?.find(
        (member) => member.userId.value === actingUser.id,
      );
      if (
        !isActingUserMember ||
        ![SpaceMemberRole.OWNER, SpaceMemberRole.MODERATOR].includes(
          isActingUserMember.spaceRole,
        )
      ) {
        throw new BadRequestException(
          'Only OWNERS or MODERATORS can add members to the space',
        );
      }
    }

    const member = await this.collaborationSpaceRepository.findMemberInSpace(
      spaceId,
      userIdToAdd,
    );

    if (member) {
      throw new BadRequestException('Member already exists in the space');
    }

    const updatedCollaborationSpace = collaborationSpace.addMember(
      Identifier.create(userIdToAdd),
      SpaceMemberRole.PARTICIPANT,
    );

    const newMember = updatedCollaborationSpace.members?.find(
      (member) => member.userId.value === userIdToAdd,
    );

    if (!newMember) {
      throw new BadRequestException('Failed to add member to the space');
    }

    await this.collaborationSpaceRepository.addMemberToSpace(newMember);

    this.logger.log(
      'MEMBER ADDED TO COLLABORATION SPACE',
      SpaceMemberService.name,
    );
  }

  async findMembersInSpace(
    spaceId: string,
    query: FindSpaceMemberParams,
  ): Promise<{
    members: SpaceMember[];
    total: number;
    page: number;
    limit: number;
  }> {
    this.logger.log(
      'FINDING PAGINATED SPACE MEMBERS WITH FILTERS: ' + JSON.stringify(query),
      SpaceMember.name,
    );

    const { page = 1, limit = 10 } = query.paginated || {};
    const [members, total] =
      await this.collaborationSpaceRepository.findMembersInSpace(
        spaceId,
        query,
      );
    this.logger.log(
      `FOUND ${total} SPACE MEMBERS - PAGE ${page} - LIMIT ${limit}`,
      SpaceMember.name,
    );
    return { members, total, page, limit };
  }

  async getSpaceMemberStats(
    spaceId: string,
  ): Promise<{ total: number; moderators: number; participants: number }> {
    this.logger.log('GETTING MEMBER STATS', SpaceMemberService.name);
    const result =
      await this.collaborationSpaceRepository.getMembersStats(spaceId);
    return result;
  }

  async findMemberInSpace(
    spaceId: string,
    userId: string,
  ): Promise<SpaceMember> {
    this.logger.log(
      'FINDING MEMBER IN COLLABORATION SPACE',
      SpaceMemberService.name,
    );
    const spaceMember =
      await this.collaborationSpaceRepository.findMemberInSpace(
        Identifier.create(spaceId).value,
        Identifier.create(userId).value,
      );
    if (!spaceMember) {
      throw new ForbiddenException(
        'Member with given user ID not found in the space',
      );
    }
    this.logger.log(
      'MEMBER FOUND IN COLLABORATION SPACE',
      SpaceMemberService.name,
    );
    return spaceMember;
  }

  async updateMemberInSpace(
    updateParams: UpdateSpaceMemberParams,
  ): Promise<void> {
    this.logger.log(
      'UPDATING MEMBER IN COLLABORATION SPACE',
      SpaceMemberService.name,
    );
    const collaborationSpace =
      await this.collaborationSpaceService.findCollaborationSpaceById(
        updateParams.spaceId,
        {
          includeMembers: true,
        },
      );

    const isActingUserMember = collaborationSpace.members?.find(
      (member) => member.userId.value === updateParams.actingUser.id,
    );
    if (updateParams.actingUser.role !== UserRole.ADMIN) {
      if (
        !isActingUserMember ||
        ![SpaceMemberRole.OWNER, SpaceMemberRole.MODERATOR].includes(
          isActingUserMember.spaceRole,
        )
      ) {
        throw new BadRequestException(
          'Only OWNERS or MODERATORS can upgrade members to MODERATOR role',
        );
      }
    }
    const updatedCollaborationSpace = collaborationSpace.updateMemberInSpace(
      Identifier.create(updateParams.userIdToUpdate),
      updateParams.newRole,
    );

    const upgradedMember = updatedCollaborationSpace.members?.find(
      (member) => member.userId.value === updateParams.userIdToUpdate,
    );

    if (!upgradedMember) {
      throw new BadRequestException(
        'Failed to upgrade member to MODERATOR role',
      );
    }

    await this.collaborationSpaceRepository.updateMemberInSpace(upgradedMember);

    this.logger.log(
      'MEMBER UPGRADED TO MODERATOR IN COLLABORATION SPACE',
      SpaceMemberService.name,
    );
  }

  async addOwnerMemberToSpace(
    spaceId: string,
    userIdToAdd: string,
    actingUser: ActingUserParams,
  ) {
    this.logger.log(
      'ADDING MEMBER TO COLLABORATION SPACE',
      SpaceMemberService.name,
    );
    const collaborationSpace =
      await this.collaborationSpaceService.findCollaborationSpaceById(spaceId, {
        includeMembers: true,
      });

    const isActingUserMember = collaborationSpace.members?.find(
      (member) => member.userId.value === actingUser.id,
    );

    if (
      isActingUserMember &&
      isActingUserMember.spaceRole !== SpaceMemberRole.OWNER
    ) {
      throw new BadRequestException(
        'Only OWNERS can add OWNER members to the space',
      );
    }

    const updatedCollaborationSpace = collaborationSpace.addMember(
      Identifier.create(userIdToAdd),
      SpaceMemberRole.OWNER,
    );

    const newMember = updatedCollaborationSpace.members?.find(
      (member) => member.userId.value === userIdToAdd,
    );

    if (!newMember) {
      throw new BadRequestException('Failed to add member to the space');
    }

    await this.collaborationSpaceRepository.addMemberToSpace(newMember);

    this.logger.log(
      'MEMBER ADDED TO COLLABORATION SPACE',
      SpaceMemberService.name,
    );
  }

  async removeMemberFromSpace(spaceId: string, userId: string): Promise<void> {
    this.logger.log(
      'REMOVING MEMBER FROM COLLABORATION SPACE',
      SpaceMemberService.name,
    );
    const collaborationSpace =
      await this.collaborationSpaceService.findCollaborationSpaceById(spaceId, {
        includeMembers: true,
      });
    await this.usersService.findById(userId);
    const userIdVo = Identifier.create(userId);
    const spaceIdVo = Identifier.create(spaceId);

    collaborationSpace.removeMember(userIdVo);

    await this.collaborationSpaceRepository.removeMemberFromSpace(
      spaceIdVo,
      userIdVo,
    );

    this.logger.log(
      'MEMBER REMOVED FROM COLLABORATION SPACE',
      SpaceMemberService.name,
    );
  }

  async isAuthorityInSpace(
    spaceId: string,
    user: { id: string; userRole: UserRole },
  ): Promise<boolean> {
    if (user.userRole === UserRole.ADMIN) return true;
    const spaceMember = await this.findMemberInSpace(spaceId, user.id);
    return (
      spaceMember.spaceRole === SpaceMemberRole.OWNER ||
      spaceMember.spaceRole === SpaceMemberRole.MODERATOR
    );
  }

  async getAllMemberEmails(spaceId: string): Promise<string[]> {
    const members = await this.collaborationSpaceRepository.findEmailsBySpaceId(spaceId); 
    return members;
  }
}
