import {
  Resource as PrismaResource,
  User as PrismaUser,
  ResourceCategory as PrismaResourceCategory,
} from '@prisma/client';
import { UserMapper } from 'src/modules/user/infraestructure/user.mapper';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { FileStatus, Resource } from '../domain/resource.entity';
import { ResourceCategory } from '../domain/resource-category.entity';
import {
  CategoryResponseDto,
  ResourceResponseDto,
} from '../presentation/resource.schema';

type PrismaResourceWithRelations = PrismaResource & {
  uploader?: PrismaUser;
  category?: PrismaResourceCategory | null;
};

type PrismaCategoryWithCount = PrismaResourceCategory & {
  _count?: {
    resources: number;
  };
};

export class ResourceMapper {
  public static toDomain(resource: PrismaResourceWithRelations): Resource {
    const uploader = resource.uploader
      ? UserMapper.toDomain(resource.uploader)
      : undefined;
    const category = resource.category
      ? this.toCategoryDomain(resource.category)
      : undefined;

    return Resource.fromPersistence({
      id: resource.id,
      filename: resource.filename,
      originalName: resource.originalName,
      mimeType: resource.mimeType,
      size: resource.size,
      url: resource.url,
      status: resource.status as FileStatus,
      spaceId: Identifier.create(resource.spaceId),
      uploaderId: Identifier.create(resource.uploaderId),
      categoryId: resource.categoryId
        ? Identifier.create(resource.categoryId)
        : undefined,
      createdAt: resource.createdAt,
      updatedAt: resource.updatedAt,
      uploader,
      category,
    });
  }

  public static toPersistence(
    entity: Resource,
  ): Omit<PrismaResource, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      filename: entity.filename,
      originalName: entity.originalName,
      mimeType: entity.mimeType,
      size: entity.size,
      url: entity.url,
      status: entity.status,
      spaceId: entity.spaceId.value,
      uploaderId: entity.uploaderId.value,
      categoryId: entity.categoryId?.value || null,
    };
  }

  public static toCategoryDomain(
    resourceCategory: PrismaCategoryWithCount,
  ): ResourceCategory {
    const resourceCount = resourceCategory._count
      ? resourceCategory._count.resources
      : undefined;
    return ResourceCategory.fromPersistence({
      id: resourceCategory.id,
      name: resourceCategory.name,
      spaceId: Identifier.create(resourceCategory.spaceId),
      resourceCount,
      createdAt: resourceCategory.createdAt,
      updatedAt: resourceCategory.updatedAt,
    });
  }

  public static toCategoryPersistence(
    entity: ResourceCategory,
  ): Omit<PrismaResourceCategory, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name: entity.name,
      spaceId: entity.spaceId.value,
    };
  }

  public static toResponseDto(entity: Resource): ResourceResponseDto {
    const dto = new ResourceResponseDto();
    dto.id = entity.id;
    dto.name = entity.filename;
    dto.originalName = entity.originalName;
    dto.mimeType = entity.mimeType;
    dto.size = entity.size;
    dto.url = entity.url;
    dto.status = entity.status;
    dto.spaceId = entity.spaceId.value;
    dto.uploaderId = entity.uploaderId.value;
    dto.categoryId = entity.categoryId?.value;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;

    if (entity.uploader) {
      dto.uploader = UserMapper.toBaseResponseDto(entity.uploader);
    }

    if (entity.category) {
      dto.category = this.toCategoryResponseDto(entity.category);
    }

    return dto;
  }

  public static toCategoryResponseDto(
    entity: ResourceCategory,
  ): CategoryResponseDto {
    const dto = new CategoryResponseDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.spaceId = entity.spaceId.value;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    dto.resourceCount = entity.resourceCount || 0;
    return dto;
  }
}
