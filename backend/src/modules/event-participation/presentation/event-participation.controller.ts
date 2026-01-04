import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { EventParticipationService } from '../event-participation.service';
import {
  EventParticipationBaseResponseDto,
  EventParticipationCreateDto,
  PaginatedEventParticipationResponseDto,
  QueryPaginatedEventParticipationDto,
} from './event-participation.schema';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { EventParticipationMapper } from '../infraestructure/event-participation.mapper';
import { EventParticipationIncludes } from '../domain/event-participation.repository.interface';
import { UserRole } from 'src/modules/user/domain/user.entity';

@ApiTags('Event Participations')
@Controller('EventParticipations')
export class EventParticipationController {
  constructor(
    private readonly eventParticipationService: EventParticipationService,
  ) {}

  @Post(':eventId/participate')
  @ApiBody({
    type: EventParticipationCreateDto,
  })
  @ApiResponseSchema({
    model: EventParticipationBaseResponseDto,
    status: 201,
    description: 'Event Participation Created Successfully',
  })
  @Auth()
  async participateEvent(
    @Body() body: EventParticipationCreateDto,
    @Param('eventId') eventId: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<EventParticipationBaseResponseDto> {
    const participationEntity =
      await this.eventParticipationService.participateEvent(
        {
          eventId,
          studentId: currentUser.id,
          status: body.participationStatus,
        },
        currentUser,
      );

    return EventParticipationMapper.toResponseDto(participationEntity);
  }

  @Delete(':eventId/cancel')
  @ApiResponseSchema({
    status: 204,
    description: 'Event Participation Canceled Successfully',
  })
  @Auth()
  async cancelParticipation(
    @Param('eventId') eventId: string,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    await this.eventParticipationService.cancelParticipation(
      eventId,
      currentUser,
    );
  }

  @Get('participations/me')
  @ApiResponseSchema({
    model: EventParticipationBaseResponseDto,
    status: 200,
    isArray: true,
    description: 'Event Participation Fetched Successfully',
  })
  @Auth()
  async getParticipation(
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<EventParticipationBaseResponseDto[]> {
    const participation =
      await this.eventParticipationService.getMyParticipations(currentUser.id);

    return participation.map((event) =>
      EventParticipationMapper.toResponseDto(event),
    );
  }

  @Get('events/:eventId/participants')
  @ApiResponseSchema({
    model: PaginatedEventParticipationResponseDto,
    status: 200,
    description: 'Event Participants Fetched Successfully',
  })
  @Auth()
  async getEventParticipants(
    @Param('eventId') eventId: string,
    @Query() query: QueryPaginatedEventParticipationDto,
    @CurrentUser() currentUser: { id: string; userRole: UserRole },
  ): Promise<PaginatedEventParticipationResponseDto> {
    const options: EventParticipationIncludes = {
      includeStudent: true,
    };
    const paginatedResult =
      await this.eventParticipationService.getParticipationsForEventPaginated(
        query,
        eventId,
        currentUser,
        options,
      );

    const responseItems = paginatedResult.eventParticipations.map((item) =>
      EventParticipationMapper.toResponseDtoWithDetails(item),
    );

    return new PaginatedEventParticipationResponseDto(
      responseItems,
      paginatedResult.total,
      paginatedResult.limit,
      paginatedResult.page,
    );
  }
}
