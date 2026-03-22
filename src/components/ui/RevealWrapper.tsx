'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';
import React from 'react';

interface RevealWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export function RevealWrapper({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
  ...rest
}: RevealWrapperProps) {
  const ref = useScrollReveal();

  const delayClass =
    delay === 1 ? 'reveal-delay-1' :
    delay === 2 ? 'reveal-delay-2' :
    delay === 3 ? 'reveal-delay-3' : '';

  const Component = Tag as React.ElementType;

  return (
    <Component
      ref={ref}
      className={cn('reveal', delayClass, className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
