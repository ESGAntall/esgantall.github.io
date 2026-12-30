import { cn } from '../../../lib/cn';
import styles from './Spinner.module.scss';
import type { SpinnerProps } from './Spinner.types';

export default function Spinner({ size = 'md', label = 'Loading', className }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(styles.spinner, className)}
      data-size={size}
    />
  );
}
