import {
  Disciplines as PrismaDiscipline,
  User as PrismaUser,
  Courses as PrismaCourse,
} from '@prisma/client';
import { Discipline } from '../domain/discipline.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { DisciplineName } from '../domain/disciplineName.vo';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import { CourseMapper } from 'src/modules/course/infraestructure/course.mapper';
import {
  DisciplineResponseDto,
  PaginatedDisciplineResponseDto,
} from '../presentation/discipline.schema';

type PrismaDisciplineWithRelations = PrismaDiscipline & {
  responsibleProfessor?: PrismaUser | null;
  course?: PrismaCourse;
  _count?: {
    CollaborationSpaces: number;
  };
};

export class DisciplineMapper {
  public static toDomain(
    prismaDiscipline: PrismaDisciplineWithRelations,
  ): Discipline {
    const responsibleProfessorEntity = prismaDiscipline.responsibleProfessor
      ? UserMapper.toDomain(prismaDiscipline.responsibleProfessor)
      : undefined;

    const courseEntity = prismaDiscipline.course
      ? CourseMapper.toDomain(prismaDiscipline.course)
      : undefined;

    const collaborationSpacesCount = prismaDiscipline._count
      ? prismaDiscipline._count.CollaborationSpaces
      : undefined;

    return Discipline.fromPersistence({
      id: prismaDiscipline.id,
      name: DisciplineName.create(prismaDiscipline.name),
      disciplineCode: prismaDiscipline.disciplineCode,
      courseId: Identifier.create(prismaDiscipline.courseId),
      course: courseEntity,
      assignedTo: Identifier.create(prismaDiscipline.assignedTo),
      responsibleProfessor: responsibleProfessorEntity,
      spacesCount: collaborationSpacesCount,
      createdAt: prismaDiscipline.createdAt,
      updatedAt: prismaDiscipline.updatedAt,
    });
  }

  public static toPersistence(
    discipline: Discipline,
  ): Omit<PrismaDiscipline, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name: discipline.name?.value,
      disciplineCode: discipline.disciplineCode,
      courseId: discipline.courseId?.value,
      assignedTo: discipline.assignedTo?.value,
    };
  }

  public static toPaginatedResponseDto(
    entities: Discipline[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedDisciplineResponseDto {
    const dto = new PaginatedDisciplineResponseDto(
      entities.map((entity) => this.toResponseDto(entity)),
      total,
      limit,
      page,
    );
    return dto;
  }

  public static toResponseDto(entity: Discipline): DisciplineResponseDto {
    return {
      ...entity,
      assignedTo: entity.assignedTo.value,
      courseId: entity.courseId.value,
      name: entity.name.value,
      course: entity.course
        ? CourseMapper.toBaseResponseDto(entity.course)
        : undefined,
      responsibleProfessor: entity.responsibleProfessor
        ? UserMapper.toBaseResponseDto(entity.responsibleProfessor)
        : undefined,
      collaborationSpacesCount: entity.spacesCount
        ? entity.spacesCount
        : undefined,
    };
  }

  public static toBaseResponseDto(entity: Discipline): DisciplineResponseDto {
    const dto = new DisciplineResponseDto();
    dto.id = entity.id;
    dto.name = entity.name.value;
    dto.disciplineCode = entity.disciplineCode;
    dto.courseId = entity.courseId.value;
    dto.assignedTo = entity.assignedTo.value;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
