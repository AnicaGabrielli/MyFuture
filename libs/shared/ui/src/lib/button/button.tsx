import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'myfuture-button myfuture-button--primary',
  secondary: 'myfuture-button myfuture-button--secondary',
};

/**
 * Componente de View reutilizável entre aplicações React (padrão MVC: esta
 * lib concentra os componentes de apresentação compartilhados).
 */
export function Button({ variant = 'primary', className, ...rest }: ButtonProps) {
  const classes = [VARIANT_STYLES[variant], className].filter(Boolean).join(' ');
  return <button className={classes} {...rest} />;
}

export default Button;
