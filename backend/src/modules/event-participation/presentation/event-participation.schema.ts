import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import {
  IsDefined,
  IsEnum,
  IsNumber,
  IsOptional,
  IsUUID,
  Min,
} from 'class-validator';
import { ParticipationStatus } from '../domain/event-participation.entity';
import { UserWithSpaceRoleDto } from 'src/modules/user/presentation/user.schema';
import { EventBaseResponseDto } from 'src/modules/event/presentation/event.schema';

@Exclude()
export class EventParticipationBaseDto {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  eventId: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  studentId: string;

  @ApiProperty({
    example: 'CONFIRMED',
    enum: ParticipationStatus,
  })
  @Expose()
  @IsEnum(ParticipationStatus)
  @IsDefined()
  participationStatus: ParticipationStatus;

  @ApiProperty({
    example: '2024-07-01T10:00:00Z',
  })
  @Expose()
  @IsDefined()
  confirmationAt: Date;

  @ApiProperty({
    example: '2023-10-01T12:00:00Z',
  })
  @Expose()
  @IsDefined()
  createdAt: Date;

  @ApiProperty({
    example: '2023-10-02T12:00:00Z',
  })
  @Expose()
  @IsDefined()
  updatedAt: Date;
}

export class EventParticipationCreateDto extends OmitType(
  EventParticipationBaseDto,
  [
    'id',
    'createdAt',
    'updatedAt',
    'confirmationAt',
    'eventId',
    'studentId',
  ] as const,
) {}

export class EventParticipationUpdateDto extends PartialType(
  OmitType(EventParticipationBaseDto, [
    'id',
    'eventId',
    'studentId',
    'createdAt',
    'updatedAt',
  ]),
) {}

export class EventParticipationBaseResponseDto extends EventParticipationBaseDto {}

export class EventParticipationResponseDto extends EventParticipationBaseResponseDto {
  @ApiProperty({
    type: () => UserWithSpaceRoleDto,
    description: 'Student of the event participation',
    required: false,
  })
  @Expose()
  @Type(() => UserWithSpaceRoleDto)
  @IsOptional()
  student?: UserWithSpaceRoleDto;

  @ApiProperty({
    type: () => [EventBaseResponseDto],
    description: 'Event of the event participation',
    required: false,
  })
  @Expose()
  @Type(() => EventBaseResponseDto)
  @IsOptional()
  event?: EventBaseResponseDto;
}

export class PaginatedEventParticipationResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => EventParticipationResponseDto,
  })
  @Expose()
  @Type(() => EventParticipationResponseDto)
  data: EventParticipationResponseDto[];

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
    data: EventParticipationResponseDto[],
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

@Exclude()
export class QueryPaginatedEventParticipationDto {
  @ApiProperty({
    example: 1,
    description: 'Page number',
    required: false,
  })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiProperty({
    example: 10,
    description: 'Number of items per page',
    required: false,
  })
  @Expose()
  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  limit?: number;
}
