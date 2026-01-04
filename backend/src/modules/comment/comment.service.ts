import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ICommentRepository } from './domain/comment.repository.interface';
import { CollaborationSpaceService } from '../collaborationSpace/collaborationSpace.service';
import { UserRole } from '../user/domain/user.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { Comment } from './domain/comment.entity';
import { SpaceMemberService } from '../spaceMember/spaceMember.service';

@Injectable()
export class CommentService {
  constructor(
    private commentRepo: ICommentRepository,
    @Inject(forwardRef(() => CollaborationSpaceService))
    private spaceService: CollaborationSpaceService,
    private spaceMemberService: SpaceMemberService,
  ) {}

  async createComment(
    postId: string,
    content: string,
    user: { id: string; userRole: UserRole },
  ) {
    const post = await this.spaceService.findWallPostById(postId);
    await this.spaceService.validateMemberAccess(post.spaceId.value, {
      id: user.id,
      userRole: user.userRole,
    });

    const comment = Comment.create({
      content,
      postId: Identifier.create(postId),
      authorId: Identifier.create(user.id),
    });

    return this.commentRepo.create(comment);
  }

  async getComments(postId: string, user: { id: string; userRole: UserRole }) {
    const post = await this.spaceService.findWallPostById(postId);
    await this.spaceService.validateMemberAccess(post.spaceId.value, {
      id: user.id,
      userRole: user.userRole,
    });
    return this.commentRepo.findByPostId(postId, post.spaceId.value);
  }

  async getCommentById(commentId: string) {
    const comment = await this.commentRepo.findById(commentId);
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment;
  }

  async deleteComment(
    commentId: string,
    user: { id: string; userRole: UserRole },
  ): Promise<void> {
    const comment = await this.getCommentById(commentId);

    const isAdmin = user.userRole === UserRole.ADMIN;

    const isAuthor = comment.authorId.value === user.id;

    let isModeratorOrOwner = false;

    if (!isAdmin && !isAuthor) {
      const post = await this.spaceService.findWallPostById(
        comment.postId.value,
      );

      isModeratorOrOwner = await this.spaceMemberService.isAuthorityInSpace(
        post.spaceId.value,
        user,
      );
    }

    if (!isAdmin && !isAuthor && !isModeratorOrOwner) {
      throw new ForbiddenException(
        'You do not have permission to remove this comment.',
      );
    }

    await this.commentRepo.delete(commentId);
  }

  async updateComment(
    commentId: string,
    content: string,
    user: { id: string; userRole: UserRole },
  ): Promise<Comment> {
    const comment = await this.commentRepo.findById(commentId);
    if (!comment) throw new NotFoundException('Comment not found');

    if (comment.authorId.value !== user.id) {
      throw new ForbiddenException('Only the author can edit the comment');
    }

    const updatedComment = comment.updateContent(content);
    return this.commentRepo.save(updatedComment);
  }
}
