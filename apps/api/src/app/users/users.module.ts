import { Module, Provider } from '@nestjs/common';
import { USER_REPOSITORY, type UserRepository } from '@myfuture/domain';
import { CreateUserUseCase, GetUserByIdUseCase, ListUsersUseCase } from '@myfuture/application';
import { InMemoryUserRepository } from '@myfuture/infrastructure';
import { UsersController } from './users.controller';

/**
 * Ponto de composição (Composition Root) desta feature: é aqui, e só aqui,
 * que a interface `UserRepository` (domínio) é ligada à sua implementação
 * concreta `InMemoryUserRepository` (infraestrutura). Trocar de banco de
 * dados no futuro significa mudar apenas este provider.
 */
const userRepositoryProvider: Provider = {
  provide: USER_REPOSITORY,
  useClass: InMemoryUserRepository,
};

const createUserUseCaseProvider: Provider = {
  provide: CreateUserUseCase,
  useFactory: (repository: UserRepository) => new CreateUserUseCase(repository),
  inject: [USER_REPOSITORY],
};

const listUsersUseCaseProvider: Provider = {
  provide: ListUsersUseCase,
  useFactory: (repository: UserRepository) => new ListUsersUseCase(repository),
  inject: [USER_REPOSITORY],
};

const getUserByIdUseCaseProvider: Provider = {
  provide: GetUserByIdUseCase,
  useFactory: (repository: UserRepository) => new GetUserByIdUseCase(repository),
  inject: [USER_REPOSITORY],
};

@Module({
  controllers: [UsersController],
  providers: [
    userRepositoryProvider,
    createUserUseCaseProvider,
    listUsersUseCaseProvider,
    getUserByIdUseCaseProvider,
  ],
})
export class UsersModule {}
