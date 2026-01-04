import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { FileStatus, Resource } from '../domain/resource.entity';
import { ResourceCategory } from '../domain/resource-category.entity';
import {
  FindResourceParams,
  IResourceRepository,
} from '../domain/resource.repository.interface';
import { ResourceMapper } from './resource.mapper';

@Injectable()
export class PrismaResourceRepository implements IResourceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(resource: Resource): Promise<Resource> {
    const data = ResourceMapper.toPersistence(resource);

    const created = await this.prisma.resource.create({
      data,
      include: { uploader: true, category: true },
    });

    return ResourceMapper.toDomain(created);
  }

  async findById(id: string): Promise<Resource | null> {
    const raw = await this.prisma.resource.findUnique({
      where: { id },
      include: { uploader: true, category: true },
    });

    if (!raw) return null;
    return ResourceMapper.toDomain(raw);
  }

  async findMany(params: FindResourceParams): Promise<Resource[]> {
    const where = this.constructWhereClauseForResource(params);

    const rawList = await this.prisma.resource.findMany({
      where,
      include: { uploader: true, category: true },
      orderBy: { createdAt: 'desc' },
    });
    return rawList.map((raw) => ResourceMapper.toDomain(raw));
  }

  private constructWhereClauseForResource(params: FindResourceParams) {
    const where: Prisma.ResourceWhereInput = {
      spaceId: params.spaceId,
    };

    if (params.status) {
      where.status = params.status;
    }

    if (params.categoryId === 'root') {
      where.categoryId = null;
    } else if (params.categoryId) {
      where.categoryId = params.categoryId;
    }

    if (params.search) {
      where.OR = [
        { originalName: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    return where;
  }

  async findResumeForResources(params: FindResourceParams): Promise<{
    totalResources: number;
    totalCategories: number;
    totalSizeUsed: number;
    totalPDFs: number;
    totalPending: number;
  }> {
    const resourceWhere = this.constructWhereClauseForResource(params);

    const categoryWhere: Prisma.ResourceCategoryWhereInput = {
      spaceId: params.spaceId,
    };

    if (params.search) {
      categoryWhere.name = { contains: params.search, mode: 'insensitive' };
    } else if (params.categoryId && params.categoryId !== 'root') {
      categoryWhere.id = 'non-existent';
    }

    const [
      totalResources,
      totalCategories,
      totalSizeUsed,
      totalPDFs,
      totalPending,
    ] = await this.prisma.$transaction([
      this.prisma.resource.count({ where: resourceWhere }),

      this.prisma.resourceCategory.count({
        where: categoryWhere,
      }),

      this.prisma.resource.aggregate({
        where: resourceWhere,
        _sum: { size: true },
      }),

      this.prisma.resource.count({
        where: {
          ...resourceWhere,
          mimeType: 'application/pdf',
        },
      }),

      this.prisma.resource.count({
        where: {
          spaceId: params.spaceId,
          status: FileStatus.PENDING,
        },
      }),
    ]);

    return {
      totalResources,
      totalCategories,
      totalSizeUsed: totalSizeUsed._sum.size || 0,
      totalPDFs,
      totalPending,
    };
  }

  async save(resource: Resource): Promise<Resource> {
    const data = ResourceMapper.toPersistence(resource);

    const updated = await this.prisma.resource.update({
      where: { id: resource.id },
      data: data,
      include: { uploader: true, category: true },
    });

    return ResourceMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.resource.delete({
      where: { id },
    });
  }

  async createCategory(category: ResourceCategory): Promise<ResourceCategory> {
    const data = ResourceMapper.toCategoryPersistence(category);

    const created = await this.prisma.resourceCategory.create({
      data,
    });

    return ResourceMapper.toCategoryDomain(created);
  }

  async findCategoriesBySpaceId(spaceId: string): Promise<ResourceCategory[]> {
    const rawList = await this.prisma.resourceCategory.findMany({
      where: { spaceId },
      include: {
        _count: {
          select: {
            resources: {
              where: {
                status: FileStatus.APPROVED,
              },
            },
          },
        },
      },
      orderBy: { name: 'asc' },
    });

    return rawList.map((raw) => ResourceMapper.toCategoryDomain(raw));
  }

  async findCategoryById(id: string): Promise<ResourceCategory | null> {
    const raw = await this.prisma.resourceCategory.findUnique({
      where: { id },
    });

    if (!raw) return null;
    return ResourceMapper.toCategoryDomain(raw);
  }

  async deleteCategory(id: string): Promise<void> {
    await this.prisma.resourceCategory.delete({
      where: { id },
    });
  }

  async updateCategory(category: ResourceCategory): Promise<ResourceCategory> {
    const data = ResourceMapper.toCategoryPersistence(category);

    const updated = await this.prisma.resourceCategory.update({
      where: { id: category.id },
      data: data,
    });

    return ResourceMapper.toCategoryDomain(updated);
  }
}
