import { cn } from '../../../lib/cn';
import styles from './EmptyState.module.scss';
import type { EmptyStateProps } from './EmptyState.types';

export default function EmptyState({
  icon = '⬡',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn(styles.root, className)}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <h4 className={styles.title}>{title}</h4>
      {description && <p className={styles.description}>{description}</p>}
      {action}
    </div>
  );
}
