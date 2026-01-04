import { ApiProperty, PickType } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import {
  IsDefined,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';

@Exclude()
export class CommentBase {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'This is a comment content.',
  })
  @Expose()
  @IsString()
  @IsDefined()
  @MaxLength(500)
  content: string;

  @ApiProperty({
    example: 'b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  postId: string;

  @ApiProperty({
    example: 'c1d2e3f4-g5h6-7i8j-9k0l-m1n2o3p4q5r6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  authorId: string;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
  })
  @Expose()
  @IsDefined()
  createdAt: Date;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
  })
  @Expose()
  @IsDefined()
  updatedAt: Date;
}

export class CommentResponseDto extends CommentBase {
  @ApiProperty({
    description: 'Creator details',
    required: false,
  })
  @Type(() => UserResponseDto)
  @Expose()
  @IsOptional()
  author?: UserResponseDto;

  @ApiProperty({ enum: SpaceMemberRole, required: false })
  @IsEnum(SpaceMemberRole)
  @Expose()
  @IsOptional()
  authorSpaceRole?: SpaceMemberRole;
}

export class CreateCommentDto extends PickType(CommentBase, [
  'content',
] as const) {}

export class UpdateCommentDto extends PickType(CommentBase, [
  'content',
] as const) {}
