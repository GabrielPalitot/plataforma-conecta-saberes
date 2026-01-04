import { Injectable } from '@nestjs/common';
import {
  EventParticipationIncludes,
  IEventParticipationRepository,
  ParticipationWithDetails,
} from '../domain/event-participation.repository.interface';
import { EventParticipation } from '../domain/event-participation.entity';
import { EventParticipationMapper } from './event-participation.mapper';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import {
  Prisma,
  SpaceMemberRole as PrismaSpaceMemberRole,
} from '@prisma/client';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { QueryPaginatedEventParticipationParams } from '../event-participation.service';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';

@Injectable()
export class PrismaEventParticipationRepository
  implements IEventParticipationRepository
{
  constructor(private readonly prisma: PrismaService) {}
  async create(participation: EventParticipation): Promise<EventParticipation> {
    const data = EventParticipationMapper.toPersistence(participation);
    const createdParticipation = await this.prisma.eventParticipation.create({
      data,
    });
    return EventParticipationMapper.toDomain(createdParticipation);
  }

  async save(participation: EventParticipation): Promise<EventParticipation> {
    const data = EventParticipationMapper.toPersistence(participation);
    const updatedParticipation = await this.prisma.eventParticipation.update({
      where: { id: participation.id },
      data,
    });
    return EventParticipationMapper.toDomain(updatedParticipation);
  }
  async findByEventAndStudent(
    eventId: string,
    studentId: string,
  ): Promise<EventParticipation | null> {
    const participation = await this.prisma.eventParticipation.findFirst({
      where: {
        eventId,
        studentId,
      },
    });
    if (!participation) {
      return null;
    }
    return EventParticipationMapper.toDomain(participation);
  }
  async findByEvent(
    eventId: string,
    options?: EventParticipationIncludes,
  ): Promise<EventParticipation[]> {
    const includeClauseBuilt =
      this.buildEventParticipationIncludeClause(options);
    const participations = await this.prisma.eventParticipation.findMany({
      where: {
        eventId,
      },
      include: includeClauseBuilt,
    });
    return participations.map((event) =>
      EventParticipationMapper.toDomain(event),
    );
  }

  async findAndCountByEventParticipation(
    eventId: string,
    params: QueryPaginatedEventParticipationParams,
    options?: EventParticipationIncludes,
  ): Promise<[ParticipationWithDetails[], number]> {
    const includeClauseBuilt =
      this.buildEventParticipationIncludeClause(options);
    const whereClause: Prisma.EventParticipationWhereInput = {};

    if (options?.includeStudent) {
      includeClauseBuilt.student = {
        include: {
          SpaceMember: {
            where: {
              space: {
                events: { some: { id: eventId } },
              },
            },
          },
        },
      };
    }

    const { page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    whereClause.eventId = eventId;

    const [participations, totalCount] = await this.prisma.$transaction([
      this.prisma.eventParticipation.findMany({
        where: whereClause,
        include: includeClauseBuilt,
        skip: skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.eventParticipation.count({
        where: whereClause,
      }),
    ]);

    const results: ParticipationWithDetails[] = participations.map((p) => {
      const participationEntity = EventParticipationMapper.toDomain(p);
      const studentEntity = UserMapper.toDomain(p.student);

      const studentWithRelations = p.student as typeof p.student & {
        SpaceMember?: { spaceRole: PrismaSpaceMemberRole }[];
      };

      const spaceRole =
        (studentWithRelations.SpaceMember?.[0]?.spaceRole as SpaceMemberRole) ??
        SpaceMemberRole.PARTICIPANT;

      return {
        participation: participationEntity,
        student: studentEntity,
        studentSpaceRole: spaceRole,
      };
    });

    return [results, totalCount];
  }

  async findByStudent(studentId: string): Promise<EventParticipation[]> {
    const participations = await this.prisma.eventParticipation.findMany({
      where: {
        studentId,
      },
    });
    return participations.map((event) =>
      EventParticipationMapper.toDomain(event),
    );
  }
  async delete(participationId: string): Promise<void> {
    await this.prisma.eventParticipation.delete({
      where: { id: participationId },
    });
  }

  private buildEventParticipationIncludeClause(
    options?: EventParticipationIncludes,
  ): Prisma.EventParticipationInclude {
    const includeClause: Prisma.EventParticipationInclude = {};
    if (options?.includeStudent) {
      includeClause.student = true;
    }
    if (options?.includeEvent) {
      includeClause.event = true;
    }
    return includeClause;
  }
}
