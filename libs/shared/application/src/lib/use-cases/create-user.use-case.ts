import { User, type UserRepository } from '@myfuture/domain';

export interface CreateUserInput {
  name: string;
  email: string;
}

/**
 * Caso de uso: uma única responsabilidade (SRP), orquestrando o domínio.
 * Depende apenas da abstração `UserRepository` — nunca de uma implementação
 * concreta (DIP) — o que a torna testável com um repositório em memória/fake.
 */
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: CreateUserInput): Promise<User> {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new Error(`Já existe um usuário com o e-mail "${input.email}".`);
    }

    const user = User.create(input);
    await this.userRepository.save(user);

    return user;
  }
}
