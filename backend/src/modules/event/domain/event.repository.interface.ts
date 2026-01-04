import { Event } from './event.entity';

export interface FindEventParams {
  options?: BuildEventOptions;
  includes?: EventIncludes;
  paginated?: PaginatedEventsOptions;
}

export interface BuildEventOptions {
  eventId?: string;
  title?: string;
  spaceId?: string;
  createdBy?: string;
  startTimeFrom?: Date;
  startTimeTo?: Date;
  endTimeFrom?: Date;
  endTimeTo?: Date;
  onlyUpcoming?: boolean;
  onlyEligible?: boolean;
  userId?: string;
  orderDirection?: 'asc' | 'desc';
}

export interface PaginatedEventsOptions {
  page?: number;
  limit?: number;
  search?: string;
}

export interface EventIncludes {
  includeCreator?: boolean;
  includeSpace?: boolean;
}

export abstract class IEventRepository {
  abstract create(event: Event): Promise<Event>;
  abstract save(event: Event): Promise<Event>;
  abstract findAndCountEvents(
    params: FindEventParams,
  ): Promise<[Event[], number]>;
  abstract findById(
    eventId: string,
    options?: EventIncludes,
    userId?: string,
  ): Promise<Event | null>;
  abstract delete(eventId: string): Promise<void>;
  abstract findUpcomingEventsForUser(
    userId: string,
    fromDate: Date,
    toDate?: Date,
    limit?: number,
  ): Promise<Event[]>;
  abstract findEligibleEventsForUser(userId: string): Promise<Event[]>;
}
