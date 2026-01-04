import { Module } from '@nestjs/common';
import { UsersModule } from '../user/user.module';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './presentation/dashboard.controller';
import { EventModule } from '../event/event.module';

@Module({
  providers: [DashboardService],
  controllers: [DashboardController],
  imports: [UsersModule, EventModule],
})
export class DashboardModule {}
