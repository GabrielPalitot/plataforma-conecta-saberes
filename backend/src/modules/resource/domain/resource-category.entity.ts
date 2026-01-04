import { DomainError } from 'src/shared/errors/domain-error';
import { Identifier } from 'src/shared/value-objects/identifier.vo';

interface ResourceCategoryProps {
  id?: string;
  name: string;
  spaceId: Identifier;
  resourceCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class ResourceCategory {
  readonly id: string;
  readonly name: string;
  readonly spaceId: Identifier;
  readonly resourceCount?: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  private constructor(props: ResourceCategoryProps) {
    Object.assign(this, props);
  }

  public static create(params: {
    name: string;
    spaceId: Identifier;
  }): ResourceCategory {
    if (!params.name || params.name.trim().length === 0) {
      throw new DomainError('Category name is required');
    }
    if (params.name.length > 50) {
      throw new DomainError('Category name cannot exceed 50 characters');
    }
    if (!params.spaceId) {
      throw new DomainError('Space ID is required');
    }

    return new ResourceCategory({
      name: params.name.trim(),
      spaceId: params.spaceId,
    });
  }

  public rename(newName: string): ResourceCategory {
    if (!newName || newName.trim().length === 0) {
      throw new DomainError('Category name is required');
    }
    if (newName.length > 50) {
      throw new DomainError('Category name cannot exceed 50 characters');
    }

    return new ResourceCategory({
      ...this,
      name: newName.trim(),
      updatedAt: new Date(),
    });
  }

  public static fromPersistence(
    props: ResourceCategoryProps,
  ): ResourceCategory {
    return new ResourceCategory(props);
  }
}
