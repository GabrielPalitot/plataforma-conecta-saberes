import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { StandardResponseDto } from '../decorators/api-standard-response.decorator';


@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, StandardResponseDto<T> | undefined>
{
  private readonly logger = new Logger(ResponseInterceptor.name);

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<StandardResponseDto<T> | undefined> {
    return next.handle().pipe(
      map((data: T) => {
        if (data === null || data === undefined) {
          return;
        }

        const response: StandardResponseDto<T> = {
          error: false,
          data: data,
        };
        if (process.env.NODE_ENV !== 'prod') {
          const request = context
            .switchToHttp()
            .getRequest<{ method: string; url: string }>();
          this.logger.log(
            `Response for ${request.method} ${request.url}: ${JSON.stringify(response)}`,
          );
        }

        return response;
      }),
    );
  }
}
