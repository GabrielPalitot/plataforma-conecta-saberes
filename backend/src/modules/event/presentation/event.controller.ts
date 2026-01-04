import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { EventService } from '../event.service';
import {
  EventBaseResponseDto,
  EventCreateDto,
  EventResponseDto,
  EventResponseWithoutParticipantCountsDto,
  EventUpdateDto,
  FindEventQueryDtoBase,
  PaginatedEventsResponseDto,
} from './event.schema';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { EventMapper } from '../infraestructure/event.mapper';
import {
  BuildEventOptions,
  EventIncludes,
  PaginatedEventsOptions,
} from '../domain/event.repository.interface';
import { UserRole } from 'src/modules/user/domain/user.entity';

@ApiTags('Events')
@Controller('Events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Post()
  @ApiBody({
    type: EventCreateDto,
  })
  @ApiResponseSchema({
    model: EventBaseResponseDto,
    status: 201,
    description: 'Event Created Successfully',
  })
  @Auth()
  async createEvent(
    @Body() body: EventCreateDto,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ): Promise<EventBaseResponseDto> {
    const eventEntity = await this.eventService.createEvent(
      {
        ...body,
        createdById: user.id,
      },
      user,
    );
    return EventMapper.toResponseDto(eventEntity);
  }

  @Put(':id')
  @ApiBody({
    type: EventUpdateDto,
  })
  @ApiResponseSchema({
    model: EventBaseResponseDto,
    status: 200,
    description: 'Event Updated Successfully',
  })
  @Auth()
  async updateEvent(
    @Body() body: EventUpdateDto,
    @Param('id') id: string,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ): Promise<EventBaseResponseDto> {
    const eventEntity = await this.eventService.updateEvent(
      {
        id,
        ...body,
      },
      user,
    );
    return EventMapper.toResponseDto(eventEntity);
  }

  @Get(':id')
  @ApiResponseSchema({
    model: EventResponseDto,
    status: 200,
    description: 'Event Retrieved Successfully',
  })
  @Auth()
  async getEventById(
    @Param('id') id: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<EventResponseDto> {
    const includes = {
      includeCreator: true,
    };
    const eventEntity = await this.eventService.findEventById(
      id,
      currentUser,
      currentUser.id,
      includes,
    );
    return EventMapper.toResponseDto(eventEntity, includes);
  }

  @Get('my-events/me')
  @ApiResponseSchema({
    model: EventResponseWithoutParticipantCountsDto,
    status: 200,
    isArray: true,
    description: 'All Events Retrieved Successfully',
  })
  @Auth()
  async getMyEvents(
    @CurrentUser() currentUser: { id: string },
  ): Promise<EventResponseWithoutParticipantCountsDto[]> {
    const eventEntities = await this.eventService.findEventsForUser(
      currentUser.id,
    );
    return eventEntities.map((event) => EventMapper.toResponseDto(event));
  }

  @Get()
  @ApiResponseSchema({
    model: PaginatedEventsResponseDto,
    status: 200,
    description: 'Events Retrieved Successfully',
  })
  @Auth()
  async getAllEvents(
    @Query() query: FindEventQueryDtoBase,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<PaginatedEventsResponseDto> {
    const buildOptions: BuildEventOptions = {
      ...query,
      userId: currentUser.id,
    };
    const includes: EventIncludes = {
      includeSpace: query.includeSpace,
    };
    const paginated: PaginatedEventsOptions = {
      page: query.page,
      limit: query.limit,
      search: query.search,
    };
    const paginatedResult = await this.eventService.findEventsPaginated(
      {
        options: buildOptions,
        includes: includes,
        paginated: paginated,
      },
      currentUser,
    );
    return EventMapper.toPaginatedResponseDto(
      paginatedResult.events,
      paginatedResult.total,
      paginatedResult.page,
      paginatedResult.limit,
      includes,
    );
  }

  @Delete(':id')
  @ApiResponseSchema({
    status: 204,
    description: 'Event Deleted Successfully',
  })
  @Auth()
  async deleteEvent(
    @Param('id') id: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    await this.eventService.deleteEvent(id, currentUser);
  }
}
