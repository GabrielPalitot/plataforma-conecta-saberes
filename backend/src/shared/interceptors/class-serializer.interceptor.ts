import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { SERIALIZE_CLASS_KEY } from '../decorators/serialize.decorator';

@Injectable()
export class ClassSerializerAndValidatorInterceptor implements NestInterceptor {
  private readonly logger = new Logger(
    ClassSerializerAndValidatorInterceptor.name,
  );

  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const DtoClass = this.reflector.get<ClassConstructor<any>>(
      SERIALIZE_CLASS_KEY,
      context.getHandler(),
    );

    if (!DtoClass) {
      return next.handle();
    }

    return next.handle().pipe(
      mergeMap(async (data: any) => {
        if (Array.isArray(data)) {
          const instances = plainToInstance<typeof DtoClass, any>(
            DtoClass,
            data,
            {
              excludeExtraneousValues: true,
            },
          );
          const validationErrors = await Promise.all(
            instances.map((instance) => validate(instance as object)),
          );

          const errors = validationErrors.flat();
          if (errors.length > 0) {
            this.logAndThrowError(errors, data);
          }
          return instances;
        } else {
          const instance = plainToInstance(
            DtoClass as ClassConstructor<unknown>,
            data,
            {
              excludeExtraneousValues: true,
            },
          );

          const errors = await validate(instance as object);

          if (errors.length > 0) {
            this.logAndThrowError(errors, data);
          }
          return instance;
        }
      }),
    );
  }
  private logAndThrowError(errors: any[], data: any) {
    this.logger.error(
      `Falha na validação da serialização (class-validator): ${JSON.stringify(errors)}`,
      data,
    );
    throw new InternalServerErrorException(
      'Inconsistent data state during response serialization.',
    );
  }
}
