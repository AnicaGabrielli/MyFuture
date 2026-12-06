import { User, type UserRepository } from '@myfuture/domain';
import { GetUserByIdUseCase } from './get-user-by-id.use-case.js';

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
    return [...this.users];
  }
}

describe('GetUserByIdUseCase', () => {
  it('retorna o usuário quando o id existe', async () => {
    const repository = new FakeUserRepository();
    const user = User.create({ name: 'Ana', email: 'ana@exemplo.com' });
    await repository.save(user);

    const result = await new GetUserByIdUseCase(repository).execute(user.id);

    expect(result?.id).toBe(user.id);
    expect(result?.email).toBe('ana@exemplo.com');
  });

  it('retorna null quando o id não existe', async () => {
    const result = await new GetUserByIdUseCase(new FakeUserRepository()).execute('inexistente');

    expect(result).toBeNull();
  });
});
