import { cn } from '../../../lib/cn';
import styles from './Divider.module.scss';
import type { DividerProps } from './Divider.types';

export default function Divider({
  label,
  orientation = 'horizontal',
  className,
}: DividerProps) {
  if (orientation === 'vertical') {
    return <span role="separator" aria-orientation="vertical" className={cn(styles.vertical, className)} />;
  }
  if (label) {
    return (
      <div role="separator" className={cn(styles.horizontal, className)}>
        <span>{label}</span>
      </div>
    );
  }
  return <hr className={cn(styles.plain, className)} />;
}
