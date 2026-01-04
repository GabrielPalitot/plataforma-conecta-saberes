import { User } from '../../user/domain/user.entity';
import { QueryPaginatedEventParticipationParams } from '../event-participation.service';
import { EventParticipation } from './event-participation.entity';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';

export interface EventParticipationIncludes {
  includeStudent?: boolean;
  includeEvent?: boolean;
}

export interface ParticipationWithDetails {
  participation: EventParticipation;
  student: User;
  studentSpaceRole: SpaceMemberRole;
}

export abstract class IEventParticipationRepository {
  abstract create(
    participation: EventParticipation,
  ): Promise<EventParticipation>;
  abstract save(participation: EventParticipation): Promise<EventParticipation>;
  abstract findByEventAndStudent(
    eventId: string,
    studentId: string,
  ): Promise<EventParticipation | null>;
  abstract findByEvent(
    eventId: string,
    options?: EventParticipationIncludes,
  ): Promise<EventParticipation[]>;
  abstract findByStudent(studentId: string): Promise<EventParticipation[]>;
  abstract delete(participationId: string): Promise<void>;
  abstract findAndCountByEventParticipation(
    eventId: string,
    params: QueryPaginatedEventParticipationParams,
    options?: EventParticipationIncludes,
  ): Promise<[ParticipationWithDetails[], number]>;
}
