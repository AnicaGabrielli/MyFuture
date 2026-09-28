import { render, screen } from '@testing-library/react';
import { Button } from './button';

describe('Button', () => {
  it('renderiza o rótulo recebido', () => {
    render(<Button>Salvar</Button>);
    expect(screen.getByRole('button', { name: 'Salvar' })).toBeTruthy();
  });

  it('aplica a variante secundária quando solicitada', () => {
    render(<Button variant="secondary">Cancelar</Button>);
    expect(screen.getByRole('button').className).toContain('myfuture-button--secondary');
  });
});
