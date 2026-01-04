import { Course } from './course.entity';
import { FindCourseParams } from '../course.service';

export abstract class ICourseRepository {
  abstract findById(id: string): Promise<Course | null>;
  abstract createCourse(data: Course): Promise<Course>;
  abstract findCourses(params: FindCourseParams): Promise<Course[]>;
  abstract findAndCountCourses(
    params: FindCourseParams,
  ): Promise<[Course[], number]>;
  abstract findByCourseCode(courseCode: string): Promise<Course | null>;
  abstract deleteById(id: string): Promise<void>;
  abstract updateCourse(course: Course): Promise<Course>;
}
