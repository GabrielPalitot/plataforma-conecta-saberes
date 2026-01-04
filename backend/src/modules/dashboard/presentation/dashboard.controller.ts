import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import {
  AdminDashboardSummaryDto,
  DashboardResponseDto,
} from './dashboard.schema';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { DashboardService } from '../dashboard.service';
import { UserRole } from 'src/modules/user/domain/user.entity';

@ApiTags('Dashboard')
@Controller('Dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiResponseSchema({
    model: DashboardResponseDto,
    status: 200,
    description: 'Dashboard Data Retrieved Successfully',
  })
  @Auth()
  async getDashboardData(
    @CurrentUser() userId: { id: string },
  ): Promise<DashboardResponseDto> {
    return this.dashboardService.getDashboard(userId.id);
  }

  @Get('admin/summary')
  @ApiResponseSchema({
    model: AdminDashboardSummaryDto,
    status: 200,
    description: 'Admin Dashboard Summary Retrieved Successfully',
  })
  @Auth({ userRoles: [UserRole.ADMIN] })
  async getAdminDashboardSummary(): Promise<AdminDashboardSummaryDto> {
    return this.dashboardService.getAdminDashboardSummary();
  }
}
