import { cn } from '../../../lib/cn';
import styles from './Badge.module.scss';
import type { BadgeProps } from './Badge.types';

export default function Badge({
  variant = 'cyan',
  size = 'md',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(styles.badge, className)}
      data-variant={variant}
      data-size={size}
    >
      {children}
    </span>
  );
}
