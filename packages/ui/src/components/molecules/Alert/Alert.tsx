import { cn } from '../../../lib/cn';
import styles from './Alert.module.scss';
import type { AlertProps } from './Alert.types';

export default function Alert({
  status = 'info',
  title,
  children,
  className,
}: AlertProps) {
  return (
    <div role="alert" className={cn(styles.alert, className)} data-status={status}>
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
