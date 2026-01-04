import { forwardRef, Module } from '@nestjs/common';
import { UsersModule } from '../user/user.module';
import { DisciplineModule } from '../discipline/discipline.module';
import { CollaborationSpaceService } from './collaborationSpace.service';
import { ICollaborationSpaceRepository } from './domain/collaborationSpace.repository.interface';
import { PrismaCollaborationSpaceRepository } from './infraestructure/prisma-collaborationSpace.repository';
import { CollaborationSpaceController } from './presentation/collaborationSpace.controller';
import { SpaceMemberModule } from '../spaceMember/spaceMember.module';
import { EventModule } from '../event/event.module';
import { ResourceModule } from '../resource/resource.module';

@Module({
  providers: [
    CollaborationSpaceService,
    {
      provide: ICollaborationSpaceRepository,
      useClass: PrismaCollaborationSpaceRepository,
    },
  ],
  controllers: [CollaborationSpaceController],
  imports: [
    UsersModule,
    forwardRef(() => DisciplineModule),
    forwardRef(() => SpaceMemberModule),
    forwardRef(() => EventModule),
    forwardRef(() => ResourceModule),
  ],
  exports: [CollaborationSpaceService, ICollaborationSpaceRepository],
})
export class CollaborationSpaceModule {}
