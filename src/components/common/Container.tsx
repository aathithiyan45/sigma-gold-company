import type { ElementType, ReactNode } from 'react';

export interface ContainerProps {
  as?: ElementType;
  size?: 'narrow' | 'default' | 'wide';
  className?: string;
  children: ReactNode;
}

const sizeClasses: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export function Container({
  as: Component = 'div',
  size = 'default',
  className = '',
  children,
}: ContainerProps) {
  const classes = ['mx-auto w-full px-4 sm:px-6 lg:px-8', sizeClasses[size], className]
    .filter(Boolean)
    .join(' ');

  return <Component className={classes}>{children}</Component>;
}
