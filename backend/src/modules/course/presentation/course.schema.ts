import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsDefined,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { DisciplineBaseResponseDto } from 'src/modules/discipline/presentation/discipline.schema';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';

@Exclude()
export class CourseBase {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Computer Science',
  })
  @Expose()
  @IsString()
  @IsDefined()
  name: string;

  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  creatorId: string;

  @ApiProperty({
    example: 'CS',
  })
  @Expose()
  @IsString()
  courseCode?: string;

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

export class CourseCreateDto extends OmitType(CourseBase, [
  'id',
  'createdAt',
  'updatedAt',
] as const) {}

export class CourseUpdateDto extends PartialType(
  OmitType(CourseBase, ['id', 'creatorId', 'createdAt', 'updatedAt'] as const),
) {}

export class CourseResponseDto extends CourseBase {
  @ApiProperty({
    type: () => [DisciplineBaseResponseDto],
    required: false,
  })
  @Expose()
  @Type(() => DisciplineBaseResponseDto)
  @ValidateNested({ each: true })
  @IsOptional()
  disciplines?: DisciplineBaseResponseDto[];

  @ApiProperty({
    description: 'Creator details',
    required: false,
  })
  @Type(() => UserResponseDto)
  @Expose()
  @IsOptional()
  creator?: UserResponseDto;

  @ApiProperty({
    example: 5,
    required: false,
  })
  @Expose()
  @IsOptional()
  disciplineCount?: number;
}

export class PaginatedCourseResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => CourseResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => CourseResponseDto)
  data: CourseResponseDto[];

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
    data: CourseResponseDto[],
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

export class CourseBaseResponseDto extends CourseBase {}

export class DeletionResponseDto {}

export class FindCourseQueryDto {
  @ApiProperty({
    description: 'Filter by course code',
    required: false,
    example: 'CS',
  })
  @IsString()
  @IsOptional()
  courseCode?: string;

  @ApiProperty({
    description: 'Filter by creator ID',
    required: false,
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @IsUUID()
  @IsOptional()
  creatorId?: string;

  @ApiProperty({
    description: 'Include disciplines in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeDisciplines?: boolean;

  @ApiProperty({
    description: 'Include creator details in the response',
    required: false,
    example: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeCreator?: boolean;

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
