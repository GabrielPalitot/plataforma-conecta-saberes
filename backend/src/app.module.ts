import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/user/user.module';
import { PrismaModule } from './infra/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { LoggerModule } from './infra/adapters/logging/logger.module';
import { CoursesModule } from './modules/course/course.module';
import { DisciplineModule } from './modules/discipline/discipline.module';
import { CollaborationSpaceModule } from './modules/collaborationSpace/collaborationSpace.module';
import { EventModule } from './modules/event/event.module';
import { EventParticipationModule } from './modules/event-participation/event-participation.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { StorageModule } from './infra/adapters/storage/storage.module';
import { ResourceModule } from './modules/resource/resource.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { MailModule } from './infra/adapters/mail/mail.module';
import { CommentModule } from './modules/comment/comment.module';
import { NotificationModule } from './modules/notification/notification.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env`,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/files',
    }),
    StorageModule,
    MailModule,
    NotificationModule,
    PrismaModule,
    LoggerModule,
    UsersModule,
    AuthModule,
    CoursesModule,
    DisciplineModule,
    CollaborationSpaceModule,
    EventModule,
    EventParticipationModule,
    DashboardModule,
    ResourceModule,
    CommentModule,
  ],
})
export class AppModule {}
