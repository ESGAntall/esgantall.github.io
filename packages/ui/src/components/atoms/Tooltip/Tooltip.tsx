import { cn } from '../../../lib/cn';
import styles from './Tooltip.module.scss';
import type { TooltipProps } from './Tooltip.types';

export default function Tooltip({
  content,
  children,
  position = 'top',
  className,
}: TooltipProps) {
  return (
    <span className={cn(styles.wrapper, className)}>
      {children}
      <span role="tooltip" className={styles.bubble} data-position={position}>
        {content}
      </span>
    </span>
  );
}
