import { Global, Module } from '@nestjs/common';
import { IStorageProvider } from './storage.interface';
import { LocalStorageProvider } from './local-storage.provider';

@Global()
@Module({
  providers: [
    {
      provide: IStorageProvider,
      useClass: LocalStorageProvider,
    },
  ],
  exports: [IStorageProvider],
})
export class StorageModule {}
