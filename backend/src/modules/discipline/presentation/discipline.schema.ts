import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDefined,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { CourseBaseResponseDto } from 'src/modules/course/presentation/course.schema';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';

@Exclude()
export class DisciplineBase {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Introduction to Programming',
  })
  @Expose()
  @IsString()
  @IsDefined()
  name: string;

  @ApiProperty({
    example: 'CS101',
  })
  @Expose()
  @IsString()
  @IsDefined()
  disciplineCode: string;

  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  courseId: string;

  @ApiProperty({
    example: 'c1d2e3f4-g5h6-7i8j-9k0l-m1n2o3p4q5r6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  assignedTo: string;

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

export class DisciplineBaseResponseDto extends DisciplineBase {}

export class DisciplineResponseDto extends DisciplineBase {
  @ApiProperty({
    description: 'Course details',
    required: false,
    type: () => CourseBaseResponseDto,
  })
  @Expose()
  @IsOptional()
  @Type(() => CourseBaseResponseDto)
  course?: CourseBaseResponseDto;

  @ApiProperty({
    description: 'Assigned Professor Details',
    required: false,
    type: () => UserResponseDto,
  })
  @Expose()
  @IsOptional()
  @Type(() => UserResponseDto)
  responsibleProfessor?: UserResponseDto;

  @ApiProperty({
    example: 5,
    required: false,
  })
  @Expose()
  @IsOptional()
  collaborationSpacesCount?: number;
}

export class PaginatedDisciplineResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => DisciplineResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => DisciplineResponseDto)
  data: DisciplineResponseDto[];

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
    data: DisciplineResponseDto[],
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

export class DisciplineResponseDtoWithoutProfessor extends OmitType(
  DisciplineResponseDto,
  ['responsibleProfessor'] as const,
) {}

export class DisciplineCreateDto extends OmitType(DisciplineBase, [
  'id',
  'createdAt',
  'updatedAt',
] as const) {}

export class DisciplineCreateForCourseDto extends OmitType(DisciplineBase, [
  'id',
  'createdAt',
  'updatedAt',
  'courseId',
] as const) {}

export class DisciplineUpdateDto extends PartialType(
  OmitType(DisciplineBase, ['id', 'createdAt', 'updatedAt'] as const),
) {}

export class FindDisciplineQueryDto {
  @ApiProperty({
    description: 'Filter by Course ID',
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  courseId?: string;

  @ApiProperty({
    description: 'Filter by Assigned To (User ID)',
    example: 'c1d2e3f4-g5h6-7i8j-9k0l-m1n2o3p4q5r6',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  assignedTo?: string;

  @ApiProperty({
    description: 'Include course entity details',
    example: true,
    required: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  includeCourse?: boolean;

  @ApiProperty({
    description: 'Include assignedTo (user) entity details',
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  includedAssignedTo?: boolean;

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
