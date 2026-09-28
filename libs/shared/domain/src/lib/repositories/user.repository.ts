import { User } from '../entities/user.entity.js';

/**
 * Porta (interface) do repositório de usuários.
 *
 * O domínio e a aplicação dependem apenas desta abstração — nunca de uma
 * implementação concreta (Princípio da Inversão de Dependência). Quem
 * implementa esta interface fica na camada de infraestrutura.
 */
export interface UserRepository {
  save(user: User): Promise<void>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
