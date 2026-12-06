import { NotFoundException } from '@nestjs/common';
import { CreateUserUseCase, GetUserByIdUseCase, ListUsersUseCase } from '@myfuture/application';
import { InMemoryUserRepository } from '@myfuture/infrastructure';
import { UsersController } from './users.controller';

describe('UsersController', () => {
  function setup() {
    const repository = new InMemoryUserRepository();
    return new UsersController(
      new CreateUserUseCase(repository),
      new ListUsersUseCase(repository),
      new GetUserByIdUseCase(repository),
    );
  }

  it('cria um usuário e o retorna como DTO', async () => {
    const controller = setup();

    const result = await controller.create({ name: 'Ana', email: 'ana@exemplo.com' });

    expect(result).toMatchObject({ name: 'Ana', email: 'ana@exemplo.com' });
    expect(typeof result.createdAt).toBe('string');
  });

  it('lista os usuários criados', async () => {
    const controller = setup();
    await controller.create({ name: 'Ana', email: 'ana@exemplo.com' });

    const result = await controller.list();

    expect(result).toHaveLength(1);
  });

  it('busca um usuário pelo id', async () => {
    const controller = setup();
    const created = await controller.create({ name: 'Ana', email: 'ana@exemplo.com' });

    const result = await controller.getById(created.id);

    expect(result).toEqual(created);
  });

  it('lança NotFoundException quando o id não existe', async () => {
    const controller = setup();

    const resultado = controller.getById('inexistente');

    await expect(resultado).rejects.toBeInstanceOf(NotFoundException);
    await expect(resultado).rejects.toThrow('Usuário "inexistente" não encontrado.');
  });
});
