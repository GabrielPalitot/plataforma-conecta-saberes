import {
  Body,
  Controller,
  Delete,
  Get,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { ResourceService } from '../resource.service';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { SpaceMemberRole } from 'src/modules/spaceMember/domain/spaceMember.entity';
import {
  CategoryResponseDto,
  CreateCategoryDto,
  FileUploadDto,
  FindResourceQueryDto,
  FindResourcesResponseDto,
  MoveResourceDto,
  ResourceResponseDto,
  UpdateCategoryDto,
  UpdateResourceDto,
  UrlForDownload,
} from './resource.schema';
import { UserResponseDto } from 'src/modules/user/presentation/user.schema';
import { ResourceMapper } from '../infraestructure/resource.mapper';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('resources')
@ApiBearerAuth()
@Controller('resources')
export class ResourceController {
  constructor(private readonly resourceService: ResourceService) {}

  @Post(':spaceId/categories')
  @Auth({ spaceRoles: [SpaceMemberRole.OWNER, SpaceMemberRole.MODERATOR] })
  @ApiResponseSchema({
    model: CategoryResponseDto,
    status: 201,
    description: 'Categoria criada com sucesso',
  })
  async createCategory(
    @Param('spaceId') spaceId: string,
    @Body() body: CreateCategoryDto,
    @CurrentUser() user: UserResponseDto,
  ): Promise<CategoryResponseDto> {
    const category = await this.resourceService.createCategory(
      body.name,
      spaceId,
      user,
    );
    return ResourceMapper.toCategoryResponseDto(category);
  }

  @Get(':spaceId/categories')
  @Auth()
  @ApiResponseSchema({
    model: CategoryResponseDto,
    isArray: true,
    status: 200,
  })
  async listCategories(
    @Param('spaceId') spaceId: string,
  ): Promise<CategoryResponseDto[]> {
    const categories = await this.resourceService.listCategories(spaceId);
    return categories.map((resource) =>
      ResourceMapper.toCategoryResponseDto(resource),
    );
  }

  @Patch(':resourceId/move')
  @ApiResponseSchema({
    status: 204,
    description: 'New Category Registered',
  })
  @Auth()
  async moveResource(
    @Param('resourceId') resourceId: string,
    @Body() body: MoveResourceDto,
    @CurrentUser() user: UserResponseDto,
  ) {
    await this.resourceService.updateResourceCategory(
      resourceId,
      body.categoryId,
      user,
    );
  }

  @Patch(':resourceId')
  @Auth()
  @ApiResponseSchema({ model: ResourceResponseDto, status: 200 })
  async updateResource(
    @Param('resourceId') resourceId: string,
    @Body() body: UpdateResourceDto,
    @CurrentUser() user: UserResponseDto,
  ) {
    const resource = await this.resourceService.updateResourceDetails(
      resourceId,
      body,
      user,
    );
    return ResourceMapper.toResponseDto(resource);
  }

  @Patch('categories/:categoryId')
  @Auth()
  @ApiResponseSchema({ model: CategoryResponseDto, status: 200 })
  async updateCategory(
    @Param('categoryId') categoryId: string,
    @Body() body: UpdateCategoryDto,
    @CurrentUser() user: UserResponseDto,
  ) {
    const category = await this.resourceService.updateCategory(
      categoryId,
      body,
      user,
    );
    return ResourceMapper.toCategoryResponseDto(category);
  }

  @Delete('categories/:categoryId')
  @Auth()
  @ApiResponseSchema({ status: 204, description: 'Removed Category' })
  async deleteCategory(
    @Param('categoryId') categoryId: string,
    @CurrentUser() user: UserResponseDto,
  ): Promise<void> {
    await this.resourceService.deleteCategory(categoryId, user);
  }

  @Post(':spaceId/upload')
  @Auth()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  @ApiResponseSchema({
    model: ResourceResponseDto,
    status: 201,
    description:
      'Upload realizado com sucesso. Pode estar PENDING ou APPROVED.',
  })
  async uploadFile(
    @Param('spaceId') spaceId: string,
    @Body() body: FileUploadDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 })],
      }),
    )
    file: Express.Multer.File,
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResourceResponseDto> {
    const resource = await this.resourceService.uploadFile({
      file,
      spaceId,
      userId: user.id,
      categoryId: body.categoryId,
    });
    return ResourceMapper.toResponseDto(resource);
  }

  @Get(':spaceId')
  @Auth()
  @ApiResponseSchema({
    model: FindResourcesResponseDto,
    status: 200,
  })
  async listResources(
    @Param('spaceId') spaceId: string,
    @Query() query: FindResourceQueryDto,
  ): Promise<FindResourcesResponseDto> {
    const resources = await this.resourceService.findResources({
      spaceId,
      categoryId: query.categoryId,
      status: query.status,
      search: query.search,
    });

    const resourcesDto = resources.resources.map((r) =>
      ResourceMapper.toResponseDto(r),
    );

    return {
      resources: resourcesDto,
      totalResume: resources.totalResume,
    };
  }

  @Patch(':resourceId/approve')
  @Auth()
  @ApiResponseSchema({
    model: ResourceResponseDto,
    status: 200,
    description: 'Arquivo aprovado com sucesso',
  })
  async approveResource(
    @Param('resourceId') resourceId: string,
    @CurrentUser() user: UserResponseDto,
  ): Promise<ResourceResponseDto> {
    const resource = await this.resourceService.approveResource(
      resourceId,
      user,
    );
    return ResourceMapper.toResponseDto(resource);
  }

  @Delete(':resourceId')
  @Auth()
  @ApiResponseSchema({
    status: 204,
    description: 'Arquivo removido ou rejeitado',
  })
  async deleteResource(
    @Param('resourceId') resourceId: string,
    @CurrentUser() user: UserResponseDto,
  ): Promise<void> {
    await this.resourceService.deleteResource(resourceId, user);
  }

  @Get(':resourceId/download')
  @Auth()
  @ApiResponseSchema({
    status: 200,
    model: UrlForDownload,
    description: 'Url for Download',
  })
  async downloadResource(
    @Param('resourceId') resourceId: string,
    @CurrentUser() user: UserResponseDto,
  ): Promise<UrlForDownload> {
    const url = await this.resourceService.getDownloadUrl(resourceId, user);
    return { url };
  }
}
