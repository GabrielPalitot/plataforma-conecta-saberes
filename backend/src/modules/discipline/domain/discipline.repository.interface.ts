import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { Discipline } from './discipline.entity';
import { FindDisciplineParams } from '../discipline.service';

export abstract class IDisciplineRepository {
  abstract findById(id: string): Promise<Discipline | null>;
  abstract createDiscipline(data: Discipline): Promise<Discipline>;
  abstract findAll(): Promise<Discipline[]>;
  abstract findAndCountDisciplines(
    params: FindDisciplineParams,
  ): Promise<[Discipline[], number]>;
  abstract find(params: FindDisciplineParams): Promise<Discipline[]>;
  abstract findByDisciplineCode(
    disciplineCode: string,
  ): Promise<Discipline | null>;
  abstract findByAssignedTo(assignedTo: Identifier): Promise<Discipline[]>;
  abstract deleteById(id: string): Promise<void>;
  abstract updateDiscipline(discipline: Discipline): Promise<Discipline>;
}
