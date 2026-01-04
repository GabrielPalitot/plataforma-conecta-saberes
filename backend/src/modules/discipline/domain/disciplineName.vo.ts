import { DomainError } from 'src/shared/errors/domain-error';

export class DisciplineName {
  private readonly _value: string;

  private constructor(name: string) {
    this._value = name;
    Object.freeze(this);
  }

  public get value(): string {
    return this._value;
  }

  public static create(name: string): DisciplineName {
    if (!name || name.trim().length === 0) {
      throw new DomainError('Discipline name cannot be empty');
    }
    if (name.length > 100) {
      throw new DomainError('Discipline name cannot exceed 100 characters');
    }
    const disciplineNameRegex = /^[a-zA-ZÀ-ÿ\s-]+$/;
    if (!disciplineNameRegex.test(name)) {
      throw new DomainError(
        'Discipline name can only contain letters, spaces, and hyphens',
      );
    }
    return new DisciplineName(name.trim());
  }
}
