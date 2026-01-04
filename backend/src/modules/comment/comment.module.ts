import { forwardRef, Module } from '@nestjs/common';
import { UsersModule } from '../user/user.module';
import { CommentService } from './comment.service';
import { ICommentRepository } from './domain/comment.repository.interface';
import { PrismaCommentRepository } from './infraestructure/prisma-comment.repository';
import { CommentController } from './presentation/comment.controller';
import { CollaborationSpaceModule } from '../collaborationSpace/collaborationSpace.module';
import { SpaceMemberModule } from '../spaceMember/spaceMember.module';

@Module({
  providers: [
    CommentService,
    { provide: ICommentRepository, useClass: PrismaCommentRepository },
  ],
  controllers: [CommentController],
  imports: [
    UsersModule,
    forwardRef(() => CollaborationSpaceModule),
    SpaceMemberModule,
  ],
  exports: [CommentService],
})
export class CommentModule {}
