import { useId } from 'react';
import { cn } from '../../../lib/cn';
import styles from './Select.module.scss';
import type { SelectProps } from './Select.types';

export default function Select({
  label,
  options,
  error,
  id,
  className,
  ...props
}: SelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <div className={cn(styles.field, className)}>
      {label && (
        <label htmlFor={fieldId} className={styles.label}>
          {label}
        </label>
      )}
      <select id={fieldId} className={styles.select} {...props}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
