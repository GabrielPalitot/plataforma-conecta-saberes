import { forwardRef, Module } from '@nestjs/common';
import { EventService } from './event.service';
import { IEventRepository } from './domain/event.repository.interface';
import { PrismaEventRepository } from './infraestructure/prisma-event.repository';
import { EventController } from './presentation/event.controller';
import { UsersModule } from '../user/user.module';
import { SpaceMemberModule } from '../spaceMember/spaceMember.module';
import { CollaborationSpaceModule } from '../collaborationSpace/collaborationSpace.module';

@Module({
  providers: [
    EventService,
    {
      provide: IEventRepository,
      useClass: PrismaEventRepository,
    },
  ],
  controllers: [EventController],
  imports: [UsersModule, SpaceMemberModule, forwardRef(() => CollaborationSpaceModule)],
  exports: [EventService, IEventRepository],
})
export class EventModule { }
