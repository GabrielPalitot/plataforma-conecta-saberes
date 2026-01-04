import { User } from 'src/modules/user/domain/user.entity';
import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { ResourceCategory } from './resource-category.entity';

export enum FileStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

interface ResourceProps {
  id?: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  status: FileStatus;
  spaceId: Identifier;
  uploaderId: Identifier;
  categoryId?: Identifier;

  uploader?: User;
  category?: ResourceCategory;

  createdAt?: Date;
  updatedAt?: Date;
}

export class Resource {
  readonly id: string;
  readonly filename: string;
  readonly originalName: string;
  readonly mimeType: string;
  readonly size: number;
  readonly url: string;
  readonly status: FileStatus;
  readonly spaceId: Identifier;
  readonly uploaderId: Identifier;
  readonly categoryId?: Identifier;

  readonly uploader?: User;
  readonly category?: ResourceCategory;

  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: ResourceProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    url: string;
    spaceId: Identifier;
    uploaderId: Identifier;
    status?: FileStatus;
    categoryId?: Identifier;
  }): Resource {
    if (!params.filename) throw new DomainError('Filename is required');
    if (!params.originalName)
      throw new DomainError('Original name is required');
    if (!params.mimeType) throw new DomainError('MIME type is required');
    if (!params.size) throw new DomainError('Size is required');
    if (!params.url) throw new DomainError('URL is required');
    if (!params.spaceId) throw new DomainError('Space ID is required');
    if (!params.uploaderId) throw new DomainError('Uploader ID is required');

    if (params.size <= 0)
      throw new DomainError('File size must be greater than 0');

    return new Resource({
      ...params,
      status: params.status ?? FileStatus.PENDING,
    });
  }

  public approve(): Resource {
    if (this.status === FileStatus.APPROVED) {
      return this;
    }
    return new Resource({
      ...this,
      status: FileStatus.APPROVED,
      updatedAt: new Date(),
    });
  }

  public reject(): Resource {
    return new Resource({
      ...this,
      status: FileStatus.REJECTED,
      updatedAt: new Date(),
    });
  }

  public moveToCategory(newCategoryId: Identifier | null): Resource {
    return new Resource({
      ...this,
      categoryId: newCategoryId ?? undefined,
      updatedAt: new Date(),
    });
  }

  public isPending(): boolean {
    return this.status === FileStatus.PENDING;
  }

  public isApproved(): boolean {
    return this.status === FileStatus.APPROVED;
  }

  public isReproved(): boolean {
    return this.status === FileStatus.REJECTED;
  }

  public updateDetails(params: {
    originalName?: string;
    status?: FileStatus;
  }): Resource {
    return new Resource({
      ...this,
      ...params,
      updatedAt: new Date(),
    });
  }

  public static fromPersistence(props: ResourceProps): Resource {
    return new Resource(props);
  }
}
