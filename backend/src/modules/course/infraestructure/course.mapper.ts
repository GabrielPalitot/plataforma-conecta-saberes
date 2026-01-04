import {
  Courses as PrismaCourse,
  Disciplines as PrismaDiscipline,
  User as PrismaUser,
} from '@prisma/client';
import { Course } from '../domain/course.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { CourseName } from '../domain/courseName.vo';
import { DisciplineMapper } from '../../discipline/infraestructure/discipline.mapper';
import {
  CourseBaseResponseDto,
  CourseResponseDto,
  PaginatedCourseResponseDto,
} from '../presentation/course.schema';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';

type PrismaCourseWithRelations = PrismaCourse & {
  disciplines?: PrismaDiscipline[];
  creator?: PrismaUser;
  _count?: { disciplines: number };
};

export class CourseMapper {
  public static toDomain(prismaCourse: PrismaCourseWithRelations): Course {
    const disciplines = prismaCourse.disciplines
      ? prismaCourse.disciplines.map((discipline) =>
          DisciplineMapper.toDomain(discipline),
        )
      : undefined;

    const creator = prismaCourse.creator
      ? UserMapper.toDomain(prismaCourse.creator)
      : undefined;

    const disciplinesCount = prismaCourse._count
      ? prismaCourse._count.disciplines
      : undefined;

    return Course.fromPersistence({
      id: prismaCourse.id,
      name: CourseName.create(prismaCourse.name),
      creatorId: Identifier.create(prismaCourse.creatorId),
      courseCode: prismaCourse.courseCode ?? undefined,
      createdAt: prismaCourse.createdAt,
      updatedAt: prismaCourse.updatedAt,
      disciplines: disciplines,
      disciplinesCount: disciplinesCount,
      creator: creator,
    });
  }

  public static toPersistence(
    course: Course,
  ): Omit<PrismaCourse, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name: course.name?.value,
      creatorId: course.creatorId?.value,
      courseCode: course.courseCode ?? null,
    };
  }

  public static toPaginatedResponseDto(
    entities: Course[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedCourseResponseDto {
    const dto = new PaginatedCourseResponseDto(
      entities.map((entity) => this.toResponseDto(entity)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toResponseDto(entity: Course): CourseResponseDto {
    const dto = new CourseResponseDto();
    dto.id = entity.id;
    dto.name = entity.name.value;
    dto.creatorId = entity.creatorId.value;
    dto.courseCode = entity.courseCode;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    if (entity.disciplines) {
      dto.disciplines = entity.disciplines.map((discipline) =>
        DisciplineMapper.toBaseResponseDto(discipline),
      );
    }
    if (entity.creator) {
      dto.creator = UserMapper.toBaseResponseDto(entity.creator);
    }
    if (entity.disciplinesCount !== undefined) {
      dto.disciplineCount = entity.disciplinesCount;
    }
    return dto;
  }

  public static toBaseResponseDto(entity: Course): CourseBaseResponseDto {
    const dto = new CourseBaseResponseDto();
    dto.id = entity.id;
    dto.name = entity.name.value;
    dto.creatorId = entity.creatorId.value;
    dto.courseCode = entity.courseCode;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
