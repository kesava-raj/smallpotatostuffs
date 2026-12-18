import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'default' | 'heroSecondary';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    'bg-foreground text-background hover:bg-foreground/90 rounded-md px-4 py-2',
  heroSecondary:
    'liquid-glass bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.12] rounded-full',
};

export function Button({
  variant = 'default',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/50 disabled:pointer-events-none disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
}
