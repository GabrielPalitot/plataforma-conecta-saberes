import { PrismaService } from 'src/infra/prisma/prisma.service';
import { CollaborationSpace } from '../domain/collaborationSpace.entity';
import {
  WallPostIncludes,
  ICollaborationSpaceRepository,
  FindSpaceParams,
  CollaborationSpaceIncludes,
  OptionsCollaborationSpaceBuild,
  PaginatedWallPostOptions,
  FindWallPostParams,
  PaginatedSpaceMemberOptions,
  FindSpaceMemberParams,
} from '../domain/collaborationSpace.repository.interface';
import { SpaceMember } from '../../spaceMember/domain/spaceMember.entity';
import { CollaborationSpaceMapper } from './collaborationSpace.mapper';
import { EventParticipationStatus, Prisma, SpaceMemberRole } from '@prisma/client';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { Injectable } from '@nestjs/common';
import { WallPost } from '../domain/wallPost.entity';
import { WallPostMapper } from './wallPost.mapper';
import { SpaceMemberMapper } from 'src/modules/spaceMember/infraestructure/spaceMember.mapper';
import { SpaceStats } from '../collaborationSpace.service';

@Injectable()
export class PrismaCollaborationSpaceRepository
  implements ICollaborationSpaceRepository {
  constructor(private readonly prisma: PrismaService) { }

  async findById(
    id: string,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace | null> {
    const includeClauseBuilt =
      this.buildCollaborationSpaceIncludeClause(options);
    const prismaCollaborationSpace =
      await this.prisma.collaborationSpaces.findUnique({
        where: { id },
        include: includeClauseBuilt,
      });
    if (!prismaCollaborationSpace) {
      return null;
    }
    return CollaborationSpaceMapper.toDomain(prismaCollaborationSpace);
  }

  async save(
    space: CollaborationSpace,
    options?: CollaborationSpaceIncludes,
  ): Promise<CollaborationSpace> {
    const data = CollaborationSpaceMapper.toPersistence(space);
    const updatedPrismaSpace = await this.prisma.collaborationSpaces.update({
      where: { id: space.id },
      data,
      include: this.buildCollaborationSpaceIncludeClause(options),
    });
    return CollaborationSpaceMapper.toDomain(updatedPrismaSpace);
  }

  async getSpaceStats(spaceId: string): Promise<SpaceStats> {
    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);

    const [
      weeklyPostsCount,
      pastEventsCount,
      totalMembers,
      totalConfirmedParticipations
    ] = await this.prisma.$transaction([
      this.prisma.wallPost.count({
        where: {
          spaceId,
          createdAt: {
            gte: sevenDaysAgo,
          },
        },
      }),

      this.prisma.event.count({
        where: {
          spaceId,
          endTime: {
            lt: now,
          },
        },
      }),

      this.prisma.spaceMember.count({
        where: {
          spaceId,
        },
      }),

      this.prisma.eventParticipation.count({
        where: {
          participationStatus: EventParticipationStatus.CONFIRMED,
          event: {
            spaceId: spaceId,
            endTime: {
              lt: now,
            },
          },
        },
      }),
    ]);

    let averageParticipation = 0;

    if (pastEventsCount > 0 && totalMembers > 0) {
      const totalPossibleParticipations = pastEventsCount * totalMembers;

      averageParticipation = (totalConfirmedParticipations / totalPossibleParticipations) * 100;
    }

    return {
      weeklyPostsCount,
      pastEventsCount,
      averageParticipation: parseFloat(averageParticipation.toFixed(1)),
    };
  }
  private buildWhereClause(
    params: OptionsCollaborationSpaceBuild,
  ): Prisma.CollaborationSpacesWhereInput {
    const whereClause: Prisma.CollaborationSpacesWhereInput = {};

    if (params.isActive !== undefined) {
      whereClause.isActive = params.isActive;
    }
    if (params.memberId) {
      whereClause.members = {
        some: {
          userId: params.memberId,
        },
      };
    }
    if (params.creatorId) {
      whereClause.creatorId = params.creatorId;
    }
    if (params.disciplineId) {
      whereClause.disciplineId = params.disciplineId;
    }
    if (params.courseId) {
      whereClause.discipline = {
        courseId: params.courseId,
      };
    }
    if (params.spaceName) {
      whereClause.spaceName = {
        contains: params.spaceName,
        mode: 'insensitive',
      };
    }
    return whereClause;
  }
  async findAndCount(
    params: FindSpaceParams,
  ): Promise<[CollaborationSpace[], number]> {
    const { paginated, options } = params;
    const { page = 1, limit = 10, search } = paginated || {};
    const restOptions = options || {};
    const skip = (page - 1) * limit;

    const whereClause: Prisma.CollaborationSpacesWhereInput =
      this.buildWhereClause(restOptions);

    if (search) {
      whereClause.OR = [
        { spaceName: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { discipline: { name: { contains: search, mode: 'insensitive' } } },
        {
          discipline: {
            course: { name: { contains: search, mode: 'insensitive' } },
          },
        },
      ];
    }

    const includeClauseBuilt = this.buildCollaborationSpaceIncludeClause(
      params.includes,
    );

    const [prismaSpaces, total] = await this.prisma.$transaction([
      this.prisma.collaborationSpaces.findMany({
        where: whereClause,
        include: includeClauseBuilt,
        skip: skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.collaborationSpaces.count({ where: whereClause }),
    ]);

    const spaces = prismaSpaces.map((space) =>
      CollaborationSpaceMapper.toDomain(space),
    );
    return [spaces, total];
  }

  async findEmailsBySpaceId(spaceId: string): Promise<string[]> {
    const members = await this.prisma.spaceMember.findMany({
      where: { spaceId },
      select: {
        user: {
          select: { email: true }
        }
      }
    });
    return members.map(m => m.user.email);
  }

  async createSpace(
  data: CollaborationSpace,
  options ?: CollaborationSpaceIncludes,
): Promise < CollaborationSpace > {
  const spaceData = CollaborationSpaceMapper.toPersistence(data);
  const prismaSpace = await this.prisma.collaborationSpaces.create({
    data: spaceData,
    include: this.buildCollaborationSpaceIncludeClause(options),
  });
  return CollaborationSpaceMapper.toDomain(prismaSpace);
}

  async addMemberToSpace(member: SpaceMember): Promise < void> {
  await this.prisma.collaborationSpaces.update({
    where: { id: member.spaceId.value },
    data: {
      members: {
        create: {
          userId: member.userId.value,
          spaceRole: member.spaceRole,
        },
      },
    },
  });
}

  async removeMemberFromSpace(
  spaceId: Identifier,
  userId: Identifier,
): Promise < void> {
  await this.prisma.collaborationSpaces.update({
    where: { id: spaceId.value },
    data: {
      members: {
        delete: {
          spaceId_userId: {
            spaceId: spaceId.value,
            userId: userId.value,
          },
        },
      },
    },
  });
}

  async updateMemberInSpace(member: SpaceMember): Promise < void> {
  await this.prisma.collaborationSpaces.update({
    where: { id: member.spaceId.value },
    data: {
      members: {
        update: {
          where: {
            spaceId_userId: {
              spaceId: member.spaceId.value,
              userId: member.userId.value,
            },
          },
          data: {
            spaceRole: member.spaceRole,
          },
        },
      },
    },
  });
}

  async findMemberInSpace(
  spaceId: string,
  userId: string,
): Promise < SpaceMember | null > {
  const prismaMember = await this.prisma.spaceMember.findUnique({
    where: {
      spaceId_userId: {
        spaceId,
        userId,
      },
    },
  });

  if(!prismaMember) {
    return null;
  }
    return SpaceMemberMapper.toDomain(prismaMember);
}

  async delete (id: string): Promise < void> {
  await this.prisma.collaborationSpaces.delete({ where: { id } });
}

  async addWallPostToSpace(
  wallPost: WallPost,
  resourceIds ?: string[],
  options ?: WallPostIncludes,
): Promise < WallPost > {
  const wallPostData = WallPostMapper.toPersistence(wallPost);
  const newPrismaWallPost = await this.prisma.wallPost.create({
    data: {
      ...wallPostData,
      attachments: resourceIds
        ? {
          connect: resourceIds.map((id) => ({ id })),
        }
        : undefined,
    },
    include: this.buildWallPostIncludeClause(options),
  });
  return WallPostMapper.toDomain(newPrismaWallPost);
}

  async removeWallPostFromSpace(wallPostId: string): Promise < void> {
  await this.prisma.wallPost.delete({ where: { id: wallPostId } });
}

  async findWallPostById(
  wallPostId: string,
  options ?: WallPostIncludes,
): Promise < WallPost | null > {
  const includeClause = this.buildWallPostIncludeClause(options);
  const prismaWallPost = await this.prisma.wallPost.findUnique({
    where: { id: wallPostId },
    include: includeClause,
  });
  if(!prismaWallPost) {
    return null;
  }
    return WallPostMapper.toDomain(prismaWallPost);
}

  async saveWallPost(
  wallPost: WallPost,
  resourceIds ?: string[],
  options ?: WallPostIncludes,
): Promise < WallPost > {
  const data = WallPostMapper.toPersistence(wallPost);

  const prismaUpdateData: Prisma.WallPostUpdateInput = {
    content: data.content,
    isPinned: data.isPinned,
    attachmentUrl: data.attachmentUrl,
  };

  if(resourceIds !== undefined) {
  prismaUpdateData.attachments = {
    set: resourceIds.map((id) => ({ id })),
  };
}
const updatedPrismaWallPost = await this.prisma.wallPost.update({
  where: { id: wallPost.id },
  data: prismaUpdateData,
  include: this.buildWallPostIncludeClause(options),
});
return WallPostMapper.toDomain(updatedPrismaWallPost);
  }

  async findWallPostBySpaceId(
  spaceId: string,
  params: FindWallPostParams,
): Promise < [WallPost[], number] > {
  const whereClause: Prisma.WallPostWhereInput = {};

  const includeClause = this.buildWallPostIncludeClause(params.includes);

  if(params.options?.creator) {
  whereClause.authorId = params.options.creator;
}

if (params.options?.search) {
  whereClause.OR = [
    { content: { contains: params.options.search, mode: 'insensitive' } },
  ];
}

whereClause.spaceId = spaceId;

return this.returnWallPostPaginated(
  params.paginated || {},
  whereClause,
  includeClause,
);
  }

  async findMembersInSpace(
  spaceId: string,
  params: FindSpaceMemberParams,
): Promise < [SpaceMember[], number] > {
  const whereClause: Prisma.SpaceMemberWhereInput = {};
  const includeClause: Prisma.SpaceMemberInclude = {};
  whereClause.spaceId = spaceId;
  if(params.options?.spaceRole) {
  whereClause.spaceRole = params.options.spaceRole;
}

if (params.includes?.includeUser) {
  includeClause.user = true;
}

if (params.options?.search) {
  whereClause.OR = [
    {
      user: {
        name: { contains: params.options.search, mode: 'insensitive' },
      },
    },
  ];
}

return this.returnSpaceMemberPaginated(
  params.paginated || {},
  whereClause,
  includeClause,
);
  }

  async getMembersStats(
  spaceId: string,
): Promise < { total: number; moderators: number; participants: number } > {
  const groupResult = await this.prisma.spaceMember.groupBy({
    by: ['spaceRole'],
    where: { spaceId: spaceId },
    _count: {
      _all: true,
    },
  });

  let moderators = 0;
  let participants = 0;
  let owners = 0;

  groupResult.forEach((group) => {
    if (group.spaceRole === SpaceMemberRole.MODERATOR) {
      moderators = group._count._all;
    } else if (group.spaceRole === SpaceMemberRole.PARTICIPANT) {
      participants = group._count._all;
    } else if (group.spaceRole === SpaceMemberRole.OWNER) {
      owners = group._count._all;
    }
  });

  const total = moderators + participants + owners;

  return { total, moderators, participants };
}

  private async returnSpaceMemberPaginated(
  params: PaginatedSpaceMemberOptions,
  whereClause ?: Prisma.SpaceMemberWhereInput,
  includeClause ?: Prisma.SpaceMemberInclude,
): Promise < [SpaceMember[], number] > {
  const { page = 1, limit = 10 } = params;
  const skip = (page - 1) * limit;

  const [prismaSpaceMember, totalCount] = await this.prisma.$transaction([
    this.prisma.spaceMember.findMany({
      where: whereClause,
      include: includeClause,
      skip,
      take: limit,
    }),
    this.prisma.spaceMember.count({ where: whereClause }),
  ]);
  const spaceMember = prismaSpaceMember.map((spaceMember) =>
    SpaceMemberMapper.toDomain(spaceMember),
  );
  return [spaceMember, totalCount];
}

  private async returnWallPostPaginated(
  params: PaginatedWallPostOptions,
  whereClause ?: Prisma.WallPostWhereInput,
  includeClause ?: Prisma.WallPostInclude,
): Promise < [WallPost[], number] > {
  const { page = 1, limit = 10 } = params;
  const skip = (page - 1) * limit;

  const [prismaWallPosts, totalCount] = await this.prisma.$transaction([
    this.prisma.wallPost.findMany({
      where: whereClause,
      include: includeClause,
      skip,
      take: limit,
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' }
      ]
    }),
    this.prisma.wallPost.count({ where: whereClause }),
  ]);
  const wallPosts = prismaWallPosts.map((wallPost) =>
    WallPostMapper.toDomain(wallPost),
  );
  return [wallPosts, totalCount];
}

  private buildCollaborationSpaceIncludeClause(
  options ?: CollaborationSpaceIncludes,
): Prisma.CollaborationSpacesInclude {
  const includeClause: Prisma.CollaborationSpacesInclude = {
    _count: {
      select: { members: true },
    },
  };
  if (options?.includeMembers) {
    includeClause.members = { include: { user: true } };
  }
  if (options?.includeCreator) {
    includeClause.creator = true;
  }
  if (options?.includeDiscipline) {
    includeClause.discipline = { include: { course: true } };
  }
  if (options?.includeWallPosts) {
    includeClause.wallPosts = true;
  }
  // Isso é uma regra de negócio. Seria interessante refatorar para a camada de serviço.
  if (options?.includeNextEvent) {
    includeClause.events = {
      where: {
        startTime: {
          gte: new Date(),
        },
      },
      orderBy: {
        startTime: 'asc',
      },
      take: 1,
    };
  }
  return includeClause;
}
  private buildWallPostIncludeClause(
  options ?: WallPostIncludes,
  spaceId ?: string,
): Prisma.WallPostInclude {
  const includeClause: Prisma.WallPostInclude = {
    _count: { select: { comments: true } },
  };

  if (options?.includeAttachments) {
    includeClause.attachments = true;
  }

  if (options?.includeCreator) {
    includeClause.creator = {
      include: {
        SpaceMember: {
          where: { spaceId: spaceId },
          select: { spaceRole: true },
        },
      },
    };
  }
  if (options?.includeSpace) {
    includeClause.space = true;
  }
  return includeClause;
}
}
