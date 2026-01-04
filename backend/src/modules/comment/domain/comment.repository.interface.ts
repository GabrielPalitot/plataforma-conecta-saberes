import { Comment } from './comment.entity';

export abstract class ICommentRepository {
  abstract findByPostId(postId: string, spaceId: string): Promise<Comment[]>;
  abstract create(comment: Comment): Promise<Comment>;
  abstract delete(id: string): Promise<void>;
  abstract findById(id: string): Promise<Comment | null>;
  abstract save(comment: Comment): Promise<Comment>;
}
