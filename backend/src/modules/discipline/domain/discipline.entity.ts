import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { DisciplineName } from './disciplineName.vo';
import { User } from 'src/modules/user/domain/user.entity';
import { Course } from 'src/modules/course/domain/course.entity';

interface DisciplineProps {
  id?: string;
  name: DisciplineName;
  disciplineCode: string;
  courseId: Identifier;
  course?: Course;
  assignedTo: Identifier;
  responsibleProfessor?: User;
  spacesCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Discipline {
  readonly id: string;
  readonly name: DisciplineName;
  readonly disciplineCode: string;
  readonly courseId: Identifier;
  readonly course?: Course;
  readonly assignedTo: Identifier;
  readonly responsibleProfessor?: User;
  readonly spacesCount?: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: DisciplineProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    name: DisciplineName;
    disciplineCode: string;
    courseId: Identifier;
    assignedTo: Identifier;
  }): Discipline {
    if (!params.name) throw new DomainError('Name is required');
    if (!params.disciplineCode)
      throw new DomainError('Discipline code is required');
    if (!params.courseId) throw new DomainError('Course ID is required');
    if (!params.assignedTo) throw new DomainError('Assigned To is required');

    return new Discipline({
      name: params.name,
      disciplineCode: params.disciplineCode,
      courseId: params.courseId,
      assignedTo: params.assignedTo,
    });
  }

  public changeName(newName: DisciplineName): Discipline {
    if (!newName) throw new DomainError('Name is required');
    return new Discipline({
      ...this,
      name: newName,
      updatedAt: new Date(),
    });
  }

  public changeDisciplineCode(newDisciplineCode: string): Discipline {
    if (!newDisciplineCode)
      throw new DomainError('Discipline code is required');
    return new Discipline({
      ...this,
      disciplineCode: newDisciplineCode,
      updatedAt: new Date(),
    });
  }

  public changeCourseId(newCourseId: Identifier): Discipline {
    if (!newCourseId) throw new DomainError('Course ID is required');
    return new Discipline({
      ...this,
      courseId: newCourseId,
      updatedAt: new Date(),
    });
  }

  public changeAssignedTo(newAssignedTo: Identifier): Discipline {
    if (!newAssignedTo) throw new DomainError('Assigned To is required');
    return new Discipline({
      ...this,
      assignedTo: newAssignedTo,
      updatedAt: new Date(),
    });
  }

  public static fromPersistence(props: DisciplineProps): Discipline {
    return new Discipline(props);
  }
}
