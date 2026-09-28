import { User } from './user.entity.js';

describe('User', () => {
  it('cria um usuário válido normalizando o e-mail', () => {
    const user = User.create({ name: '  Ana  ', email: 'ANA@Exemplo.com' });

    expect(user.name).toBe('Ana');
    expect(user.email).toBe('ana@exemplo.com');
    expect(user.id).toBeTruthy();
  });

  it('rejeita nome vazio', () => {
    expect(() => User.create({ name: '   ', email: 'ana@exemplo.com' })).toThrow();
  });

  it('rejeita e-mail inválido', () => {
    expect(() => User.create({ name: 'Ana', email: 'invalido' })).toThrow();
  });
});
