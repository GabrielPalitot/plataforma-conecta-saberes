import { Event } from 'src/modules/event/domain/event.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';

export enum ParticipationStatus {
  CONFIRMED = 'CONFIRMED',
  MAYBE = 'MAYBE',
  DECLINED = 'DECLINED',
}

interface EventParticipationProps {
  id?: string;
  eventId: Identifier;
  studentId: Identifier;
  participationStatus: ParticipationStatus;
  confirmationAt: Date;
  student?: User;
  event?: Event;
  createdAt?: Date;
  updatedAt?: Date;
}

export class EventParticipation {
  readonly id: string;
  readonly eventId: Identifier;
  readonly studentId: Identifier;
  readonly participationStatus: ParticipationStatus;
  readonly confirmationAt: Date;
  readonly student?: User;
  readonly event?: Event;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: EventParticipationProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    eventId: Identifier;
    studentId: Identifier;
    participationStatus: ParticipationStatus;
  }): EventParticipation {
    if (!params.eventId)
      throw new DomainError('Event ID is required for participation');
    if (!params.studentId)
      throw new DomainError('Student ID is required for participation');
    if (!params.participationStatus)
      throw new DomainError('Participation status is required');
    return new EventParticipation({
      eventId: params.eventId,
      studentId: params.studentId,
      participationStatus: params.participationStatus,
      confirmationAt: new Date(),
    });
  }

  public static fromPersistence(
    props: EventParticipationProps,
  ): EventParticipation {
    return new EventParticipation(props);
  }

  public changeStatus(newStatus: ParticipationStatus): EventParticipation {
    if (!newStatus)
      throw new DomainError('New participation status is required');
    return new EventParticipation({
      ...this,
      participationStatus: newStatus,
      confirmationAt: new Date(),
      updatedAt: new Date(),
    });
  }
}
