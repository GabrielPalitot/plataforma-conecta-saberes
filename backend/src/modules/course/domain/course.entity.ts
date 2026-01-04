import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { CourseName } from './courseName.vo';
import { DomainError } from 'src/shared/errors/domain-error';
import { Discipline } from 'src/modules/discipline/domain/discipline.entity';
import { User } from 'src/modules/user/domain/user.entity';

interface CourseProps {
  id?: string;
  name: CourseName;
  creatorId: Identifier;
  creator?: User;
  disciplines?: Discipline[];
  courseCode?: string;
  disciplinesCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Course {
  readonly id: string;
  readonly name: CourseName;
  readonly creatorId: Identifier;
  readonly creator?: User;
  readonly disciplines?: Discipline[];
  readonly courseCode?: string;
  readonly disciplinesCount?: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: CourseProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    name: CourseName;
    creatorId: Identifier;
    courseCode?: string;
  }): Course {
    if (!params.name) throw new DomainError('Name is required');
    if (!params.creatorId) throw new DomainError('Creator ID is required');

    return new Course({
      name: params.name,
      creatorId: params.creatorId,
      courseCode: params.courseCode,
    });
  }

  public changeName(newName: CourseName): Course {
    if (!newName) throw new DomainError('Name is required');
    return new Course({
      ...this,
      name: newName,
      updatedAt: new Date(),
    });
  }

  public changeCourseCode(newCourseCode: string | undefined): Course {
    return new Course({
      ...this,
      courseCode: newCourseCode,
      updatedAt: new Date(),
    });
  }

  public static fromPersistence(props: CourseProps): Course {
    return new Course(props);
  }
}
