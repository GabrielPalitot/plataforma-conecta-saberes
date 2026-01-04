import { DomainError } from 'src/shared/errors/domain-error';

export class CourseName {
  private readonly _value: string;

  private constructor(name: string) {
    this._value = name;
    Object.freeze(this);
  }

  public get value(): string {
    return this._value;
  }

  public static create(name: string): CourseName {
    if (!name || name.trim().length === 0) {
      throw new DomainError('Course name cannot be empty');
    }
    if (name.length > 100) {
      throw new DomainError('Course name cannot exceed 100 characters');
    }
    const courseNameRegex = /^[a-zA-ZÀ-ÿ\s-]+$/;
    if (!courseNameRegex.test(name)) {
      throw new DomainError(
        'Course name can only contain letters, spaces, and hyphens',
      );
    }
    return new CourseName(name.trim());
  }
}
