import {
  EventParticipation as PrismaEventParticipation,
  User as PrismaUser,
  Event as PrismaEvent,
} from '@prisma/client';
import {
  EventParticipation,
  ParticipationStatus,
} from '../domain/event-participation.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import {
  EventParticipationResponseDto,
  PaginatedEventParticipationResponseDto,
} from '../presentation/event-participation.schema';
import {
  EventParticipationIncludes,
  ParticipationWithDetails,
} from '../domain/event-participation.repository.interface';
import { EventMapper } from 'src/modules/event/infraestructure/event.mapper';
import { UserWithSpaceRoleDto } from 'src/modules/user/presentation/user.schema';
export type PrismaEventParticipationWithRelations = PrismaEventParticipation & {
  student?: PrismaUser;
  event?: PrismaEvent;
};
export class EventParticipationMapper {
  public static toDomain(
    prismaEventParticipation: PrismaEventParticipationWithRelations,
  ) {
    const student = prismaEventParticipation.student
      ? UserMapper.toDomain(prismaEventParticipation.student)
      : undefined;

    const event = prismaEventParticipation.event
      ? EventMapper.toDomain(prismaEventParticipation.event)
      : undefined;

    return EventParticipation.fromPersistence({
      id: prismaEventParticipation.id,
      eventId: Identifier.create(prismaEventParticipation.eventId),
      studentId: Identifier.create(prismaEventParticipation.studentId),
      participationStatus:
        prismaEventParticipation.participationStatus as ParticipationStatus,
      student: student,
      event: event,
      confirmationAt: prismaEventParticipation.confirmationAt ?? undefined,
      createdAt: prismaEventParticipation.createdAt,
      updatedAt: prismaEventParticipation.updatedAt,
    });
  }

  public static toPersistence(
    participation: EventParticipation,
  ): Omit<PrismaEventParticipation, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      eventId: participation.eventId.value,
      studentId: participation.studentId.value,
      participationStatus: participation.participationStatus,
      confirmationAt: participation.confirmationAt ?? null,
    };
  }

  public static toPaginatedResponseDto(
    entities: EventParticipation[],
    total: number,
    page: number,
    limit: number,
    includes?: EventParticipationIncludes,
  ): PaginatedEventParticipationResponseDto {
    const dto = new PaginatedEventParticipationResponseDto(
      entities.map((entity) =>
        EventParticipationMapper.toResponseDto(entity, includes),
      ),
      total,
      page,
      limit,
    );
    return dto;
  }

  public static toResponseDtoWithDetails(
    data: ParticipationWithDetails,
  ): EventParticipationResponseDto {
    const dto = new EventParticipationResponseDto();

    dto.id = data.participation.id;
    dto.eventId = data.participation.eventId.value;
    dto.studentId = data.participation.studentId.value;
    dto.participationStatus = data.participation.participationStatus;
    dto.confirmationAt = data.participation.confirmationAt;
    dto.createdAt = data.participation.createdAt;
    dto.updatedAt = data.participation.updatedAt;

    if (data.student) {
      const baseUserDto = UserMapper.toBaseResponseDto(data.student);

      const studentWithRole = baseUserDto as UserWithSpaceRoleDto;

      studentWithRole.spaceRole = data.studentSpaceRole;

      dto.student = studentWithRole;
    }

    return dto;
  }

  public static toResponseDto(
    participation: EventParticipation,
    includes?: EventParticipationIncludes,
  ): EventParticipationResponseDto {
    const dto = new EventParticipationResponseDto();
    dto.id = participation.id;
    dto.eventId = participation.eventId.value;
    dto.studentId = participation.studentId.value;
    dto.participationStatus = participation.participationStatus;
    dto.confirmationAt = participation.confirmationAt;
    dto.createdAt = participation.createdAt;
    dto.updatedAt = participation.updatedAt;
    if (includes?.includeStudent && participation.student) {
      dto.student = UserMapper.toBaseResponseDto(participation.student);
    }
    if (includes?.includeEvent && participation.event) {
      dto.event = EventMapper.toResponseDto(participation.event);
    }
    return dto;
  }
}
