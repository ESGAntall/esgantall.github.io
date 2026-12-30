import type { ReactNode } from 'react';

export type BadgeVariant = 'cyan' | 'blue' | 'purple' | 'success' | 'warning' | 'danger' | 'neutral';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
  className?: string;
}
