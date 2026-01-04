import { applyDecorators } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { ErrorResponseDto } from '../dtos/error-response.dto';

export interface Options {
  description400?: string;
  description404?: string;
  description500?: string;
}

export function ApiStandardErrorResponse(options?: Options) {
  return applyDecorators(
    ApiResponse({
      status: 400,
      description: options?.description400 || 'Bad Request',
      type: ErrorResponseDto,
    }),
    ApiResponse({
      status: 404,
      description: options?.description404 || 'Not Found',
      type: ErrorResponseDto,
    }),
    ApiResponse({
      status: 500,
      description: options?.description500 || 'Internal Server Error',
      type: ErrorResponseDto,
    }),
  );
}
