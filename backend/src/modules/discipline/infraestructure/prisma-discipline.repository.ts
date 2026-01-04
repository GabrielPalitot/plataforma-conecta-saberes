import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { Discipline } from '../domain/discipline.entity';
import { IDisciplineRepository } from '../domain/discipline.repository.interface';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { DisciplineMapper } from './discipline.mapper';
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FindDisciplineParams } from '../discipline.service';

@Injectable()
export class PrismaDisciplineRepository implements IDisciplineRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAndCountDisciplines(
    params: FindDisciplineParams,
  ): Promise<[Discipline[], number]> {
    const whereClause: Prisma.DisciplinesWhereInput = {};
    const includeClause: Prisma.DisciplinesInclude = {
      _count: {
        select: { CollaborationSpaces: true },
      },
    };
    const { page = 1, limit = 10, search, ...restOptions } = params;
    const skip = (page - 1) * limit;

    if (restOptions.courseId) {
      whereClause.courseId = restOptions.courseId;
    }
    if (restOptions.assignedTo) {
      whereClause.assignedTo = restOptions.assignedTo;
    }
    if (restOptions.includeCourse) {
      includeClause.course = true;
    }
    if (restOptions.includedAssignedTo) {
      includeClause.responsibleProfessor = true;
    }

    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { disciplineCode: { contains: search, mode: 'insensitive' } },
      ];
    }
    const [prismaDisciplines, totalCount] = await this.prisma.$transaction([
      this.prisma.disciplines.findMany({
        where: whereClause,
        include: includeClause,
        skip,
        take: limit,
      }),
      this.prisma.disciplines.count({ where: whereClause }),
    ]);

    const disciplines = prismaDisciplines.map((discipline) =>
      DisciplineMapper.toDomain(discipline),
    );
    return [disciplines, totalCount];
  }

  async findById(id: string): Promise<Discipline | null> {
    const prismaDiscipline = await this.prisma.disciplines.findUnique({
      where: { id },
      include: { course: true, responsibleProfessor: true },
    });
    if (!prismaDiscipline) {
      return null;
    }
    return DisciplineMapper.toDomain(prismaDiscipline);
  }
  async createDiscipline(data: Discipline): Promise<Discipline> {
    const disciplineData = DisciplineMapper.toPersistence(data);
    const prismaDiscipline = await this.prisma.disciplines.create({
      data: disciplineData,
    });
    return DisciplineMapper.toDomain(prismaDiscipline);
  }
  async findAll(): Promise<Discipline[]> {
    const prismaDisciplines = await this.prisma.disciplines.findMany();
    return prismaDisciplines.map((discipline) =>
      DisciplineMapper.toDomain(discipline),
    );
  }
  async findByDisciplineCode(
    disciplineCode: string,
  ): Promise<Discipline | null> {
    const prismaDiscipline = await this.prisma.disciplines.findUnique({
      where: { disciplineCode: disciplineCode },
    });
    if (!prismaDiscipline) {
      return null;
    }
    return DisciplineMapper.toDomain(prismaDiscipline);
  }
  async findByAssignedTo(assignedTo: Identifier): Promise<Discipline[]> {
    const prismaDisciplines = await this.prisma.disciplines.findMany({
      where: { assignedTo: assignedTo.value },
    });
    return prismaDisciplines.map((discipline) =>
      DisciplineMapper.toDomain(discipline),
    );
  }
  async deleteById(id: string): Promise<void> {
    await this.prisma.disciplines.delete({ where: { id } });
  }
  async updateDiscipline(discipline: Discipline): Promise<Discipline> {
    const disciplineData = DisciplineMapper.toPersistence(discipline);
    const prismaDiscipline = await this.prisma.disciplines.update({
      where: { id: discipline.id },
      data: disciplineData,
    });
    return DisciplineMapper.toDomain(prismaDiscipline);
  }
  async find(options: FindDisciplineParams): Promise<Discipline[]> {
    const [disciplines] = await this.findAndCountDisciplines(options);
    return disciplines;
  }
}
