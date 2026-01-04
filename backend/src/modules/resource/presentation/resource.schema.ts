import { ApiProperty, PickType } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import {
  IsArray,
  IsDefined,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { FileStatus } from '../domain/resource.entity';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';

@Exclude()
export class ResourceBase {
  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Slides',
  })
  @Expose()
  @IsString()
  @IsDefined()
  name: string;

  @ApiProperty({
    example: 'Slides',
  })
  @Expose()
  @IsString()
  @IsDefined()
  originalName: string;

  @ApiProperty({
    example: 'Application/pdf',
  })
  @Expose()
  @IsString()
  @IsDefined()
  mimeType: string;

  @ApiProperty({
    example: '1200',
  })
  @Expose()
  @IsInt()
  @IsDefined()
  size: number;

  @ApiProperty({
    example: 'https://storage.example.com/resources/abcd1234',
  })
  @Expose()
  @IsString()
  @IsDefined()
  url: string;

  @ApiProperty({
    example: 'PENDING',
    enum: FileStatus,
  })
  @Expose()
  @IsDefined()
  @IsEnum(FileStatus)
  status: FileStatus;

  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  spaceId: string;

  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  uploaderId: string;

  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsOptional()
  categoryId?: string;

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

@Exclude()
export class CategoryBase {
  @ApiProperty({
    example: 'c1d2e3f4-g5h6-7i8j-9k0l-m1n2o3p4q5r6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Lecture Notes',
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
  spaceId: string;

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

export class CategoryResponseDto extends CategoryBase {
  @ApiProperty({
    example: 5,
    description: 'Total of Archives in category',
  })
  @Expose()
  @IsInt()
  @IsDefined()
  resourceCount: number;
}

export class CreateCategoryDto extends PickType(CategoryBase, [
  'name',
] as const) {}

export class TotalResumeDto {
  @ApiProperty({
    example: 10,
  })
  @Expose()
  @IsInt()
  @IsDefined()
  totalResources: number;

  @ApiProperty({
    example: 5,
  })
  @Expose()
  @IsInt()
  @IsDefined()
  totalCategories: number;

  @ApiProperty({
    example: 1024,
  })
  @Expose()
  @IsNumber()
  @IsDefined()
  totalSizeUsed: number;

  @ApiProperty({
    example: 5,
  })
  @Expose()
  @IsInt()
  @IsDefined()
  totalPDFs: number;

  @ApiProperty({
    example: 5,
  })
  @Expose()
  @IsInt()
  @IsDefined()
  totalPending: number;
}

export class FindResourcesResponseDto {
  @ApiProperty({
    type: () => [ResourceResponseDto],
    required: true,
  })
  @Expose()
  @Type(() => ResourceResponseDto)
  @IsArray()
  @ValidateNested({ each: true })
  resources: ResourceResponseDto[];

  @ApiProperty({
    type: () => TotalResumeDto,
    required: true,
  })
  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => TotalResumeDto)
  totalResume: TotalResumeDto;
}

export class MoveResourceDto {
  @ApiProperty({
    description: 'ID of category',
    example: 'uuid-ou-root',
  })
  @Expose()
  @IsString()
  @IsDefined()
  categoryId: string;
}

export class ResourceResponseDto extends ResourceBase {
  @ApiProperty({
    type: () => UserResponseDto,
    required: false,
  })
  @Expose()
  @Type(() => UserResponseDto)
  uploader?: UserResponseDto;

  @ApiProperty({
    type: () => CategoryResponseDto,
    required: false,
  })
  @Expose()
  @Type(() => CategoryResponseDto)
  category?: CategoryResponseDto;
}

export class FileUploadDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  file: any;

  @ApiProperty({
    required: false,
    description: 'ID for category',
  })
  @IsOptional()
  @IsUUID()
  categoryId?: string;
}

export class FindResourceQueryDto {
  @ApiProperty({
    required: false,
    description: 'Category ID or Root for filter',
  })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiProperty({
    required: false,
    enum: FileStatus,
    description: 'Filter by status (PENDING/APPROVED/REJECTED)',
  })
  @IsOptional()
  @IsEnum(FileStatus)
  status?: FileStatus;

  @ApiProperty({ required: false, description: 'Search by file name' })
  @IsOptional()
  @IsString()
  search?: string;
}

export class UrlForDownload {
  @ApiProperty({
    example: 'https://storage.example.com/resources/abcd1234',
  })
  @Expose()
  @IsString()
  @IsDefined()
  url: string;
}

export class UpdateCategoryDto {
  @ApiProperty({ example: 'New Category Name' })
  @IsString()
  @IsDefined()
  name: string;
}

export class UpdateResourceDto {
  @ApiProperty({ required: false, example: 'Report.pdf' })
  @IsOptional()
  @IsString()
  originalName?: string;

  @ApiProperty({ required: false, enum: FileStatus })
  @IsOptional()
  @IsEnum(FileStatus)
  status?: FileStatus;
}
