import { cn } from '../../../lib/cn';
import styles from './Pagination.module.scss';
import type { PaginationProps } from './Pagination.types';

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  className,
}: PaginationProps) {
  const safeTotal = Math.max(1, totalPages);

  return (
    <nav aria-label="Pagination" className={cn(styles.nav, className)}>
      <span className={styles.info}>
        {page} / {safeTotal}
      </span>
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.btn}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {previousLabel}
        </button>
        <button
          type="button"
          className={styles.btn}
          disabled={page >= safeTotal}
          onClick={() => onPageChange(page + 1)}
        >
          {nextLabel}
        </button>
      </div>
    </nav>
  );
}
