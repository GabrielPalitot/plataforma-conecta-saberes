import { Module } from '@nestjs/common';
import { EventParticipationService } from './event-participation.service';
import { IEventParticipationRepository } from './domain/event-participation.repository.interface';
import { EventParticipationController } from './presentation/event-participation.controller';

import { PrismaEventParticipationRepository } from './infraestructure/prisma-event-participation.repository';
import { UsersModule } from '../user/user.module';
import { EventModule } from '../event/event.module';
import { SpaceMemberModule } from '../spaceMember/spaceMember.module';

@Module({
  providers: [
    EventParticipationService,
    {
      provide: IEventParticipationRepository,
      useClass: PrismaEventParticipationRepository,
    },
  ],
  controllers: [EventParticipationController],
  imports: [UsersModule, EventModule, SpaceMemberModule],
})
export class EventParticipationModule {}
