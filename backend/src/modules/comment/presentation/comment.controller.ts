import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { CommentService } from '../comment.service';
import {
  CommentResponseDto,
  CreateCommentDto,
  UpdateCommentDto,
} from './comment.schema';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { UserRole } from 'src/modules/user/domain/user.entity';
import { CommentMapper } from '../infraestructure/comment.mapper';

@ApiTags('Comments')
@Controller('Comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post(':postId')
  @ApiBody({
    type: CreateCommentDto,
  })
  @ApiResponseSchema({
    model: CommentResponseDto,
    status: 201,
    description: 'Comment Created Successfully',
  })
  @Auth()
  async createComment(
    @Param('postId') postId: string,
    @Body() body: CreateCommentDto,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ): Promise<CommentResponseDto> {
    const commentEntity = await this.commentService.createComment(
      postId,
      body.content,
      user,
    );
    return CommentMapper.toResponseDto(commentEntity);
  }

  @Get(':postId')
  @ApiResponseSchema({
    model: CommentResponseDto,
    isArray: true,
    status: 200,
    description: 'Comments Retrieved Successfully',
  })
  @Auth()
  async getComments(
    @Param('postId') postId: string,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ): Promise<CommentResponseDto[]> {
    const commentEntities = await this.commentService.getComments(postId, user);
    return commentEntities.map((comment) =>
      CommentMapper.toResponseDto(comment),
    );
  }

  @Patch(':id')
  @Auth()
  @ApiResponseSchema({ model: CommentResponseDto, status: 200 })
  async updateComment(
    @Param('id') id: string,
    @Body() body: UpdateCommentDto,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ) {
    const comment = await this.commentService.updateComment(
      id,
      body.content,
      user,
    );
    return CommentMapper.toResponseDto(comment);
  }

  @Delete(':id')
  @Auth()
  @ApiResponseSchema({ status: 204 })
  async deleteComment(
    @Param('id') id: string,
    @CurrentUser() user: { id: string; userRole: UserRole },
  ) {
    await this.commentService.deleteComment(id, user);
  }
}
