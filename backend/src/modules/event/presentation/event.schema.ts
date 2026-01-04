import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDefined,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { ParticipationStatus } from 'src/modules/event-participation/domain/event-participation.entity';
import { EventType } from '../domain/event.entity';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { CollaborationSpaceResponseDto } from 'src/modules/collaborationSpace/presentation/collaborationSpace.schema';

@Exclude()
class ParticipantCountsDto {
  @ApiProperty({
    example: 20,
  })
  @Expose()
  @IsNumber()
  @IsDefined()
  confirmed: number;

  @ApiProperty({
    example: 5,
  })
  @Expose()
  @IsNumber()
  @IsDefined()
  maybe: number;

  @ApiProperty({
    example: 2,
  })
  @Expose()
  @IsNumber()
  @IsDefined()
  declined: number;
}

@Exclude()
export class EventBaseDto {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Project Meeting',
  })
  @Expose()
  @IsString()
  @IsDefined()
  title: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  spaceId: string;

  @ApiProperty({
    example: 'Discuss project milestones and tasks',
    required: false,
  })
  @Expose()
  @IsString()
  eventDescription?: string;

  @ApiProperty({
    example: '2024-07-01T10:00:00Z',
  })
  @Expose()
  @Type(() => Date)
  @IsDefined()
  startTime: Date;

  @ApiProperty({
    example: '2024-07-01T11:00:00Z',
  })
  @Expose()
  @Type(() => Date)
  @IsDefined()
  endTime: Date;

  @ApiProperty({
    example: 'ONLINE',
    enum: EventType,
    required: true,
  })
  @Expose()
  @IsEnum(EventType)
  @IsDefined()
  eventType: EventType;

  @ApiProperty({
    example: 'https://meet.example.com/meeting-link',
    required: false,
  })
  @Expose()
  @IsString()
  locationOrLink?: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  createdById: string;

  @ApiProperty({ type: () => ParticipantCountsDto, required: false })
  @Expose()
  @Type(() => ParticipantCountsDto)
  @ValidateNested()
  @IsOptional()
  participantCounts?: ParticipantCountsDto;

  @ApiProperty({
    example: '2024-06-15T09:00:00Z',
  })
  @Expose()
  @IsDefined()
  createdAt: Date;

  @ApiProperty({
    example: '2024-06-20T09:00:00Z',
  })
  @Expose()
  @IsDefined()
  updatedAt: Date;
}

export class EventCreateDto extends OmitType(EventBaseDto, [
  'id',
  'createdAt',
  'updatedAt',
  'createdById',
] as const) {
  @ApiProperty({
    description: 'notify members?',
    required: false,
    example: true
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  notifyMembers?: boolean;


}

export class EventUpdateDto extends PartialType(
  OmitType(EventBaseDto, [
    'id',
    'spaceId',
    'createdAt',
    'updatedAt',
    'createdById',
  ]),
) { }

export class EventBaseResponseDto extends EventBaseDto { }

export class EventResponseWithoutParticipantCountsDto extends OmitType(
  EventBaseDto,
  ['participantCounts'],
) { }

export class EventResponseDto extends EventBaseResponseDto {
  @ApiProperty({
    example: 'Participation status of the user logged in',
    enum: ParticipationStatus,
    required: false,
  })
  @Expose()
  @IsOptional()
  @IsEnum(ParticipationStatus)
  myParticipationStatus?: ParticipationStatus;

  @ApiProperty({
    example: 'creator data of the event',
    required: false,
    type: () => UserResponseDto,
  })
  @Expose()
  @Type(() => UserResponseDto)
  @IsOptional()
  creator?: UserResponseDto;

  @ApiProperty({
    example: 'collaboration space data of the event',
    required: false,
    type: () => CollaborationSpaceResponseDto,
  })
  @Expose()
  @Type(() => CollaborationSpaceResponseDto)
  @ValidateNested()
  @IsOptional()
  collaborationSpace?: CollaborationSpaceResponseDto;
}

export class FindEventQueryDtoBase {
  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsUUID()
  @IsOptional()
  eventId?: string;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsUUID()
  @IsOptional()
  spaceId?: string;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsUUID()
  @IsOptional()
  createdBy?: string;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsOptional()
  startTimeFrom?: Date;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsOptional()
  startTimeTo?: Date;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsOptional()
  endTimeFrom?: Date;

  @ApiProperty({
    required: false,
  })
  @Expose()
  @IsOptional()
  endTimeTo?: Date;

  @ApiProperty({
    example: true,
    required: false,
  })
  @Expose()
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  onlyUpcoming?: boolean;

  @ApiProperty({
    description: 'Order direction for sorting events',
    required: false,
    enum: ['asc', 'desc'],
  })
  @IsOptional()
  @IsString()
  orderDirection?: 'asc' | 'desc';

  @ApiProperty({
    description: 'Include CollaborationSpace info for Event',
    required: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeSpace?: boolean;

  @ApiProperty({
    description: 'Search term for discipline name',
    required: false,
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({
    description: 'Number of the page to retrieve',
    required: false,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiProperty({
    description: 'Number of items per page',
    required: false,
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 10;
}

export class FindEventQueryToCollaborationSpaceDto extends OmitType(
  FindEventQueryDtoBase,
  ['spaceId'],
) { }

export class EventDeletionDto { }

export class PaginatedEventsResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => EventResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => EventResponseDto)
  data: EventResponseDto[];

  @ApiProperty({
    example: 1,
  })
  @Expose()
  @IsDefined()
  total: number;

  @ApiProperty({ example: 10 })
  @Expose()
  @IsDefined()
  limit: number;

  @ApiProperty({ example: 1 })
  @Expose()
  @IsDefined()
  page: number;

  @ApiProperty({ example: 10 })
  @Expose()
  @IsDefined()
  totalPages: number;

  constructor(
    data: EventResponseDto[],
    total: number,
    limit: number,
    page: number,
  ) {
    this.data = data;
    this.total = total;
    this.limit = limit;
    this.page = page;
    this.totalPages = Math.ceil(total / limit);
  }
}
