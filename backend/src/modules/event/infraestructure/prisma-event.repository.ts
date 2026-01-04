import { Injectable } from '@nestjs/common';
import {
  BuildEventOptions,
  EventIncludes,
  FindEventParams,
  IEventRepository,
} from '../domain/event.repository.interface';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { EventMapper, PrismaEventWithRelations } from './event.mapper';
import { Event } from '../domain/event.entity';
import { EventParticipationStatus, Prisma } from '@prisma/client';

@Injectable()
export class PrismaEventRepository implements IEventRepository {
  constructor(private readonly prisma: PrismaService) {}

  async countEvents(
    prismaEvents: PrismaEventWithRelations[],
  ): Promise<Event[]> {
    const eventIds = prismaEvents.map((event) => event.id);
    const participationCounts = await this.prisma.eventParticipation.groupBy({
      by: ['eventId', 'participationStatus'],
      where: { eventId: { in: eventIds } },
      _count: { _all: true },
    });

    const countsMap = new Map<
      string,
      { confirmed: number; maybe: number; declined: number }
    >();
    for (const group of participationCounts) {
      if (!countsMap.has(group.eventId)) {
        countsMap.set(group.eventId, { confirmed: 0, maybe: 0, declined: 0 });
      }
      const currentCounts = countsMap.get(group.eventId)!;
      switch (group.participationStatus) {
        case EventParticipationStatus.CONFIRMED:
          currentCounts.confirmed = group._count._all;
          break;
        case EventParticipationStatus.MAYBE:
          currentCounts.maybe = group._count._all;
          break;
        case EventParticipationStatus.DECLINED:
          currentCounts.declined = group._count._all;
          break;
      }
    }

    const events = prismaEvents.map((prismaEvent) => {
      const enrichedPrismaEvent = {
        ...prismaEvent,
        _counts: countsMap.get(prismaEvent.id) || {
          confirmed: 0,
          maybe: 0,
          declined: 0,
        },
      };
      return EventMapper.toDomain(enrichedPrismaEvent);
    });
    return events;
  }

