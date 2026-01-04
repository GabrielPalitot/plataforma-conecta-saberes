import { applyDecorators, HttpCode, Type } from '@nestjs/common';
import {
  ApiStandardResponse,
  IApiStandardResponseOptions,
} from './api-standard-response.decorator'; // Ajuste o caminho
import {
  ApiStandardErrorResponse,
  Options as IApiStandardErrorResponseOptions,
} from './api-error-response.decorator';
import { Serialize } from './serialize.decorator';

interface IApiResponseSchemaOptions<TModel extends Type>
  extends IApiStandardResponseOptions<TModel> {
  errorOptions?: IApiStandardErrorResponseOptions;
  skipSerialization?: boolean;
}

export function ApiResponseSchema<TModel extends Type>(
  options: IApiResponseSchemaOptions<TModel>,
): MethodDecorator {
  const {
    model,
    status = 200,
    description = 'Operação realizada com sucesso.',
    isArray = false,
    errorOptions = {},
    skipSerialization = false,
  } = options;

  return applyDecorators(
    ...(skipSerialization ? [] : [Serialize(model)]),
    HttpCode(status),
    ApiStandardResponse({
      model,
      status,
      description,
      isArray,
    }),

    ApiStandardErrorResponse(errorOptions),
  );
}
