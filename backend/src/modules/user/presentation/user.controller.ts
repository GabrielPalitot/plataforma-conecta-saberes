import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from '../user.service';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import {
  FindUserQueryDto,
  PaginatedUserResponseDto,
  UpdateProfileDto,
  UpdateUserDto,
  UserCreateDto,
  UserResponseDto,
} from './user.schema';
import { UserMapper } from '../infraestructure/user.mapper';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { ApiResponseSchema } from 'src/shared/decorators/api-response-schema.decorator';
import { Auth } from 'src/shared/decorators/auth.decorator';
import { UserRole } from '../domain/user.entity';
import {
  OptionsUserBuild,
  PaginatedUserOptions,
} from '../domain/user.repository.interface';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) { }


  @Patch('me')
  @Auth()
  @ApiResponseSchema({
    model: UserResponseDto,
    status: 200,
    description: 'Profile Updated Successfully',
  })
  async updateProfile(
    @Body() body: UpdateProfileDto,
    @CurrentUser() user: { id: string, role: UserRole },
  ): Promise<UserResponseDto> {
    const updatedUser = await this.userService.updateProfileUser(user, body);
    return UserMapper.toResponseDto(updatedUser);
  }

  @Post()
  @ApiBody({ type: UserCreateDto })
  @ApiResponseSchema({
    model: UserResponseDto,
    description: 'User Created Successfully',
    status: 201,
  })
  async createUser(@Body() body: UserCreateDto): Promise<UserResponseDto> {
    const userEntity = await this.userService.create(body);
    return UserMapper.toResponseDto(userEntity);
  }

  @Get('me')
  @ApiResponseSchema({
    model: UserResponseDto,
    description: 'Current User Profile',
    status: 200,
  })
  @Auth()
  getProfile(@CurrentUser() user: UserResponseDto): UserResponseDto {
    return user;
  }

  @Get()
  @ApiResponseSchema({
    model: PaginatedUserResponseDto,
    description: 'Users Retrieved Successfully',
    status: 200,
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async findAllUsers(
    @Query() query: FindUserQueryDto,
  ): Promise<PaginatedUserResponseDto> {
    const options: OptionsUserBuild = {
      excludeSpaceId: query.excludeSpaceId,
      userRoles: query.userRoles,
      search: query.search,
    };
    const paginatedOptions: PaginatedUserOptions = {
      limit: query.limit,
      page: query.page,
    };
    const paginatedResult = await this.userService.findAllUsers({
      options: options,
      paginated: paginatedOptions,
    });
    return UserMapper.toPaginatedResponseDto(
      paginatedResult.users,
      paginatedResult.total,
      paginatedResult.page,
      paginatedResult.limit,
    );
  }

  @Patch(':id')
  @ApiResponseSchema({
    model: UserResponseDto,
    description: 'User Updated Successfully',
    status: 200,
  })
  @Auth({
    userRoles: [UserRole.ADMIN],
  })
  async updateUser(
    @Param('id') id: string,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const updatedUser = await this.userService.updateUser(id, {
      role: body.userRole,
      isActive: body.isActive,
    });
    return UserMapper.toResponseDto(updatedUser);
  }
}
