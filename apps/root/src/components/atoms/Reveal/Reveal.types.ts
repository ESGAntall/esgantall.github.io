import type { ReactNode } from 'react';

export type RevealVariant = 'up' | 'fade' | 'scale';

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}
