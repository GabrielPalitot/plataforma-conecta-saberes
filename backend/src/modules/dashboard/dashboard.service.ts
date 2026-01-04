import { Inject, Injectable } from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { EventService } from '../event/event.service';
import {
  DashboardResponseDto,
  SummaryResponseDto,
  CardCollaborationSpaceResponseDto,
  UpComingEventResponseDto,
  AdminDashboardSummaryDto,
} from './presentation/dashboard.schema';
import { PrismaService } from 'src/infra/prisma/prisma.service';
const UPCOMING_EVENTS_LIMIT = 3;
const COLLABORATION_SPACES_LIMIT = 3;
@Injectable()
export class DashboardService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly prisma: PrismaService,
    private readonly eventService: EventService,
  ) {}

  async getAdminDashboardSummary(): Promise<AdminDashboardSummaryDto> {
    this.logger.log(`Fetching admin dashboard summary`, DashboardService.name);
    const [
      totalCourses,
      totalDisciplines,
      totalUsers,
      totalActiveCollaborationSpaces,
    ] = await this.prisma.$transaction([
      this.prisma.courses.count(),
      this.prisma.disciplines.count(),
      this.prisma.user.count(),
      this.prisma.collaborationSpaces.count({
        where: { isActive: true },
      }),
    ]);

    return {
      totalCourses,
      totalDisciplines,
      totalUsers,
      totalActiveCollaborationSpaces,
    };
  }

  async getDashboard(userId: string): Promise<DashboardResponseDto> {
    this.logger.log(
      `Building dashboard for user ${userId}`,
      'DashboardService',
    );

    const now = new Date();
    const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const membershipsQuery = this.prisma.spaceMember.findMany({
      where: { userId: userId },
      include: {
        space: {
          include: {
            discipline: {
              include: {
                course: true,
              },
            },
            _count: {
              select: { members: true },
            },
          },
        },
      },
      orderBy: {
        space: { spaceName: 'asc' },
      },
      take: COLLABORATION_SPACES_LIMIT,
    });

    const [memberships, allUpcomingEvents, weeklyEvents, totalSpacesCount] =
      await Promise.all([
        membershipsQuery,
        this.eventService.getUpcomingEventsForUser(
          userId,
          now,
          undefined,
          UPCOMING_EVENTS_LIMIT,
        ),
        this.eventService.getUpcomingEventsForUser(userId, now, oneWeekFromNow),
        this.prisma.spaceMember.count({ where: { userId: userId } }),
      ]);

    const collaborationSpaces: CardCollaborationSpaceResponseDto[] =
      memberships.map((member) => {
        const nextEventForSpace = allUpcomingEvents.find(
          (event) => event.spaceId.value === member.space.id,
        );

        return {
          id: member.space.id,
          spaceName: member.space.spaceName,
          membersCount: member.space._count.members,
          disciplineName: member.space.discipline.name,
          courseName: member.space.discipline.course.name,
          upComingEvent: nextEventForSpace
            ? {
                id: nextEventForSpace.id,
                eventTitle: nextEventForSpace.title,
                eventStartDate: nextEventForSpace.startTime,
                collaborationSpaceName:
                  nextEventForSpace.collaborationSpace?.spaceName ?? '',
              }
            : null,
        };
      });

    const summary: SummaryResponseDto = {
      totalSpaces: totalSpacesCount,
      studentsNumber: memberships.reduce(
        (acc, m) => acc + (m.space._count.members || 0),
        0,
      ),
      weekEventsNumber: weeklyEvents.length,
    };

    const upComingEvents: UpComingEventResponseDto[] = allUpcomingEvents.map(
      (event) => ({
        id: event.id,
        eventTitle: event.title,
        eventStartDate: event.startTime,
        collaborationSpaceName: event.collaborationSpace?.spaceName ?? '',
      }),
    );

    return {
      summary,
      collaborationSpaces,
      upComingEvents,
    };
  }
}
