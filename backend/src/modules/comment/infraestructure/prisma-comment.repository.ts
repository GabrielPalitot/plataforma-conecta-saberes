import { Injectable } from '@nestjs/common';
import { ICommentRepository } from '../domain/comment.repository.interface';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { Comment } from '../domain/comment.entity';
import { CommentMapper } from './comment.mapper';

@Injectable()
export class PrismaCommentRepository implements ICommentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(comment: Comment): Promise<Comment> {
    const data = CommentMapper.toPersistence(comment);
    const updated = await this.prisma.comment.update({
      where: { id: comment.id },
      data,
      include: { author: true },
    });
    return CommentMapper.toDomain(updated);
  }

  async create(comment: Comment): Promise<Comment> {
    const data = CommentMapper.toPersistence(comment);
    const created = await this.prisma.comment.create({
      data,
      include: { author: true },
    });
    return CommentMapper.toDomain(created);
  }

  async findByPostId(postId: string, spaceId: string): Promise<Comment[]> {
    const comments = await this.prisma.comment.findMany({
      where: { postId },
      include: {
        author: {
          include: {
            SpaceMember: {
              where: { spaceId: spaceId },
              select: { spaceRole: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
    return comments.map((comment) => CommentMapper.toDomain(comment));
  }

  async delete(id: string): Promise<void> {
    await this.prisma.comment.delete({ where: { id } });
  }

  async findById(id: string): Promise<Comment | null> {
    const comment = await this.prisma.comment.findUnique({
      where: { id },
      include: { author: true },
    });
    return comment ? CommentMapper.toDomain(comment) : null;
  }
}
