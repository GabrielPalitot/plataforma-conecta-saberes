import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ErrorResponseDto } from '../dtos/error-response.dto';
import { DomainError } from '../errors/domain-error';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let message: string | string[];
    let errorMessage: string;

    if (exception instanceof DomainError) {
      status = HttpStatus.BAD_REQUEST;
      message = exception.message;
      errorMessage = 'Bad Request';
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const errorDetails = exception.getResponse();

      if (typeof errorDetails === 'object' && errorDetails !== null) {
        const err = errorDetails as Record<string, any>;
        message = err.message || 'An error occurred';
        errorMessage = err.error || this.getHttpErrorTitle(status);
      } else {
        message = errorDetails;
        errorMessage = this.getHttpErrorTitle(status);
      }
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'An unexpected error occurred on the server.';
      errorMessage = 'Internal Server Error';
    }

    const errorResponsePayload: ErrorResponseDto = {
      error: true,
      data: {
        status,
        message,
        errorMessage,
      },
    };

    this.logger.error(
      `HTTP Status: ${status} Error: ${JSON.stringify(errorResponsePayload.data)} Request: ${request.method} ${request.url}`,
      (exception as Error).stack,
    );

    response.status(status).json(errorResponsePayload);
  }

  private getHttpErrorTitle(status: HttpStatus): string {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return 'Bad Request';
      case HttpStatus.UNAUTHORIZED:
        return 'Unauthorized';
      case HttpStatus.NOT_FOUND:
        return 'Not Found';
      case HttpStatus.FORBIDDEN:
        return 'Forbidden';
      default:
        return 'Http Exception';
    }
  }
}
