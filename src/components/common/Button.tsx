import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-maroon text-ivory border border-maroon hover:bg-maroon-light hover:border-maroon-light shadow-[var(--shadow-soft)] active:bg-maroon-deep',
  secondary:
    'bg-gold text-maroon-deep border border-gold hover:bg-gold-champagne hover:border-gold-champagne shadow-[var(--shadow-gold)] active:bg-gold-dark active:text-ivory',
  outline: 'bg-transparent text-maroon border border-maroon hover:bg-maroon/5 active:bg-maroon/10',
  ghost:
    'bg-transparent text-maroon border border-transparent hover:bg-maroon/6 active:bg-maroon/10',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 cursor-pointer',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
