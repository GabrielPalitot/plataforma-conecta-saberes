import {
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import {
  EventIncludes,
  FindEventParams,
  IEventRepository,
} from './domain/event.repository.interface';
import { Event, EventType } from './domain/event.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { UserRole } from '../user/domain/user.entity';
import { SpaceMemberService } from '../spaceMember/spaceMember.service';
import { CollaborationSpaceService } from '../collaborationSpace/collaborationSpace.service';
import { NotificationService } from '../notification/notification.service';

export interface EventCreateParams {
  title: string;
  spaceId: string;
  eventDescription?: string;
  startTime: Date;
  endTime: Date;
  eventType: EventType;
  locationOrLink?: string;
  createdById: string;
  notifyMembers?: boolean;
}

export interface EventUpdateParams {
  id: string;
  title?: string;
  eventDescription?: string;
  eventType?: EventType;
  startTime?: Date;
  endTime?: Date;
  locationOrLink?: string;
}

@Injectable()
export class EventService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly eventRepository: IEventRepository,
    private readonly spaceMemberService: SpaceMemberService,
    private readonly notificationService: NotificationService,
    private readonly collaborationSpaceService: CollaborationSpaceService,
  ) {}

  async createEvent(
    event: EventCreateParams,
    currentUser: { id: string; userRole: UserRole },
  ) {
    this.logger.log(
      `CREATING EVENT TITLED "${event.title}" FOR SPACE ID ${event.spaceId}`,
      EventService.name,
    );
    await this.spaceMemberService.isAuthorityInSpace(
      event.spaceId,
      currentUser,
    );
    const newEvent = Event.create({
      ...event,
      createdById: Identifier.create(event.createdById),
      spaceId: Identifier.create(event.spaceId),
    });
    const newEventEntity = await this.eventRepository.create(newEvent);
    this.logger.log(`EVENT CREATED WITH ID ${newEvent.id}`, EventService.name);
    const space =
      await this.collaborationSpaceService.findCollaborationSpaceById(
        event.spaceId,
      );
    if (event.notifyMembers) {
      void this.notificationService.notifyNewEvent({
        spaceId: space.id,
        spaceName: space.spaceName,
        eventTitle: newEventEntity.title,
        initEventDate: newEventEntity.startTime,
        endEventDate: newEventEntity.endTime,
        eventLink: newEventEntity.locationOrLink,
      });
    }
    return newEventEntity;
  }

  async updateEvent(
    event: EventUpdateParams,
    currentUser: { id: string; userRole: UserRole },
  ) {
    const existingEvent = await this.findEventById(event.id, currentUser);
    await this.checkPermissionForEvent(event.id, currentUser);
    const updatedEvent = existingEvent.changeDetails(event);
    return await this.eventRepository.save(updatedEvent);
  }

  async findEventsPaginated(
    query: FindEventParams,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<{
    events: Event[];
    total: number;
    page: number;
    limit: number;
  }> {
    this.logger.log(
      'FINDING PAGINATED EVENTS WITH FILTERS: ' + JSON.stringify(query),
      EventService.name,
    );
    if (currentUser.userRole !== UserRole.ADMIN) {
      query.options = query.options || {};
      query.options.onlyEligible = true;
    }
    const { page = 1, limit = 10 } = query.paginated || {};
    const [events, total] =
      await this.eventRepository.findAndCountEvents(query);
    this.logger.log(
      `FOUND ${total} EVENTS - PAGE ${page} - LIMIT ${limit}`,
      EventService.name,
    );
    return { events, total, page, limit };
  }

  async findEventById(
    eventId: string,
    user: { id: string; userRole: UserRole },
    userId?: string,
    options?: EventIncludes,
  ): Promise<Event> {
    this.logger.log(`FINDING EVENT WITH ID: ${eventId}`, EventService.name);
    const event = await this.eventRepository.findById(eventId, options, userId);
    if (!event) {
      throw new NotFoundException(
        'Event with given ID ' + eventId + ' not found',
      );
    }
    const isEligible = await this.eventIsElegibleForUser(event, user);
    if (!isEligible) {
      throw new UnauthorizedException(
        'User is not authorized to perform this action',
      );
    }
    this.logger.log(`EVENT FOUND WITH ID: ${eventId}`, EventService.name);
    return event;
  }

  async deleteEvent(
    eventId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    this.logger.log(`DELETING EVENT WITH ID: ${eventId}`, EventService.name);
    await this.findEventById(eventId, currentUser);
    await this.checkPermissionForEvent(eventId, currentUser);
    await this.eventRepository.delete(eventId);
    this.logger.log(`EVENT DELETED WITH ID: ${eventId}`, EventService.name);
  }

  async getUpcomingEventsForUser(
    userId: string,
    fromDate: Date,
    toDate?: Date,
    limit?: number,
  ) {
    this.logger.log(
      `FINDING UPCOMING EVENTS FOR USER ${userId}`,
      EventService.name,
    );
    return this.eventRepository.findUpcomingEventsForUser(
      userId,
      fromDate,
      toDate,
      limit,
    );
  }

  async findEventsForUser(userId: string): Promise<Event[]> {
    this.logger.log(`FINDING EVENTS FOR USER ${userId}`, EventService.name);
    const result = await this.eventRepository.findEligibleEventsForUser(userId);
    this.logger.log(
      `FOUND ${result.length} EVENTS FOR USER ${userId}`,
      EventService.name,
    );
    return result;
  }

  async eventIsElegibleForUser(
    event: Event,
    user: { id: string; userRole: UserRole },
  ): Promise<boolean> {
    this.logger.log(
      `CHECKING IF EVENT ${event.id} IS ELIGIBLE FOR USER ${user.id}`,
      EventService.name,
    );
    const spaceMember = await this.spaceMemberService.findMemberInSpace(
      event.spaceId.value,
      user.id,
    );
    this.logger.log(
      `EVENT ${event.id} IS ${spaceMember ? '' : 'NOT '}ELIGIBLE FOR USER ${user.id}`,
      EventService.name,
    );
    if (spaceMember) {
      return true;
    }
    return false;
  }

  private async checkPermissionForEvent(
    eventId: string,
    user: { id: string; userRole: UserRole },
  ): Promise<void> {
    const eventDetails = await this.findEventById(eventId, user);

    const isAuthority = await this.spaceMemberService.isAuthorityInSpace(
      eventDetails.spaceId.value,
      user,
    );

    if (!isAuthority) {
      throw new UnauthorizedException(
        'User is not authorized to perform this action',
      );
    }
  }
}
