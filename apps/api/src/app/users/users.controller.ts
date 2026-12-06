import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import type { CreateUserDto, UserDto } from '@myfuture/types';
import { CreateUserUseCase, GetUserByIdUseCase, ListUsersUseCase } from '@myfuture/application';
import type { User } from '@myfuture/domain';

function toDto(user: User): UserDto {
  const snapshot = user.toSnapshot();
  return {
    id: snapshot.id,
    name: snapshot.name,
    email: snapshot.email,
    createdAt: snapshot.createdAt.toISOString(),
  };
}

/**
 * Controller (camada "C" do MVC): traduz requisições HTTP em chamadas aos
 * casos de uso e converte entidades de domínio em DTOs de resposta. Não
 * contém regra de negócio — apenas orquestração da borda HTTP.
 */
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateUserDto): Promise<UserDto> {
    const user = await this.createUserUseCase.execute(dto);
    return toDto(user);
  }

  @Get()
  async list(): Promise<UserDto[]> {
    const users = await this.listUsersUseCase.execute();
    return users.map(toDto);
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<UserDto> {
    const user = await this.getUserByIdUseCase.execute(id);
    if (!user) {
      throw new NotFoundException(`Usuário "${id}" não encontrado.`);
    }
    return toDto(user);
  }
}
