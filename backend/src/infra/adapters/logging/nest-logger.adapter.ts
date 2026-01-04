import { Injectable, Logger } from '@nestjs/common';
import { ILogger } from 'src/infra/adapters/logging/logger.interface';

@Injectable()
export class NestLoggerAdapter implements ILogger {
  private readonly nestLogger = new Logger();

  log(message: string, context?: string) {
    this.nestLogger.log(message, context);
  }
  error(message: string, trace?: string, context?: string) {
    this.nestLogger.error(message, trace, context);
  }
  warn(message: string, context?: string) {
    this.nestLogger.warn(message, context);
  }
}
