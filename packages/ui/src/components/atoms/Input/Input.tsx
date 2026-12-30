import { forwardRef, useId } from 'react';
import { cn } from '../../../lib/cn';
import styles from './Input.module.scss';
import type { InputProps } from './Input.types';

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, fullWidth = true, id, className, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;

    return (
      <div className={cn(styles.field, className)} data-full-width={fullWidth}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          data-invalid={Boolean(error)}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {error ? (
          <span className={styles.error} role="alert">
            {error}
          </span>
        ) : (
          helperText && <span className={styles.helper}>{helperText}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
