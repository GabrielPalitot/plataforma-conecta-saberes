import { ApiProperty } from '@nestjs/swagger';
import { Type } from '@nestjs/common';

export function createResponseDto<T>(DataType: Type<T>) {
  class ResponseDto {
    @ApiProperty({ example: 'success', description: 'O status da resposta.' })
    status: 'success';

    @ApiProperty({ type: DataType, description: 'Os dados da resposta.' })
    data: T;
  }

  if (Array.isArray(DataType)) {
    const firstItem = DataType[0] as unknown as Type<any>;
    const ModelName = firstItem?.name || 'Unknown';
    Object.defineProperty(ResponseDto, 'name', {
      value: `ResponseDtoOfListOf${ModelName}`,
    });
  } else {
    const ModelName = DataType.name;
    Object.defineProperty(ResponseDto, 'name', {
      value: `ResponseDtoOf${ModelName}`,
    });
  }

  return ResponseDto;
}
