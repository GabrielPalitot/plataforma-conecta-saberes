import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDefined,
  IsEnum,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { SpaceMemberRole } from '../domain/spaceMember.entity';

@Exclude()
export class SpaceMemberBase {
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
  userId: string;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  spaceId: string;

  @ApiProperty({
    example: SpaceMemberRole.PARTICIPANT,
    enum: SpaceMemberRole,
  })
  @Expose()
  @IsDefined()
  @IsEnum(SpaceMemberRole)
  spaceRole: SpaceMemberRole;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
  })
  @Expose()
  @IsDefined()
  createdAt: Date;

  @ApiProperty({
    example: '2024-01-02T00:00:00.000Z',
  })
  @Expose()
  @IsDefined()
  updatedAt: Date;
}

export class SpaceMemberResponseDto extends SpaceMemberBase {
  @ApiProperty({
    type: () => UserResponseDto,
    description: 'User details',
  })
  @Type(() => UserResponseDto)
  @Expose()
  user?: UserResponseDto;
}

export class AddMemberDto {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @IsUUID()
  @IsDefined()
  userId: string;
}
const ALLOWED_ROLES = [SpaceMemberRole.MODERATOR, SpaceMemberRole.PARTICIPANT];
export class UpdateMemberInSpaceDto {
  @ApiProperty({
    description: 'New role to assign to the member',
    example: SpaceMemberRole.MODERATOR,
    enum: ALLOWED_ROLES,
  })
  @IsDefined()
  @IsIn(ALLOWED_ROLES, {
    message: `role must be one of the following values: ${ALLOWED_ROLES.join(', ')}`,
  })
  newRole: SpaceMemberRole;
}

export class SpaceMemberBaseResponseDto extends SpaceMemberBase {}

@Exclude()
export class SpaceMemberStatsDto {
  @ApiProperty({ example: 45 })
  @Expose()
  @IsNumber()
  totalMembers: number;

  @ApiProperty({ example: 2 })
  @Expose()
  @IsNumber()
  moderatorsCount: number;

  @ApiProperty({ example: 42 })
  @Expose()
  @IsNumber()
  participantsCount: number;
}

@Exclude()
export class SpaceRoleResponseDto {
  @ApiProperty({ enum: SpaceMemberRole, example: 'OWNER' })
  @Expose()
  @IsEnum(SpaceMemberRole)
  @IsDefined()
  role: SpaceMemberRole;
}

@Exclude()
export class FindSpaceMemberQueryDto {
  @ApiProperty({
    description: 'Creator ID',
    required: false,
    enum: SpaceMemberRole,
  })
  @Expose()
  @IsEnum(SpaceMemberRole)
  @IsOptional()
  spaceRole?: SpaceMemberRole;

  @ApiProperty({
    description: 'Include member data',
    required: false,
  })
  @Expose()
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  includeMember?: boolean;

  @ApiProperty({
    description: 'Search term for SpaceMember name',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Expose()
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
export class PaginatedSpaceMemberResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => SpaceMemberResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => SpaceMemberResponseDto)
  data: SpaceMemberResponseDto[];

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
    data: SpaceMemberResponseDto[],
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
