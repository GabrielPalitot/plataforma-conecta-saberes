import { forwardRef, Module } from '@nestjs/common';
import { SpaceMemberService } from './spaceMember.service';
import { SpaceMemberController } from './presentation/spaceMember.controller';
import { UsersModule } from '../user/user.module';
import { CollaborationSpaceModule } from '../collaborationSpace/collaborationSpace.module';

@Module({
  providers: [SpaceMemberService],
  controllers: [SpaceMemberController],
  imports: [UsersModule, forwardRef(() => CollaborationSpaceModule)],
  exports: [SpaceMemberService],
})
export class SpaceMemberModule {}
