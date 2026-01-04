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
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { CollaborationSpaceBaseResponseDto } from './collaborationSpace.schema';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { ResourceResponseDto } from 'src/modules/resource/presentation/resource.schema';

@Exclude()
export class WallPostBase {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @IsUUID()
  @IsDefined()
  @Expose()
  id: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @IsUUID()
  @IsDefined()
  @Expose()
  spaceId: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @IsUUID()
  @IsDefined()
  @Expose()
  authorId: string;

  @ApiProperty({
    example: 'This is a wall post content',
  })
  @IsString()
  @IsDefined()
  @Expose()
  content: string;

  @ApiProperty({
    example: 'https://example.com/attachment.png',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Expose()
  attachmentUrl?: string;

  @ApiProperty({
    example: true,
  })
  @IsDefined()
  @Expose()
  isPinned: boolean;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
  })
  @IsDefined()
  @Expose()
  createdAt: Date;

  @ApiProperty({
    example: '2024-01-02T00:00:00.000Z',
  })
  @IsDefined()
  @Expose()
  updatedAt: Date;
}

export class WallPostResponseDto extends WallPostBase {
  @ApiProperty({
    type: () => UserResponseDto,
    description: 'Author of the wall post',
    required: false,
  })
  @Expose()
  @Type(() => UserResponseDto)
  @IsOptional()
  creator?: UserResponseDto;

  @ApiProperty({
    type: () => [CollaborationSpaceBaseResponseDto],
    description: 'Collaboration Space of the wall post',
    required: false,
  })
  @Expose()
  @Type(() => CollaborationSpaceBaseResponseDto)
  @IsOptional()
  space?: CollaborationSpaceBaseResponseDto;

  @ApiProperty({
    enum: SpaceMemberRole,
    description: 'Role of the author in the space',
    required: false,
  })
  @Expose()
  @IsEnum(SpaceMemberRole)
  @IsOptional()
  authorSpaceRole?: SpaceMemberRole;

  @ApiProperty({
    type: () => [ResourceResponseDto],
    required: false,
    description: 'Attachments of the wall post',
  })
  @Expose()
  @Type(() => ResourceResponseDto)
  attachments?: ResourceResponseDto[];

  @ApiProperty({
    example: 5,
  })
  @Expose()
  @IsNumber()
  commentsCount: number;
}
export class WallPostCreateAndUpdateResponseDto extends OmitType(
  WallPostResponseDto,
  ['space'],
) {}

export class WallPostCreateDto extends OmitType(WallPostBase, [
  'id',
  'createdAt',
  'updatedAt',
  'spaceId',
]) {
  @ApiProperty({
    description: 'Resource IDs',
    example: ['uuid-1', 'uuid-2'],
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsUUID('4', { each: true })
  resourceIds?: string[];

  @ApiProperty({ 
    description: 'Notify members', 
    required: false, 
    example: true 
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  notifyMembers?: boolean;
}

export class WallPostUpdateDto extends PartialType(
  OmitType(WallPostBase, [
    'id',
    'createdAt',
    'updatedAt',
    'spaceId',
    'authorId',
  ]),
) {
  @ApiProperty({
    description: 'New list of resource IDs',
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsUUID('4', { each: true })
  resourceIds?: string[];
}

export class FindWallPostQueryDtoWithoutSpaceId {
  @ApiProperty({
    description: 'Creator ID',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  creatorId?: string;

  @ApiProperty({
    description: 'Include Creator data entity details',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  includeCreator?: boolean;

  @ApiProperty({
    description: 'Include Attachments data entity details',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  includeAttachments?: boolean;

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

export class PaginatedWallPostResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => WallPostResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => WallPostResponseDto)
  data: WallPostResponseDto[];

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
    data: WallPostResponseDto[],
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
