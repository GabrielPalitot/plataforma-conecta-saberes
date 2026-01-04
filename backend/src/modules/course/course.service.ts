import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { ICourseRepository } from './domain/course.repository.interface';
import { Course } from './domain/course.entity';
import { CourseName } from './domain/courseName.vo';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { UsersService } from '../user/user.service';
import { DisciplineService } from '../discipline/discipline.service';

export interface FindCourseParams {
  courseCode?: string;
  creatorId?: string;
  includeDisciplines?: boolean;
  includeCreator?: boolean;
  page?: number;
  limit?: number;
  search?: string;
}

export interface DisciplineCreateForCourseParams {
  name: string;
  disciplineCode: string;
  assignedTo: string;
}

export interface CourseCreateParams {
  name: string;
  creatorId: string;
  courseCode?: string;
}

export interface CourseUpdateParams {
  id: string;
  name?: string;
  courseCode?: string;
}

@Injectable()
export class CourseService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly usersService: UsersService,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(forwardRef(() => DisciplineService))
    private readonly discipline: DisciplineService,
  ) {}

  async createCourse(params: CourseCreateParams): Promise<Course> {
    this.logger.log('COURSE CREATION INITIATED', CourseService.name);
    const creatorIdVo = Identifier.create(params.creatorId);
    await this.usersService.findById(creatorIdVo.value);
    const courseCode = params.courseCode;
    if (courseCode) {
      const codeExists =
        await this.courseRepository.findByCourseCode(courseCode);
      if (codeExists) {
        throw new ConflictException(
          'Course with given code ' + courseCode + ' already exists',
        );
      }
    }

    const courseEntity = Course.create({
      name: CourseName.create(params.name),
      creatorId: Identifier.create(params.creatorId),
      courseCode: params.courseCode,
    });
    const courseCreated = this.courseRepository.createCourse(courseEntity);
    this.logger.log('COURSE CREATION FINISHED', CourseService.name);
    return courseCreated;
  }

  async findById(id: string): Promise<Course> {
    this.logger.log('FIND BY ID INITIATED', CourseService.name);
    const course = await this.courseRepository.findById(id);
    if (!course) {
      throw new NotFoundException('Course with given ID ' + id + ' not found');
    }
    this.logger.log('FIND BY ID FINISHED', CourseService.name);
    return course;
  }

  async findCourses(query: FindCourseParams): Promise<{
    data: Course[];
    total: number;
    limit: number;
    page: number;
  }> {
    this.logger.log(
      'FINDING COURSES WITH PAGINATION INITIATED',
      CourseService.name,
    );
    const { page = 1, limit = 10 } = query;
    const [courses, total] =
      await this.courseRepository.findAndCountCourses(query);
    this.logger.log(
      `COURSES FOUND ${courses.length} of ${total} WITH PAGINATION`,
      CourseService.name,
    );
    return {
      data: courses,
      total,
      limit,
      page,
    };
  }

  async updateCourse(course: CourseUpdateParams): Promise<Course> {
    this.logger.log('COURSE UPDATE INITIATED', CourseService.name);
    let courseToModify = await this.courseRepository.findById(course.id);
    if (!courseToModify) {
      throw new NotFoundException(
        'Course with given ID ' + course.id + ' not found',
      );
    }

    if (course.name) {
      const newCourseName = CourseName.create(course.name);
      courseToModify = courseToModify.changeName(newCourseName);
    }

    if (course.courseCode) {
      courseToModify = courseToModify.changeCourseCode(course.courseCode);
    }

    await this.courseRepository.updateCourse(courseToModify);
    this.logger.log('COURSE UPDATE FINISHED', CourseService.name);
    return courseToModify;
  }

  async deleteById(id: string): Promise<void> {
    this.logger.log('COURSE DELETE INITIATED', CourseService.name);
    const courseToDelete = await this.courseRepository.findById(id);
    if (!courseToDelete) {
      throw new NotFoundException('Course with given ID ' + id + ' not found');
    }
    const associatedDisciplines = await this.discipline.find({
      courseId: id,
    });
    if (associatedDisciplines.length > 0) {
      throw new ConflictException(
        'Course with given ID ' +
          id +
          ' has associated disciplines and cannot be deleted',
      );
    }
    await this.courseRepository.deleteById(id);
    this.logger.log('COURSE DELETE FINISHED', CourseService.name);
  }

  async addDisciplineToCourse(
    courseId: string,
    disciplineData: DisciplineCreateForCourseParams,
  ): Promise<Course> {
    this.logger.log('ADD DISCIPLINE TO COURSE INITIATED', CourseService.name);
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException(
        'Course with given ID ' + courseId + ' not found',
      );
    }
    await this.discipline.createDiscipline({
      ...disciplineData,
      courseId: courseId,
    });
    this.logger.log('ADD DISCIPLINE TO COURSE FINISHED', CourseService.name);
    const courseUpdated = await this.courseRepository.findById(courseId);
    if (!courseUpdated) {
      throw new NotFoundException(
        'Course with given ID ' + courseId + ' not found',
      );
    }
    return courseUpdated;
  }
}
