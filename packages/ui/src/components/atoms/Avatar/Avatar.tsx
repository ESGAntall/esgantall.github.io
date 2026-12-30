import { cn } from '../../../lib/cn';
import styles from './Avatar.module.scss';
import type { AvatarProps } from './Avatar.types';

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export default function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  return (
    <span className={cn(styles.avatar, className)} data-size={size} aria-label={name}>
      {src ? <img src={src} alt={name} /> : getInitials(name)}
    </span>
  );
}
