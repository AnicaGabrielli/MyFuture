import { capitalize } from './capitalize.js';

describe('capitalize', () => {
  it('deixa a primeira letra maiúscula', () => {
    expect(capitalize('ana')).toBe('Ana');
  });

  it('mantém string vazia inalterada', () => {
    expect(capitalize('')).toBe('');
  });
});
