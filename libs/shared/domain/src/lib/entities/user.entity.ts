export interface UserProps {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

/**
 * Entidade de domínio. Não conhece HTTP, banco de dados ou framework algum —
 * concentra apenas as regras de negócio do conceito "Usuário" (SRP).
 */
export class User {
  private constructor(private readonly props: UserProps) {}

  static create(props: { name: string; email: string }): User {
    if (!props.name.trim()) {
      throw new Error('Nome do usuário não pode ser vazio.');
    }
    if (!props.email.includes('@')) {
      throw new Error('E-mail do usuário é inválido.');
    }

    return new User({
      id: crypto.randomUUID(),
      name: props.name.trim(),
      email: props.email.trim().toLowerCase(),
      createdAt: new Date(),
    });
  }

  static restore(props: UserProps): User {
    return new User(props);
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string {
    return this.props.email;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  toSnapshot(): UserProps {
    return { ...this.props };
  }
}
