import { User, type UserRepository } from '@myfuture/domain';
import { CreateUserUseCase } from './create-user.use-case.js';

class FakeUserRepository implements UserRepository {
  private readonly users: User[] = [];

  async save(user: User): Promise<void> {
    this.users.push(user);
  }

  async findById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) ?? null;
  }

  async findAll(): Promise<User[]> {
    return this.users;
  }
}

describe('CreateUserUseCase', () => {
  it('cria e persiste um novo usuário', async () => {
    const repository = new FakeUserRepository();
    const useCase = new CreateUserUseCase(repository);

    const user = await useCase.execute({ name: 'Ana', email: 'ana@exemplo.com' });

    expect(user.name).toBe('Ana');
    await expect(repository.findByEmail('ana@exemplo.com')).resolves.toBe(user);
  });

  it('rejeita e-mail duplicado', async () => {
    const repository = new FakeUserRepository();
    const useCase = new CreateUserUseCase(repository);
    await useCase.execute({ name: 'Ana', email: 'ana@exemplo.com' });

    await expect(useCase.execute({ name: 'Outra Ana', email: 'ana@exemplo.com' })).rejects.toThrow();
  });
});
