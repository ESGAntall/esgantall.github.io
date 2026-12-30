import { cn } from '../../../lib/cn';
import styles from './Switch.module.scss';
import type { SwitchProps } from './Switch.types';

export default function Switch({
  checked,
  onChange,
  label,
  disabled = false,
  className,
}: SwitchProps) {
  return (
    <div className={cn(styles.wrapper, className)} data-disabled={disabled}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        className={styles.track}
        data-checked={checked}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span className={styles.thumb} data-checked={checked} />
      </button>
      {label && (
        <span className={styles.label} onClick={() => !disabled && onChange(!checked)}>
          {label}
        </span>
      )}
    </div>
  );
}
