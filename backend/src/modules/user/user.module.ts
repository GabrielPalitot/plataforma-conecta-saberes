import { Module } from '@nestjs/common';
import { UsersService } from './user.service';
import { IUserRepository } from './domain/user.repository.interface';
import { PrismaUserRepository } from './infraestructure/prisma-user.repository';
import { UsersController } from './presentation/user.controller';
import { IBcrypt } from 'src/infra/adapters/bcrypt/bcrypt.interface';
import { BcryptAdapter } from 'src/infra/adapters/bcrypt/bcrypt.adapter';

@Module({
  providers: [
    UsersService,
    {
      provide: IUserRepository,
      useClass: PrismaUserRepository,
    },
    {
      provide: IBcrypt,
      useClass: BcryptAdapter,
    },
  ],
  controllers: [UsersController],
  exports: [UsersService],
})
export class UsersModule {}
