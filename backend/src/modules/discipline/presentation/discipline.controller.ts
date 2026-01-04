import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { DisciplineService } from '../discipline.service';
import {
  DisciplineBaseResponseDto,
  DisciplineCreateDto,
  DisciplineResponseDto,
  DisciplineUpdateDto,
  FindDisciplineQueryDto,
  PaginatedDisciplineResponseDto,
} from './discipline.schema';
import { DisciplineMapper } from '../infraestructure/discipline.mapper';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { UserRole } from 'src/modules/user/domain/user.entity';

@ApiTags('Disciplines')
@Controller('Disciplines')
export class DisciplineController {
  constructor(private readonly disciplineService: DisciplineService) {}

  @Get()
  @ApiResponseSchema({
    model: PaginatedDisciplineResponseDto,
    description: 'Disciplines Retrieved Successfully',
    status: 200,
  })
  @Auth()
  async find(
    @Query() query: FindDisciplineQueryDto,
  ): Promise<PaginatedDisciplineResponseDto> {
    const paginatedResult = await this.disciplineService.findPaginated(query);
    return DisciplineMapper.toPaginatedResponseDto(
      paginatedResult.disciplines,
      paginatedResult.total,
      paginatedResult.page,
      paginatedResult.limit,
    );
  }

  @Post()
  @ApiResponseSchema({
    model: DisciplineBaseResponseDto,
    description: 'Discipline Created Successfully',
    status: 201,
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async createDiscipline(
    @Body() body: DisciplineCreateDto,
  ): Promise<DisciplineBaseResponseDto> {
    const disciplineEntity =
      await this.disciplineService.createDiscipline(body);
    return DisciplineMapper.toBaseResponseDto(disciplineEntity);
  }

  @Get(':id')
  @ApiResponseSchema({
    model: DisciplineBaseResponseDto,
    description: 'Discipline Retrieved Successfully',
    status: 200,
  })
  @Auth()
  async findById(@Param('id') id: string): Promise<DisciplineResponseDto> {
    const disciplineEntity = await this.disciplineService.findById(id);
    return DisciplineMapper.toResponseDto(disciplineEntity);
  }

  @Put(':id')
  @ApiBody({
    type: DisciplineUpdateDto,
  })
  @ApiResponseSchema({
    model: DisciplineBaseResponseDto,
    description: 'Discipline Updated Successfully',
    status: 200,
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async updateDiscipline(
    @Param('id') id: string,
    @Body() body: DisciplineUpdateDto,
  ): Promise<DisciplineBaseResponseDto> {
    const disciplineEntity = await this.disciplineService.updateDiscipline({
      id,
      ...body,
    });
    return DisciplineMapper.toBaseResponseDto(disciplineEntity);
  }

  @Delete(':id')
  @ApiResponseSchema({
    description: 'Discipline Deleted Successfully',
    status: 200,
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async deleteDiscipline(@Param('id') id: string): Promise<void> {
    return this.disciplineService.deleteDisciplineById(id);
  }
}
