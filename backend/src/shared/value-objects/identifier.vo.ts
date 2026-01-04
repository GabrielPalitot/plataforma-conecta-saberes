import { DomainError } from '../errors/domain-error';

const UUID_V4_REGEX =
  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/;

export class Identifier {
  private readonly _value: string;
  private constructor(id: string) {
    this._value = id;
    Object.freeze(this);
  }

  public get value(): string {
    return this._value;
  }

  public equals(id: Identifier): boolean {
    return this._value === id.value;
  }

  public static create(id: string): Identifier {
    if (!id || id.trim().length === 0) {
      throw new DomainError('Identifier cannot be empty');
    }
    if (!UUID_V4_REGEX.test(id)) {
      throw new DomainError('Identifier must be a valid UUID');
    }
    return new Identifier(id);
  }
}
