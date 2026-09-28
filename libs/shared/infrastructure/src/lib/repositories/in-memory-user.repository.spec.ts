import { User } from '@myfuture/domain';
import { InMemoryUserRepository } from './in-memory-user.repository.js';

describe('InMemoryUserRepository', () => {
  it('salva e recupera usuários por id e e-mail', async () => {
    const repository = new InMemoryUserRepository();
    const user = User.create({ name: 'Ana', email: 'ana@exemplo.com' });

    await repository.save(user);

    await expect(repository.findById(user.id)).resolves.toBe(user);
    await expect(repository.findByEmail('ana@exemplo.com')).resolves.toBe(user);
    await expect(repository.findAll()).resolves.toEqual([user]);
  });

  it('retorna null quando o usuário não existe', async () => {
    const repository = new InMemoryUserRepository();

    await expect(repository.findById('inexistente')).resolves.toBeNull();
  });
});
