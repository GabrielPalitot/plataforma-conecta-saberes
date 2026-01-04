import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { CourseService } from '../course.service';
import {
  CourseBaseResponseDto,
  CourseCreateDto,
  CourseResponseDto,
  CourseUpdateDto,
  FindCourseQueryDto,
  PaginatedCourseResponseDto,
} from './course.schema';
import { CourseMapper } from '../infraestructure/course.mapper';
import { DisciplineCreateForCourseDto } from 'src/modules/discipline/presentation/discipline.schema';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { UserRole } from 'src/modules/user/domain/user.entity';

@ApiTags('Courses')
@Controller('Courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  @ApiBody({
    type: CourseCreateDto,
  })
  @ApiResponseSchema({
    model: CourseBaseResponseDto,
    status: 201,
    description: 'Course Created Successfully',
    errorOptions: {
      description400: 'Invalid course data provided.',
    },
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async createCourse(
    @Body() body: CourseCreateDto,
  ): Promise<CourseBaseResponseDto> {
    const courseEntity = await this.courseService.createCourse(body);
    return CourseMapper.toResponseDto(courseEntity);
  }

  @Put(':id')
  @ApiBody({
    type: CourseUpdateDto,
  })
  @ApiResponseSchema({
    model: CourseResponseDto,
    status: 200,
    description: 'Course Updated Successfully',
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async updateCourse(
    @Param('id') id: string,
    @Body() body: CourseUpdateDto,
  ): Promise<CourseResponseDto> {
    const courseEntity = await this.courseService.updateCourse({
      id,
      ...body,
    });
    return CourseMapper.toResponseDto(courseEntity);
  }

  @Get()
  @ApiResponseSchema({
    model: PaginatedCourseResponseDto,
    status: 200,
    description: 'Courses Retrieved Successfully',
  })
  @Auth()
  async findCourses(
    @Query() query: FindCourseQueryDto,
  ): Promise<PaginatedCourseResponseDto> {
    const coursesEntities = await this.courseService.findCourses(query);
    return CourseMapper.toPaginatedResponseDto(
      coursesEntities.data,
      coursesEntities.total,
      coursesEntities.page,
      coursesEntities.limit,
    );
  }

  @Get(':id')
  @ApiResponseSchema({
    model: CourseResponseDto,
    status: 200,
    description: 'Course Retrieved Successfully',
  })
  @Auth()
  async findCourseById(@Param('id') id: string): Promise<CourseResponseDto> {
    const courseEntity = await this.courseService.findById(id);
    return CourseMapper.toResponseDto(courseEntity);
  }

  @Delete(':id')
  @ApiResponseSchema({
    status: 204,
    description: 'Course Deleted Successfully',
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async deleteCourse(@Param('id') id: string): Promise<void> {
    return this.courseService.deleteById(id);
  }

  @Post(':courseId/disciplines')
  @ApiBody({
    type: DisciplineCreateForCourseDto,
  })
  @ApiResponseSchema({
    model: CourseResponseDto,
    status: 200,
    description: 'Discipline Added to Course Successfully',
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async createDisciplineForCourse(
    @Param('courseId') courseId: string,
    @Body() body: DisciplineCreateForCourseDto,
  ): Promise<CourseResponseDto> {
    const course = await this.courseService.addDisciplineToCourse(
      courseId,
      body,
    );
    return CourseMapper.toResponseDto(course);
  }
}
