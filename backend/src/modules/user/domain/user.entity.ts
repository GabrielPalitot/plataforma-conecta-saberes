import { Email } from './email.vo';
import { DomainError } from 'src/shared/errors/domain-error';

export enum UserRole {
  STUDENT = 'STUDENT',
  PROFESSOR = 'PROFESSOR',
  ADMIN = 'ADMIN',
}

interface UserProps {
  id?: string;
  name: string;
  email: Email;
  registration?: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  resetPasswordToken?: string | null;
  resetPasswordExpires?: Date | null;
  emailVerifiedAt?: Date | null;
  activationToken?: string | null;

  _password: string;
  _role: UserRole;
}

export class User {
  readonly id: string;
  readonly name: string;
  readonly email: Email;
  readonly registration?: number;
  readonly isActive: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly resetPasswordToken?: string | null;
  readonly resetPasswordExpires?: Date | null;
  readonly emailVerifiedAt?: Date | null;
  readonly activationToken?: string | null;

  private _password: string;
  private _role: UserRole;

  private constructor(props: UserProps) {
    Object.assign(this, props);
  }

  public get role(): UserRole {
    return this._role;
  }

  public get password(): string {
    return this._password;
  }

  public static create(params: {
    name: string;
    email: Email;
    registration?: number;
    userRole?: UserRole;
    hashedPassword: string;
    activationToken?: string;
  }): User {
    if (!params.name) throw new DomainError('Name is required');
    if (!params.email) throw new DomainError('Email is required');
    if (!params.hashedPassword) throw new DomainError('Password is required');
    if (!params.userRole) {
      params.userRole = UserRole.STUDENT;
    }
    if (params.userRole === UserRole.ADMIN) {
      throw new DomainError('Cannot create user with ADMIN role');
    }
    if (params.userRole === UserRole.STUDENT && !params.registration) {
      throw new DomainError(
        'Registration number is required for student users',
      );
    }
    return new User({
      name: params.name,
      email: params.email,
      registration: params.registration,
      isActive: true,
      activationToken: params.activationToken,
      _password: params.hashedPassword,
      _role: params.userRole,
    });
  }

  public setResetToken(token: string, expires: Date): User {
    return new User({
      ...this,
      resetPasswordToken: token,
      resetPasswordExpires: expires,
      updatedAt: new Date(),
      emailVerifiedAt: this.emailVerifiedAt,
      _password: this._password,
      _role: this._role,
    });
  }

  public updatePassword(hashedPassword: string): User {
    return new User({
      ...this,
      resetPasswordToken: null,
      resetPasswordExpires: null,
      updatedAt: new Date(),
      emailVerifiedAt: this.emailVerifiedAt,
      _password: hashedPassword,
      _role: this._role,
    });
  }

  public activate(): User {
    if (this.isActive) {
      return this;
    }
    return new User({
      ...this,
      isActive: true,
      updatedAt: new Date(),
      emailVerifiedAt: this.emailVerifiedAt,
      _password: this._password,
      _role: this._role,
    });
  }

  public deactivate(): User {
    if (!this.isActive) {
      throw new DomainError('User is already inactive');
    }
    return new User({
      id: this.id,
      name: this.name,
      email: this.email,
      registration: this.registration,
      isActive: false,
      emailVerifiedAt: this.emailVerifiedAt,
      _password: this._password,
      _role: this._role,
    });
  }

  public changeRole(newRole: UserRole): User {
    if (newRole === UserRole.ADMIN) {
      throw new DomainError('Cannot change user role to ADMIN');
    }
    if (this._role === newRole) {
      throw new DomainError('User already has this role');
    }
    return new User({
      id: this.id,
      name: this.name,
      email: this.email,
      registration: this.registration,
      isActive: this.isActive,
      emailVerifiedAt: this.emailVerifiedAt,
      _password: this._password,
      _role: newRole,
    });
  }

  public confirmEmail(): User {
    return new User({
      ...this,
      emailVerifiedAt: new Date(),
      activationToken: null,
      _password: this._password,
      _role: this._role,
    });
  }

  public changeName(name: string): User {
    return new User({
      ...this,
      name,
      updatedAt: new Date(),
      _password: this._password,
      _role: this._role,
    });
  }

  public isEmailVerified(): boolean {
    return !!this.emailVerifiedAt;
  }

  public static fromPersistence(data: UserProps): User {
    return new User(data);
  }
}
