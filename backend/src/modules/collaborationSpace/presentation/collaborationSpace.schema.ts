import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsDefined,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { DisciplineResponseDtoWithoutProfessor } from 'src/modules/discipline/presentation/discipline.schema';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { SpaceMemberResponseDto } from '../../spaceMember/presentation/spaceMember.schema';
import { WallPostResponseDto } from './wallPost.schema';
import { EventBaseResponseDto } from 'src/modules/event/presentation/event.schema';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
export enum CollaborationSpaceRoleEnum {
  OWNER = SpaceMemberRole.OWNER,
  PARTICIPANT = SpaceMemberRole.PARTICIPANT,
  MODERATOR = SpaceMemberRole.MODERATOR,
}

@Exclude()
export class CollaborationSpaceBase {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Study Group for Math 101',
  })
  @Expose()
  @IsString()
  @IsDefined()
  spaceName: string;

  @ApiProperty({
    example: 'Description of the collaboration space',
    required: false,
  })
  @Expose()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  disciplineId: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  creatorId: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  @IsDefined()
  isActive: boolean;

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

export class CollaborationSpaceCreateDto extends OmitType(
  CollaborationSpaceBase,
  ['id', 'createdAt', 'updatedAt', 'isActive'] as const,
) {}

export class CollaborationSpaceUpdateDto extends PartialType(
  OmitType(CollaborationSpaceBase, [
    'id',
    'creatorId',
    'createdAt',
    'updatedAt',
    'isActive',
  ]),
) {}

export class CollaborationSpaceBaseResponseDto extends CollaborationSpaceBase {}

export class DeletionResponseDto {}

export class CollaborationSpaceResponseDto extends CollaborationSpaceBase {
  @ApiProperty({
    type: () => DisciplineResponseDtoWithoutProfessor,
    required: false,
  })
  @Expose()
  @Type(() => DisciplineResponseDtoWithoutProfessor)
  @ValidateNested({ each: true })
  @IsOptional()
  discipline?: DisciplineResponseDtoWithoutProfessor;

  @ApiProperty({
    type: () => UserResponseDto,
    required: false,
  })
  @Type(() => UserResponseDto)
  @Expose()
  @IsOptional()
  creator?: UserResponseDto;

  @ApiProperty({
    description: 'Members of the collaboration space',
    type: () => [SpaceMemberResponseDto],
    required: false,
  })
  @Type(() => SpaceMemberResponseDto)
  @Expose()
  @IsOptional()
  members?: SpaceMemberResponseDto[];

  @ApiProperty({
    example: 5,
    description: 'Number of members in the collaboration space',
    required: false,
  })
  @Expose()
  @IsOptional()
  membersCount?: number;

  @ApiProperty({
    description: 'Wall posts in the collaboration space',
    type: () => [WallPostResponseDto],
    required: false,
  })
  @Type(() => WallPostResponseDto)
  @Expose()
  @IsOptional()
  wallPosts?: WallPostResponseDto[];

  @ApiProperty({
    description: 'Events in the collaboration space',
    type: () => [EventBaseResponseDto],
    required: false,
  })
  @Type(() => EventBaseResponseDto)
  @Expose()
  @IsOptional()
  nextEvent?: EventBaseResponseDto[];

  @ApiProperty({
    description: 'Role of User in the collaboration space',
    required: false,
    enum: CollaborationSpaceRoleEnum,
  })
  @Expose()
  @IsEnum(CollaborationSpaceRoleEnum)
  @IsOptional()
  currentUserRole?: CollaborationSpaceRoleEnum;
}

@Exclude()
export class PaginatedCollaborationSpaceResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => CollaborationSpaceResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => CollaborationSpaceResponseDto)
  data: CollaborationSpaceResponseDto[];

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
    data: CollaborationSpaceResponseDto[],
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

export class FindCollaborationSpaceQueryDto {
  @ApiProperty({
    example: 'Math',
    required: false,
  })
  @Expose()
  @IsString()
  @IsOptional()
  spaceName?: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    required: false,
  })
  @Expose()
  @IsUUID()
  @IsOptional()
  creatorId?: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    required: false,
  })
  @Expose()
  @IsUUID()
  @IsOptional()
  disciplineId?: string;

  @ApiProperty({
    description: 'Filter by Course ID',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  courseId?: string;

  @ApiProperty({
    description: 'Filter by user membership in the space',
    required: false,
    example: true,
  })
  @Expose()
  @IsString()
  @IsOptional()
  memberId?: string;

  @ApiProperty({
    example: true,
    required: false,
  })
  @Expose()
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;

  @ApiProperty({
    description: 'Include discipline details in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeDiscipline?: boolean;

  @ApiProperty({
    description: 'Include creator details in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeCreator?: boolean;

  @ApiProperty({
    description: 'Include members in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeMembers?: boolean;

  @ApiProperty({
    description: 'Include wall posts in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeWallPosts?: boolean;

  @ApiProperty({
    description: 'Include events in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeNextEvent?: boolean;

  @ApiProperty({
    description: 'Search term for space name or description',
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

@Exclude()
export class SpaceStatsDto {
  @ApiProperty({
    example: 42,
    description: 'Total number of weekly posts in the collaboration space',
  })
  @Expose()
  @IsDefined()
  @IsNumber()
  weeklyPostsCount: number;

  @ApiProperty({
    example: 42,
    description: 'Total number of past events in the collaboration space',
  })
  @Expose()
  @IsDefined()
  @IsNumber()
  pastEventsCount: number;

  @ApiProperty({
    example: 42,
    description: 'Engagement rate of the collaboration space',
  })
  @Expose()
  @IsDefined()
  @IsNumber()
  averageParticipation: number;
}
