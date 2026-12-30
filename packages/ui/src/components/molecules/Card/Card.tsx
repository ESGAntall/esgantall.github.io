import { cn } from '../../../lib/cn';
import styles from './Card.module.scss';
import type { CardProps } from './Card.types';

export default function Card({
  children,
  className,
  glow = false,
  padding = 'md',
  onClick,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(styles.card, className)}
      data-glow={glow}
      data-padding={padding}
      data-clickable={Boolean(onClick)}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}
