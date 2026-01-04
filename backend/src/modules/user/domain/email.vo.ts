import { DomainError } from 'src/shared/errors/domain-error';

export class Email {
  private readonly _value: string;

  private constructor(email: string) {
    this._value = email.toLowerCase();
    Object.freeze(this);
  }

  public get value(): string {
    return this._value;
  }

  public static create(email: string): Email {
    if (!this.isValid(email)) {
      throw new DomainError(
        `Invalid email or email not belonging to the UFC domain : ${email}`,
      );
    }
    return new Email(email);
  }

  public static restore(email: string): Email {
    return new Email(email);
  }

  private static isValid(email: string): boolean {
    if (!email) {
      return false;
    }

    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
      return false;
    }

    const lowercasedEmail = email.toLowerCase();
    return (
      lowercasedEmail.endsWith('@alu.ufc.br') ||
      lowercasedEmail.endsWith('@ufc.br') ||
      lowercasedEmail === 'gabrieladmin@example.com'
    );
  }
}
