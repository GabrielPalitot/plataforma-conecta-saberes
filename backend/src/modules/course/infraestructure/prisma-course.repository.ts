import { Injectable } from '@nestjs/common';
import { ICourseRepository } from '../domain/course.repository.interface';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { Course } from '../domain/course.entity';
import { CourseMapper } from './course.mapper';
import { FindCourseParams } from '../course.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaCourseRepository implements ICourseRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAndCountCourses(
    params: FindCourseParams,
  ): Promise<[Course[], number]> {
    const { page = 1, limit = 10, search, ...restOptions } = params;
    const skip = (page - 1) * limit;
    const whereClause: Prisma.CoursesWhereInput = {};
    const includeClause: Prisma.CoursesInclude = {
      _count: { select: { disciplines: true } },
    };

    if (restOptions.courseCode) {
      whereClause.courseCode = restOptions.courseCode;
    }
    if (restOptions.creatorId) {
      whereClause.creatorId = restOptions.creatorId;
    }
    if (restOptions.includeDisciplines) {
      includeClause.disciplines = true;
    }
    if (restOptions.includeCreator) {
      includeClause.creator = true;
    }
    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { courseCode: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [prismaCourses, totalCount] = await this.prisma.$transaction([
      this.prisma.courses.findMany({
        where: whereClause,
        include: includeClause,
        skip,
        take: limit,
      }),
      this.prisma.courses.count({ where: whereClause }),
    ]);
    return [
      prismaCourses.map((course) => CourseMapper.toDomain(course)),
      totalCount,
    ];
  }

  async findById(id: string): Promise<Course | null> {
    const prismaCourse = await this.prisma.courses.findUnique({
      where: { id },
      include: { disciplines: true, creator: true },
    });
    if (!prismaCourse) {
      return null;
    }

    return CourseMapper.toDomain(prismaCourse);
  }

  async createCourse(data: Course): Promise<Course> {
    const courseData = CourseMapper.toPersistence(data);
    const prismaCourse = await this.prisma.courses.create({ data: courseData });
    return CourseMapper.toDomain(prismaCourse);
  }

  async findCourses(options: FindCourseParams): Promise<Course[]> {
    const [courses] = await this.findAndCountCourses(options);
    return courses;
  }
  async findByCourseCode(courseCode: string): Promise<Course | null> {
    const prismaCourse = await this.prisma.courses.findUnique({
      where: { courseCode },
    });
    if (!prismaCourse) {
      return null;
    }
    return CourseMapper.toDomain(prismaCourse);
  }

  async deleteById(id: string): Promise<void> {
    await this.prisma.courses.delete({
      where: { id },
    });
  }
  updateCourse(course: Course): Promise<Course> {
    const courseData = CourseMapper.toPersistence(course);
    const prismaCourse = this.prisma.courses.update({
      where: { id: course.id },
      data: courseData,
    });
    return prismaCourse.then((course) => CourseMapper.toDomain(course));
  }
}
