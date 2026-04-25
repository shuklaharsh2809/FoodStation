import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { clsx } from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  children,
  className,
  variant = 'primary',
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={clsx(
        'inline-flex min-h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors',
        variant === 'primary' && 'bg-zinc-950 text-white hover:bg-zinc-800',
        variant === 'secondary' && 'bg-zinc-100 text-zinc-950 hover:bg-zinc-200',
        variant === 'ghost' && 'bg-transparent text-zinc-700 hover:bg-zinc-100',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
