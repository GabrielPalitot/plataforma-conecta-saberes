import { forwardRef, Module } from '@nestjs/common';
import { UsersModule } from '../user/user.module';
import { DisciplineService } from './discipline.service';
import { IDisciplineRepository } from './domain/discipline.repository.interface';
import { PrismaDisciplineRepository } from './infraestructure/prisma-discipline.repository';
import { DisciplineController } from './presentation/discipline.controller';
import { CoursesModule } from '../course/course.module';

@Module({
  providers: [
    DisciplineService,
    { provide: IDisciplineRepository, useClass: PrismaDisciplineRepository },
  ],
  controllers: [DisciplineController],
  imports: [UsersModule, forwardRef(() => CoursesModule)],
  exports: [DisciplineService],
})
export class DisciplineModule {}
