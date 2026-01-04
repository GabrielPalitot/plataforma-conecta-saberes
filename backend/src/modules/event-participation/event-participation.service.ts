import {
  Inject,
  Injectable,
  NotFoundException,
  forwardRef,
} from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import {
  EventParticipationIncludes,
  IEventParticipationRepository,
  ParticipationWithDetails,
} from './domain/event-participation.repository.interface';
import { UsersService } from '../user/user.service';
import { EventService } from '../event/event.service';
import {
  EventParticipation,
  ParticipationStatus,
} from './domain/event-participation.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { SpaceMemberService } from '../spaceMember/spaceMember.service';
import { UserRole } from '../user/domain/user.entity';
import { Event } from '../event/domain/event.entity';

export interface ParticipateEventParams {
  eventId: string;
  studentId: string;
  status: ParticipationStatus;
}

export interface QueryPaginatedEventParticipationParams {
  page?: number;
  limit?: number;
}

@Injectable()
export class EventParticipationService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly participationRepository: IEventParticipationRepository,
    private readonly usersService: UsersService,
    private readonly spaceMemberService: SpaceMemberService,
    @Inject(forwardRef(() => EventService))
    private readonly eventService: EventService,
  ) {}

  async participateEvent(
    params: ParticipateEventParams,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<EventParticipation> {
    this.logger.log(
      `Student ${params.studentId} participating to event ${params.eventId} with status ${params.status}`,
      EventParticipationService.name,
    );

    await this.usersService.findById(params.studentId);

    await this.eventService.findEventById(params.eventId, currentUser);

    const existingParticipation =
      await this.participationRepository.findByEventAndStudent(
        params.eventId,
        params.studentId,
      );

    if (existingParticipation) {
      this.logger.log(
        `Updating existing participation ${existingParticipation.id}`,
        EventParticipationService.name,
      );
      const updatedParticipation = existingParticipation.changeStatus(
        params.status,
      );
      return this.participationRepository.save(updatedParticipation);
    } else {
      this.logger.log(
        `Creating new participation`,
        EventParticipationService.name,
      );
      const newParticipation = EventParticipation.create({
        eventId: Identifier.create(params.eventId),
        studentId: Identifier.create(params.studentId),
        participationStatus: params.status,
      });
      return this.participationRepository.create(newParticipation);
    }
  }

  async cancelParticipation(
    eventId: string,
    user: { id: string; userRole: UserRole },
  ): Promise<void> {
    this.logger.log(
      `Student ${user.id} canceling participation to event ${eventId}`,
      EventParticipationService.name,
    );

    await this.eventService.findEventById(eventId, user);

    const participation =
      await this.participationRepository.findByEventAndStudent(
        eventId,
        user.id,
      );

    if (!participation) {
      throw new NotFoundException('Participation not found.');
    }
    await this.participationRepository.delete(participation.id);
  }

  async getParticipationsForEvent(
    eventId: string,
    user: { id: string; userRole: UserRole },
    options?: EventParticipationIncludes,
  ): Promise<EventParticipation[]> {
    this.logger.log(
      `Fetching participants for event ${eventId}`,
      EventParticipationService.name,
    );
    await this.eventService.findEventById(eventId, user);
    return this.participationRepository.findByEvent(eventId, options);
  }

  async getParticipationsForEventPaginated(
    query: QueryPaginatedEventParticipationParams,
    eventId: string,
    user: { id: string; userRole: UserRole },
    options?: EventParticipationIncludes,
  ): Promise<{
    eventParticipations: ParticipationWithDetails[];
    total: number;
    page: number;
    limit: number;
  }> {
    this.logger.log(
      `Fetching participants paginated for event ${eventId}`,
      EventParticipationService.name,
    );
    await this.eventService.findEventById(eventId, user);
    const { page = 1, limit = 10 } = query;
    const [eventParticipations, total] =
      await this.participationRepository.findAndCountByEventParticipation(
        eventId,
        query,
        options,
      );
    this.logger.log(
      `Found ${total} participations for event ${eventId} - Page ${page} - Limit ${limit}`,
      EventParticipationService.name,
    );
    return { eventParticipations, total, page, limit };
  }

  async getMyParticipations(studentId: string): Promise<EventParticipation[]> {
    this.logger.log(
      `Fetching participations for student ${studentId}`,
      EventParticipationService.name,
    );
    return this.participationRepository.findByStudent(studentId);
  }
}
