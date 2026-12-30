import { cn } from '../../../lib/cn';
import styles from './Skeleton.module.scss';
import type { SkeletonProps } from './Skeleton.types';

export default function Skeleton({
  width = '100%',
  height = 18,
  radius = 'md',
  className,
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(styles.skeleton, className)}
      data-radius={radius}
      style={{ width, height }}
    />
  );
}
