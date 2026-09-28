import { createUserFixture } from './user.fixture.js';

describe('createUserFixture', () => {
  it('cria um usuário válido com valores padrão', () => {
    const user = createUserFixture();

    expect(user.name).toBe('Usuária de Teste');
    expect(user.email).toBe('teste@myfuture.dev');
  });

  it('permite sobrescrever os valores padrão', () => {
    const user = createUserFixture({ name: 'Bia', email: 'bia@myfuture.dev' });

    expect(user.name).toBe('Bia');
    expect(user.email).toBe('bia@myfuture.dev');
  });
});
