import { User, type UserRepository } from '@myfuture/domain';

/**
 * Caso de uso: busca um usuário pelo identificador. Devolve `null` quando não
 * existe — decidir que isso vira um 404 é responsabilidade da borda HTTP.
 */
export class GetUserByIdUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }
}