  async groupParticipationsByStatus(eventId: string): Promise<{
    confirmed: number;
    maybe: number;
    declined: number;
  }> {
    const participationCounts = await this.prisma.eventParticipation.groupBy({
      by: ['eventId', 'participationStatus'],
      where: { eventId: eventId },
      _count: { _all: true },
    });

    const counts = { confirmed: 0, maybe: 0, declined: 0 };

    for (const group of participationCounts) {
      switch (group.participationStatus) {
        case EventParticipationStatus.CONFIRMED:
          counts.confirmed = group._count._all;
          break;
        case EventParticipationStatus.MAYBE:
          counts.maybe = group._count._all;
          break;
        case EventParticipationStatus.DECLINED:
          counts.declined = group._count._all;
          break;
      }
    }

    return counts;
  }
  private buildEventsWhereClause(
    options?: BuildEventOptions,
  ): Prisma.EventWhereInput {
    const whereClause: Prisma.EventWhereInput = {};
    if (!options) {
      return whereClause;
    }
    if (options.eventId) {
      whereClause.id = options.eventId;
    }
    if (options.title) {
      whereClause.title = { contains: options.title, mode: 'insensitive' };
    }
    if (options.spaceId) {
      whereClause.spaceId = options.spaceId;
    }
    if (options.createdBy) {
      whereClause.createdById = options.createdBy;
    }
    if (options.startTimeFrom || options.startTimeTo) {
      whereClause.startTime = {};
      if (options.startTimeFrom) {
        whereClause.startTime.gte = options.startTimeFrom;
      }
      if (options.startTimeTo) {
        whereClause.startTime.lte = options.startTimeTo;
      }
    }
    if (options.endTimeFrom || options.endTimeTo) {
      whereClause.endTime = {};
      if (options.endTimeFrom) {
        whereClause.endTime.gte = options.endTimeFrom;
      }
      if (options.endTimeTo) {
        whereClause.endTime.lte = options.endTimeTo;
      }
    }
    if (options.onlyUpcoming) {
      whereClause.startTime = {
        gte: new Date(),
      };
    }
    return whereClause;
  }
  async findAndCountEvents(
    params: FindEventParams,
  ): Promise<[Event[], number]> {
    const includeClause: Prisma.EventInclude = {};

    const { page = 1, limit = 10, search } = params.paginated || {};
    const skip = (page - 1) * limit;

    if (params.options?.userId) {
      includeClause.EventParticipation = {
        where: { studentId: params.options.userId },
      };
    }
    if (params.includes?.includeSpace) {
      includeClause.space = true;
    }

    const whereClause = this.buildEventsWhereClause(params.options);

    if (params.options?.onlyEligible) {
      whereClause.space = {
        members: {
          some: {
            userId: params.options.userId,
          },
        },
      };
    }

    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { eventDescription: { contains: search, mode: 'insensitive' } },
        { id: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [prismaEvents, totalCount] = await this.prisma.$transaction([
      this.prisma.event.findMany({
        where: whereClause,
        include: includeClause,
        skip,
        take: limit,
        orderBy: { startTime: params.options?.orderDirection || 'desc' },
      }),
      this.prisma.event.count({ where: whereClause }),
    ]);
    const events = await this.countEvents(prismaEvents);
    return [events, totalCount];
  }

  async create(event: Event): Promise<Event> {
    const createdEvent = await this.prisma.event.create({
      data: EventMapper.toPersistence(event),
    });
    return EventMapper.toDomain(createdEvent);
  }

  async save(event: Event): Promise<Event> {
    const updatedEvent = await this.prisma.event.update({
      where: { id: event.id },
      data: EventMapper.toPersistence(event),
    });
    return EventMapper.toDomain(updatedEvent);
  }

  async findById(
    eventId: string,
    options?: EventIncludes,
    userId?: string,
  ): Promise<Event | null> {
    const prismaEventInclude: Prisma.EventInclude = {};
    if (userId) {
      prismaEventInclude.EventParticipation = {
        where: { studentId: userId },
      };
    }

    if (options?.includeCreator) {
      prismaEventInclude.creator = true;
    }

    const prismaEvent = await this.prisma.event.findUnique({
      where: { id: eventId },
      include: prismaEventInclude,
    });
    if (!prismaEvent) {
      return null;
    }

    const participationCounts = await this.groupParticipationsByStatus(eventId);

    const enrichedPrismaEvent = {
      ...prismaEvent,
      _counts: participationCounts,
    };
    return EventMapper.toDomain(enrichedPrismaEvent);
  }
  async delete(eventId: string): Promise<void> {
    await this.prisma.event.delete({ where: { id: eventId } });
  }

  async findUpcomingEventsForUser(
    userId: string,
    fromDate: Date,
    toDate?: Date,
    limit?: number,
  ): Promise<Event[]> {
    const startTimeFilter: Prisma.DateTimeFilter = {
      gte: fromDate,
    };

    if (toDate) {
      startTimeFilter.lte = toDate;
    }

    const whereClause: Prisma.EventWhereInput = {
      startTime: startTimeFilter,
      space: {
        members: {
          some: { userId: userId },
        },
      },
    };

    const prismaEvents = await this.prisma.event.findMany({
      where: whereClause,
      include: {
        space: true,
      },
      orderBy: { startTime: 'asc' },
      take: limit,
    });

    return prismaEvents.map((prismaEvent) => EventMapper.toDomain(prismaEvent));
  }

  async findEligibleEventsForUser(userId: string): Promise<Event[]> {
    const prismaEvents = await this.prisma.event.findMany({
      where: {
        space: {
          members: {
            some: { userId: userId },
          },
        },
      },
    });
    return prismaEvents.map((prismaEvent) => EventMapper.toDomain(prismaEvent));
  }
}
