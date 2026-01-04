import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { IDisciplineRepository } from './domain/discipline.repository.interface';
import { Discipline } from './domain/discipline.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { DisciplineName } from './domain/disciplineName.vo';
import { UsersService } from '../user/user.service';
import { CourseService } from '../course/course.service';

export interface DisciplineCreateParams {
  name: string;
  disciplineCode: string;
  courseId: string;
  assignedTo: string;
}

export interface DisciplineUpdateParams {
  id: string;
  name?: string;
  disciplineCode?: string;
  assignedTo?: string;
  courseId?: string;
}

export interface FindDisciplineParams {
  courseId?: string;
  assignedTo?: string;
  includeCourse?: boolean;
  includedAssignedTo?: boolean;
  page?: number;
  limit?: number;
  search?: string;
}

@Injectable()
export class DisciplineService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    private readonly usersService: UsersService,
    @Inject(forwardRef(() => CourseService))
    private readonly courseService: CourseService,
    @Inject(IDisciplineRepository)
    private readonly disciplineRepository: IDisciplineRepository,
  ) {}

  async find(query: FindDisciplineParams): Promise<Discipline[]> {
    this.logger.log(
      'FINDING DISCIPLINES WITH FILTERS: ' + JSON.stringify(query),
      DisciplineService.name,
    );
    const disciplines = await this.disciplineRepository.find(query);
    return disciplines;
  }

  async findPaginated(query: FindDisciplineParams): Promise<{
    disciplines: Discipline[];
    total: number;
    page: number;
    limit: number;
  }> {
    this.logger.log(
      'FINDING PAGINATED DISCIPLINES WITH FILTERS: ' + JSON.stringify(query),
      DisciplineService.name,
    );
    const { page = 1, limit = 10 } = query;
    const [disciplines, total] =
      await this.disciplineRepository.findAndCountDisciplines(query);
    this.logger.log(
      `FOUND ${total} DISCIPLINES - PAGE ${page} - LIMIT ${limit}`,
      DisciplineService.name,
    );
    return { disciplines, total, page, limit };
  }

  async findById(id: string): Promise<Discipline> {
    this.logger.log('FINDING DISCIPLINE BY ID: ' + id, DisciplineService.name);
    const discipline = await this.disciplineRepository.findById(id);
    if (!discipline) {
      throw new NotFoundException(
        'Discipline with given ID ' + id + ' does not exist',
      );
    }
    return discipline;
  }

  async updateDiscipline(params: DisciplineUpdateParams) {
    this.logger.log('DISCIPLINE UPDATE INITIATED', DisciplineService.name);
    let disciplineToModify = await this.disciplineRepository.findById(
      params.id,
    );
    if (!disciplineToModify) {
      throw new NotFoundException(
        'Discipline with given ID ' + params.id + ' does not exist',
      );
    }
    if (params.assignedTo) {
      const assignedToVo = Identifier.create(params.assignedTo);
      await this.usersService.findById(assignedToVo.value);
      disciplineToModify = disciplineToModify.changeAssignedTo(assignedToVo);
    }

    if (params.courseId) {
      const courseIdVo = Identifier.create(params.courseId);
      await this.courseService.findById(courseIdVo.value);
      disciplineToModify = disciplineToModify.changeCourseId(courseIdVo);
    }

    if (params.name) {
      const disciplineNameVo = DisciplineName.create(params.name);
      disciplineToModify = disciplineToModify.changeName(disciplineNameVo);
    }

    if (params.disciplineCode) {
      const disciplineCodeExists =
        await this.disciplineRepository.findByDisciplineCode(
          params.disciplineCode,
        );
      if (
        disciplineCodeExists &&
        disciplineCodeExists.id !== disciplineToModify.id
      ) {
        throw new ConflictException(
          'Discipline with given code ' +
            params.disciplineCode +
            ' already exists',
        );
      }
      disciplineToModify = disciplineToModify.changeDisciplineCode(
        params.disciplineCode,
      );
    }
    await this.disciplineRepository.updateDiscipline(disciplineToModify);
    this.logger.log('DISCIPLINE UPDATE FINISHED', DisciplineService.name);
    return disciplineToModify;
  }

  async createDiscipline(params: DisciplineCreateParams): Promise<Discipline> {
    this.logger.log('DISCIPLINE CREATION INITIATED', DisciplineService.name);
    const assignedToVo = Identifier.create(params.assignedTo);
    const courseIdVo = Identifier.create(params.courseId);
    const disciplineNameVo = DisciplineName.create(params.name);

    await this.usersService.findById(assignedToVo.value);
    await this.courseService.findById(courseIdVo.value);

    const disciplineCodeExists =
      await this.disciplineRepository.findByDisciplineCode(
        params.disciplineCode,
      );
    if (disciplineCodeExists) {
      throw new ConflictException(
        'Discipline with given code ' +
          params.disciplineCode +
          ' already exists',
      );
    }
    const disciplineEntity = Discipline.create({
      ...params,
      name: disciplineNameVo,
      assignedTo: assignedToVo,
      courseId: courseIdVo,
    });
    const disciplineCreated =
      this.disciplineRepository.createDiscipline(disciplineEntity);
    this.logger.log('DISCIPLINE CREATION FINISHED', DisciplineService.name);
    return disciplineCreated;
  }

  async deleteDisciplineById(id: string): Promise<void> {
    this.logger.log('DISCIPLINE DELETE INITIATED', DisciplineService.name);
    const disciplineToDelete = await this.disciplineRepository.findById(id);
    if (!disciplineToDelete) {
      throw new NotFoundException(
        'Discipline with given ID ' + id + ' does not exist',
      );
    }
    await this.disciplineRepository.deleteById(id);
    this.logger.log('DISCIPLINE DELETE FINISHED', DisciplineService.name);
  }
}
