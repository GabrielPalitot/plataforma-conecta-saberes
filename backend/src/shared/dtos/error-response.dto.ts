// import { ApiProperty } from '@nestjs/swagger';

// class DefaultErrorDataDto {
//   @ApiProperty({ example: 400 })
//   status: number;

//   @ApiProperty({ example: 'Bad Request' })
//   message: string;

//   @ApiProperty({ example: 'Bad Request', required: false })
//   errorMessage?: string;
// }

// export class ClientErrorResponseDto {
//   @ApiProperty({ example: 'error' })
//   error: true;

//   @ApiProperty({ type: DefaultErrorDataDto })
//   data: DefaultErrorDataDto;
// }

// export class DefaultErrorServerDataDto {
//   @ApiProperty({ example: 500 })
//   status: number;

//   @ApiProperty({ example: 'Internal Server Error' })
//   message: string | string[];
// }

// export class ServerErrorResponseDto {
//   @ApiProperty({ example: 'error' })
//   status: 'error';

//   @ApiProperty({ type: DefaultErrorServerDataDto })
//   data: DefaultErrorServerDataDto;
// }
import { ApiProperty } from '@nestjs/swagger';

class ErrorDataDto {
  @ApiProperty({ example: 400 })
  status: number;

  @ApiProperty({ 
    description: 'A user-friendly message or list of messages describing the error.',
    example: 'Invalid email format' 
  })
  message: string | string[];

  @ApiProperty({ 
    description: 'A short, machine-readable error title.',
    example: 'Bad Request'
  })
  errorMessage: string;
}

export class ErrorResponseDto {
  @ApiProperty({ 
    description: 'Indicates that the request resulted in an error.',
    example: true,
  })
  error: true; 

  @ApiProperty({ type: ErrorDataDto })
  data: ErrorDataDto;
}