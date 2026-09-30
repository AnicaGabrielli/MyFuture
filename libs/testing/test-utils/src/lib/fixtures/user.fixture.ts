import { User } from '@myfuture/domain';

/**
 * Fábrica de dados de teste reutilizável por specs de qualquer app/lib,
 * evitando duplicar a construção de um `User` válido em cada suíte.
 */
export function createUserFixture(overrides: { name?: string; email?: string } = {}): User {
  return User.create({
    name: overrides.name ?? 'Usuária de Teste',
    email: overrides.email ?? 'teste@myfuture.dev',
  });
}
