import { forwardRef, Module } from '@nestjs/common';
import { ResourceService } from './resource.service';
import { ResourceController } from './presentation/resource.controller';
import { IResourceRepository } from './domain/resource.repository.interface';
import { PrismaResourceRepository } from './infraestructure/prisma-resource.repository';
import { SpaceMemberModule } from '../spaceMember/spaceMember.module';
import { StorageModule } from 'src/infra/adapters/storage/storage.module';
import { PrismaModule } from 'src/infra/prisma/prisma.module';

@Module({
  controllers: [ResourceController],
  providers: [
    ResourceService,
    {
      provide: IResourceRepository,
      useClass: PrismaResourceRepository,
    },
  ],
  imports: [PrismaModule, StorageModule, forwardRef(() => SpaceMemberModule)],
  exports: [ResourceService, IResourceRepository],
})
export class ResourceModule {}
