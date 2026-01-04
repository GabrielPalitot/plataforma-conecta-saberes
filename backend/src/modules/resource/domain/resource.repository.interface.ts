import { ResourceCategory } from './resource-category.entity';
import { FileStatus, Resource } from './resource.entity';

export interface FindResourceParams {
  spaceId: string;
  categoryId?: string;
  status?: FileStatus;
  search?: string;
}

export interface FindResourcesResponse {
  resources: Resource[];
  totalResume: {
    totalResources: number;
    totalCategories: number;
    totalSizeUsed: number;
    totalPDFs: number;
    totalPending: number;
  };
}

export abstract class IResourceRepository {
  abstract create(resource: Resource): Promise<Resource>;
  abstract findById(id: string): Promise<Resource | null>;
  abstract findMany(params: FindResourceParams): Promise<Resource[]>;
  abstract save(resource: Resource): Promise<Resource>;
  abstract delete(id: string): Promise<void>;

  abstract findResumeForResources(params: FindResourceParams): Promise<{
    totalResources: number;
    totalCategories: number;
    totalSizeUsed: number;
    totalPDFs: number;
    totalPending: number;
  }>;

  abstract createCategory(
    category: ResourceCategory,
  ): Promise<ResourceCategory>;
  abstract findCategoriesBySpaceId(
    spaceId: string,
  ): Promise<ResourceCategory[]>;
  abstract findCategoryById(id: string): Promise<ResourceCategory | null>;
  abstract deleteCategory(id: string): Promise<void>;
  abstract updateCategory(
    category: ResourceCategory,
  ): Promise<ResourceCategory>;
}
