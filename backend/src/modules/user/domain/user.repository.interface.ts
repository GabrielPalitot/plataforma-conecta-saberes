import { User, UserRole } from './user.entity';
import { Email } from './email.vo';
export interface FindUserParams {
  options?: OptionsUserBuild;
  paginated?: PaginatedUserOptions;
}

export interface OptionsUserBuild {
  userRoles?: UserRole[];
  search?: string;
  excludeSpaceId?: string;
}

export interface PaginatedUserOptions {
  page?: number;
  limit?: number;
}

export abstract class IUserRepository {
  abstract findByEmail(email: Email): Promise<User | null>;
  abstract findById(id: string): Promise<User | null>;
  abstract createUser(data: User): Promise<User>;
  abstract findAll(params?: FindUserParams): Promise<User[]>;
  abstract findAndCountUsers(params: FindUserParams): Promise<[User[], number]>;
  abstract saveUser(user: User): Promise<User>;
  abstract findByResetToken(token: string): Promise<User | null>;
  abstract findByActivationToken(token: string): Promise<User | null>;
}
