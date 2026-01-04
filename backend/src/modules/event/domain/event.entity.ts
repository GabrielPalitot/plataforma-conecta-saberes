import { CollaborationSpace } from 'src/modules/collaborationSpace/domain/collaborationSpace.entity';
import { ParticipationStatus } from 'src/modules/event-participation/domain/event-participation.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';

type ParticipantCounts = {
  confirmed: number;
  maybe: number;
  declined: number;
};

export enum EventType {
  ONLINE = 'ONLINE',
  IN_PERSON = 'IN_PERSON',
}

interface EventProps {
  id?: string;
  title: string;
  spaceId: Identifier;
  eventDescription?: string;
  startTime: Date;
  endTime: Date;
  eventType: EventType;
  locationOrLink?: string;
  createdById: Identifier;
  collaborationSpace?: CollaborationSpace;
  creator?: User;
  myParticipationStatus?: ParticipationStatus;
  participantCounts?: ParticipantCounts;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Event {
  readonly id: string;
  readonly title: string;
  readonly spaceId: Identifier;
  readonly eventDescription?: string;
  readonly startTime: Date;
  readonly endTime: Date;
  readonly eventType: EventType;
  readonly locationOrLink?: string;
  readonly createdById: Identifier;
  readonly collaborationSpace?: CollaborationSpace;
  readonly creator?: User;
  readonly myParticipationStatus?: ParticipationStatus;
  readonly participantCounts?: ParticipantCounts;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: EventProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    title: string;
    spaceId: Identifier;
    startTime: Date;
    endTime: Date;
    createdById: Identifier;
    eventDescription?: string;
    locationOrLink?: string;
    eventType: EventType;
  }): Event {
    if (!params.title) throw new DomainError('Event title is required');
    if (!params.spaceId)
      throw new DomainError('Collaboration Space is required');
    if (!params.startTime)
      throw new DomainError('Event start time is required');
    if (!params.endTime) throw new DomainError('Event end time is required');
    if (!params.createdById)
      throw new DomainError('Event creator ID is required');
    if (params.endTime <= params.startTime)
      throw new DomainError('Event end time must be after start time');
    if (params.startTime < new Date())
      throw new DomainError('Event start time must be in the future');
    if (
      params.eventType === EventType.ONLINE &&
      params.locationOrLink &&
      !params.locationOrLink.startsWith('http')
    ) {
      throw new DomainError(
        'Online events must have a valid URL as location or link',
      );
    }
    return new Event({
      title: params.title,
      spaceId: params.spaceId,
      startTime: params.startTime,
      endTime: params.endTime,
      createdById: params.createdById,
      eventDescription: params.eventDescription,
      eventType: params.eventType,
      locationOrLink: params.locationOrLink,
    });
  }

  public changeDetails(params: {
    title?: string;
    eventDescription?: string;
    eventType?: EventType;
    startTime?: Date;
    endTime?: Date;
    locationOrLink?: string;
  }): Event {
    const updatedTitle = params.title ?? this.title;
    const updatedEventDescription =
      params.eventDescription ?? this.eventDescription;
    const updatedStartTime = params.startTime ?? this.startTime;
    const updatedEndTime = params.endTime ?? this.endTime;
    const updatedLocationOrLink = params.locationOrLink ?? this.locationOrLink;
    const updatedEventType = params.eventType ?? this.eventType;

    if (!updatedTitle) throw new DomainError('Event title is required');
    if (updatedEndTime <= updatedStartTime)
      throw new DomainError('Event end time must be after start time');

    if (params.startTime) {
      if (updatedStartTime < new Date()) {
        throw new DomainError('Event start time must be in the future');
      }
    }
    if (
      params.eventType === EventType.ONLINE &&
      params.locationOrLink &&
      !params.locationOrLink.startsWith('http')
    ) {
      throw new DomainError(
        'Online events must have a valid URL as location or link',
      );
    }

    return new Event({
      ...this,
      title: updatedTitle,
      startTime: updatedStartTime,
      endTime: updatedEndTime,
      eventDescription: updatedEventDescription,
      locationOrLink: updatedLocationOrLink,
      eventType: updatedEventType,
      updatedAt: new Date(),
    });
  }

  public static fromPersistence(props: EventProps): Event {
    return new Event({
      ...props,
    });
  }
}
