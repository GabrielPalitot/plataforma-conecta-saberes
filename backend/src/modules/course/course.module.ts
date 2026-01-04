import { forwardRef, Module } from '@nestjs/common';
import { CourseService } from './course.service';
import { ICourseRepository } from './domain/course.repository.interface';
import { PrismaCourseRepository } from './infraestructure/prisma-course.repository';
import { CourseController } from './presentation/course.controller';
import { UsersModule } from '../user/user.module';
import { DisciplineModule } from '../discipline/discipline.module';

@Module({
  providers: [
    CourseService,
    { provide: ICourseRepository, useClass: PrismaCourseRepository },
  ],
  controllers: [CourseController],
  imports: [UsersModule, forwardRef(() => DisciplineModule)],
  exports: [CourseService],
})
export class CoursesModule {}
