import { Global, Module } from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';
import { NestLoggerAdapter } from './nest-logger.adapter';

@Global()
@Module({
  providers: [
    {
      provide: ILogger,
      useClass: NestLoggerAdapter,
    },
  ],
  exports: [ILogger],
})
export class LoggerModule {}
