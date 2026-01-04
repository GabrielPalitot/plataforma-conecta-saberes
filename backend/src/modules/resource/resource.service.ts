import {
  BadRequestException,
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import {
  FindResourceParams,
  FindResourcesResponse,
  IResourceRepository,
} from './domain/resource.repository.interface';
import {
  IStorageProvider,
  UploadFileParams,
} from 'src/infra/adapters/storage/storage.interface';
import { SpaceMemberService } from '../spaceMember/spaceMember.service';
import { FileStatus, Resource } from './domain/resource.entity';
import { SpaceMemberRole } from '../spaceMember/domain/spaceMember.entity';
import { Identifier } from 'src/shared/value-objects/identifier.vo';
import { ResourceCategory } from './domain/resource-category.entity';
import { UserRole } from '../user/domain/user.entity';

export interface UploadParams {
  file: Express.Multer.File;
  spaceId: string;
  userId: string;
  categoryId?: string;
}

export interface UpdateCategoryParams {
  name: string;
}

export interface UpdateResourceParams {
  originalName?: string;
  status?: FileStatus;
}

@Injectable()
export class ResourceService {
  constructor(
    @Inject(ILogger) private readonly logger: ILogger,
    @Inject(IResourceRepository)
    private readonly resourceRepository: IResourceRepository,
    @Inject(IStorageProvider)
    private readonly storageProvider: IStorageProvider,
    @Inject(forwardRef(() => SpaceMemberService))
    private readonly spaceMemberService: SpaceMemberService,
  ) {}

  async uploadFile(params: UploadParams): Promise<Resource> {
    this.logger.log(
      `Starting file upload for space ${params.spaceId}`,
      ResourceService.name,
    );
    console.log(params.userId);
    console.log(params.spaceId);
    const member = await this.spaceMemberService.findMemberInSpace(
      params.spaceId,
      params.userId,
    );

    if (params.categoryId) {
      const category = await this.resourceRepository.findCategoryById(
        params.categoryId,
      );
      if (!category || category.spaceId.value !== params.spaceId) {
        throw new BadRequestException('Invalid Category for this Space');
      }
    }

    const isAuthority =
      member.spaceRole === SpaceMemberRole.OWNER ||
      member.spaceRole === SpaceMemberRole.MODERATOR;

    const initialStatus = isAuthority
      ? FileStatus.APPROVED
      : FileStatus.PENDING;

    const uploadParams: UploadFileParams = { file: params.file };
    const { url, key } = await this.storageProvider.save(uploadParams);

    const resourceEntity = Resource.create({
      filename: key,
      originalName: params.file.originalname,
      mimeType: params.file.mimetype,
      size: params.file.size,
      url: url,
      spaceId: Identifier.create(params.spaceId),
      uploaderId: Identifier.create(params.userId),
      status: initialStatus,
      categoryId: params.categoryId
        ? Identifier.create(params.categoryId)
        : undefined,
    });

    const savedResource = await this.resourceRepository.create(resourceEntity);

    this.logger.log(
      `File uploaded successfully. ID: ${savedResource.id}, Status: ${initialStatus}`,
      ResourceService.name,
    );

    return savedResource;
  }

  async findResources(
    params: FindResourceParams,
  ): Promise<FindResourcesResponse> {
    const totalResume =
      await this.resourceRepository.findResumeForResources(params);

    const resources = await this.resourceRepository.findMany(params);

    return {
      resources,
      totalResume,
    };
  }

  async findResourceById(resourceId: string): Promise<Resource> {
    const resource = await this.resourceRepository.findById(resourceId);
    if (!resource) {
      throw new BadRequestException('Resource not found');
    }
    return resource;
  }

  async approveResource(
    resourceId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<Resource> {
    const resource = await this.findResourceById(resourceId);
    await this.checkPermission(resource.spaceId.value, currentUser, true);

    const approvedResource = resource.approve();

    return this.resourceRepository.save(approvedResource);
  }

  async rejectResource(
    resourceId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    const resource = await this.findResourceById(resourceId);
    await this.checkPermission(resource.spaceId.value, currentUser, true);
    const rejectedResource = resource.reject();
    await this.resourceRepository.save(rejectedResource);
  }

  async deleteResource(
    resourceId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    const resource = await this.findResourceById(resourceId);

    const isUploader = resource.uploaderId.value === currentUser.id;
    const isAuthority = await this.spaceMemberService.isAuthorityInSpace(
      resource.spaceId.value,
      currentUser,
    );

    if (!isAuthority && !isUploader) {
      throw new ForbiddenException(
        'You do not have permission to delete this file',
      );
    }

    await this.storageProvider.delete(resource.filename);
    await this.resourceRepository.delete(resource.id);
  }

  async createCategory(
    name: string,
    spaceId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<ResourceCategory> {
    await this.checkPermission(spaceId, currentUser, true);

    const category = ResourceCategory.create({
      name: name,
      spaceId: Identifier.create(spaceId),
    });

    return this.resourceRepository.createCategory(category);
  }

  async listCategories(spaceId: string): Promise<ResourceCategory[]> {
    return this.resourceRepository.findCategoriesBySpaceId(spaceId);
  }

  async deleteCategory(
    categoryId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<void> {
    const category = await this.resourceRepository.findCategoryById(categoryId);
    if (!category) throw new NotFoundException('Category not found');

    await this.checkPermission(category.spaceId.value, currentUser, true);

    await this.resourceRepository.deleteCategory(categoryId);
  }

  async findCategoryById(categoryId: string): Promise<ResourceCategory> {
    const category = await this.resourceRepository.findCategoryById(categoryId);
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  async updateResourceCategory(
    resourceId: string,
    categoryId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<Resource> {
    const resource = await this.findResourceById(resourceId);
    await this.checkPermission(resource.spaceId.value, currentUser, true);

    const finalCategoryId = categoryId === 'root' ? null : categoryId;

    if (finalCategoryId) {
      await this.findCategoryById(finalCategoryId);
    }

    const updatedResource = resource.moveToCategory(
      finalCategoryId ? Identifier.create(finalCategoryId) : null,
    );

    return this.resourceRepository.save(updatedResource);
  }

  async updateCategory(
    categoryId: string,
    data: UpdateCategoryParams,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<ResourceCategory> {
    const category = await this.findCategoryById(categoryId);

    await this.checkPermission(category.spaceId.value, currentUser, true);

    const updatedCategory = category.rename(data.name);

    return this.resourceRepository.updateCategory(updatedCategory);
  }

  async updateResourceDetails(
    resourceId: string,
    params: UpdateResourceParams,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<Resource> {
    const resource = await this.findResourceById(resourceId);
    await this.checkPermission(resource.spaceId.value, currentUser, true);

    const isUploader = resource.uploaderId.value === currentUser.id;
    const isAuthority = await this.spaceMemberService.isAuthorityInSpace(
      resource.spaceId.value,
      currentUser,
    );

    if (!isAuthority && !isUploader) {
      throw new ForbiddenException(
        'You do not have permission to update this file',
      );
    }

    if (params.status && !isAuthority) {
      throw new ForbiddenException('Only moderators can change status');
    }

    const updatedResource = resource.updateDetails(params);

    return this.resourceRepository.save(updatedResource);
  }

  async getDownloadUrl(
    resourceId: string,
    currentUser: { id: string; userRole: UserRole },
  ): Promise<string> {
    const resource = await this.findResourceById(resourceId);

    await this.checkPermission(resource.spaceId.value, currentUser, false);

    return this.storageProvider.getUrl(resource.filename);
  }

  async checkPermission(
    spaceId: string,
    user: { id: string; userRole: UserRole },
    requireModerator = false,
  ): Promise<void> {
    const isAuthority = await this.spaceMemberService.isAuthorityInSpace(
      spaceId,
      user,
    );

    if (requireModerator && !isAuthority) {
      throw new ForbiddenException(
        'Only moderators or owners can perform this action',
      );
    }

    if (!isAuthority) {
      throw new ForbiddenException(
        'Only moderators or owners can perform this action',
      );
    }
  }
}
