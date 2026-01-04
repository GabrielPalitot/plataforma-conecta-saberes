import {
  Event as PrismaEvent,
  CollaborationSpaces as PrismaCollaborationSpace,
  EventParticipation as PrismaEventParticipation,
  User as PrismaUser,
} from '@prisma/client';
import { Event, EventType } from '../domain/event.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { CollaborationSpaceMapper } from 'src/modules/collaborationSpace/infraestructure/collaborationSpace.mapper';
import { MappingOptionsSpacesAndEvents } from 'src/shared/mappers/mapper.options';
import {
  EventResponseDto,
  PaginatedEventsResponseDto,
} from '../presentation/event.schema';
import { ParticipationStatus } from 'src/modules/event-participation/domain/event-participation.entity';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import { EventIncludes } from '../domain/event.repository.interface';
export type PrismaEventWithRelations = PrismaEvent & {
  space?: PrismaCollaborationSpace;
  creator?: PrismaUser;
  EventParticipation?: PrismaEventParticipation[];
  _counts?: {
    confirmed: number;
    maybe: number;
    declined: number;
  };
};
export class EventMapper {
  public static toDomain(
    prismaEvent: PrismaEventWithRelations,
    options?: MappingOptionsSpacesAndEvents,
  ): Event {
    const collaborationSpace =
      !options?.skipCollaborationSpace && prismaEvent.space
        ? CollaborationSpaceMapper.toDomain(prismaEvent.space, {
            skipEvents: true,
          })
        : undefined;

    const creator = prismaEvent.creator
      ? UserMapper.toDomain(prismaEvent.creator)
      : undefined;

    const participation = prismaEvent.EventParticipation?.[0];
    const myParticipationStatus =
      participation?.participationStatus as ParticipationStatus;

    return Event.fromPersistence({
      id: prismaEvent.id,
      title: prismaEvent.title,
      spaceId: Identifier.create(prismaEvent.spaceId),
      eventDescription: prismaEvent.eventDescription ?? undefined,
      startTime: prismaEvent.startTime,
      endTime: prismaEvent.endTime,
      eventType: prismaEvent.eventType as EventType,
      locationOrLink: prismaEvent.locationOrLink ?? undefined,
      createdById: Identifier.create(prismaEvent.createdById),
      myParticipationStatus: myParticipationStatus,
      participantCounts: prismaEvent._counts,
      collaborationSpace: collaborationSpace,
      creator: creator,
      createdAt: prismaEvent.createdAt,
      updatedAt: prismaEvent.updatedAt,
    });
  }

  public static toPersistence(
    event: Event,
  ): Omit<PrismaEvent, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      title: event.title,
      spaceId: event.spaceId.value,
      eventDescription: event.eventDescription ?? null,
      startTime: event.startTime,
      endTime: event.endTime,
      eventType: event.eventType,
      locationOrLink: event.locationOrLink ?? null,
      createdById: event.createdById.value,
    };
  }

  public static toPaginatedResponseDto(
    entities: Event[],
    total: number,
    page: number,
    limit: number,
    includes?: EventIncludes,
  ): PaginatedEventsResponseDto {
    const dto = new PaginatedEventsResponseDto(
      entities.map((entity) => this.toResponseDto(entity, includes)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toResponseDto(
    event: Event,
    options?: EventIncludes,
  ): EventResponseDto {
    return {
      id: event.id,
      title: event.title,
      spaceId: event.spaceId.value,
      eventDescription: event.eventDescription,
      startTime: event.startTime,
      endTime: event.endTime,
      locationOrLink: event.locationOrLink,
      eventType: event.eventType,
      createdById: event.createdById.value,
      myParticipationStatus: event.myParticipationStatus,
      creator:
        options?.includeCreator && event.creator
          ? UserMapper.toResponseDto(event.creator)
          : undefined,
      collaborationSpace:
        options?.includeSpace && event.collaborationSpace
          ? CollaborationSpaceMapper.toResponseDto(event.collaborationSpace)
          : undefined,
      participantCounts: event.participantCounts,
      createdAt: event.createdAt,
      updatedAt: event.updatedAt,
    };
  }
}
