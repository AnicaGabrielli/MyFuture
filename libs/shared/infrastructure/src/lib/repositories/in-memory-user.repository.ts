import { User, type UserRepository } from '@myfuture/domain';

/**
 * Adapter concreto da porta `UserRepository`. Vive na infraestrutura porque
 * é um detalhe de implementação (aqui, memória; poderia ser Postgres, Mongo
 * etc.) — o domínio e a aplicação não sabem, e não precisam saber, disso
 * (Princípio da Inversão de Dependência / Open-Closed: trocar a
 * implementação não exige alterar as camadas superiores).
 */
export class InMemoryUserRepository implements UserRepository {
  private readonly users = new Map<string, User>();

  async save(user: User): Promise<void> {
    this.users.set(user.id, user);
  }

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }
}
