import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsDefined,
  IsString,
  IsUUID,
  IsEnum,
  IsEmail,
  IsStrongPassword,
  IsOptional,
  ValidateNested,
  IsNumber,
  Min,
} from 'class-validator';
import { UserRole } from '../domain/user.entity';
import { ApiProperty, OmitType } from '@nestjs/swagger';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';

@Exclude()
export class UserBase {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6' })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({ example: 'John Doe' })
  @Expose()
  @IsString()
  @IsDefined()
  name: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  @Expose()
  @IsEmail()
  @IsDefined()
  email: string;

  @ApiProperty({ example: 'strongPassword123.' })
  @Expose()
  @IsStrongPassword()
  @IsDefined()
  password: string;

  @ApiProperty({ example: 'STUDENT', enum: UserRole })
  @Expose()
  @IsEnum(UserRole)
  @IsDefined()
  userRole: UserRole;

  @ApiProperty({ example: 123456, required: false })
  @Expose()
  @IsOptional()
  registration?: number;

  @ApiProperty({ example: true })
  @Expose()
  @IsDefined()
  isActive: boolean;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @Expose()
  @IsDefined()
  createdAt: Date;

  @ApiProperty({ example: '2024-01-02T00:00:00.000Z' })
  @Expose()
  @IsDefined()
  updatedAt: Date;
}

export class UserCreateDto extends OmitType(UserBase, [
  'id',
  'createdAt',
  'updatedAt',
  'isActive',
] as const) {}

export class UpdateUserDto {
  @ApiProperty({
    required: false,
    enum: UserRole,
  })
  @IsEnum(UserRole)
  @IsOptional()
  userRole?: UserRole;

  @ApiProperty({
    required: false,
    example: true,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;
}

export class UserResponseDto extends OmitType(UserBase, [
  'password',
] as const) {}

export class FindUserQueryDto {
  @ApiProperty({
    example: 'PROFESSOR',
    isArray: true,
    enum: UserRole,
    required: false,
  })
  @IsEnum(UserRole, { each: true })
  @IsOptional()
  userRoles?: UserRole[];

  @ApiProperty({
    description: 'Search for name or email',
    required: false,
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({
    description: 'Space ID to exclude users from',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  excludeSpaceId?: string;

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

export class UserWithSpaceRoleDto extends UserResponseDto {
  @ApiProperty({
    enum: SpaceMemberRole,
    description: 'O papel do usuário dentro deste espaço específico',
    required: false,
  })
  @Expose()
  @IsEnum(SpaceMemberRole)
  @IsOptional()
  spaceRole?: SpaceMemberRole;
}

@Exclude()
export class PaginatedUserResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => UserResponseDto,
  })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => UserResponseDto)
  data: UserResponseDto[];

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
    data: UserResponseDto[],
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

export class UpdateProfileDto {
  @ApiProperty({ required: false, example: 'Gabriel Palitot' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: false, example: 'NovaSenha123!' })
  @IsOptional()
  @IsStrongPassword()
  password?: string;
}
