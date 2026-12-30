import { forwardRef, useId } from 'react';
import { cn } from '../../../lib/cn';
import styles from './Textarea.module.scss';
import type { TextareaProps } from './Textarea.types';

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helperText, error, id, className, ...props }, ref) => {
    const autoId = useId();
    const fieldId = id ?? autoId;

    return (
      <div className={cn(styles.field, className)}>
        {label && (
          <label htmlFor={fieldId} className={styles.label}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          className={styles.textarea}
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

Textarea.displayName = 'Textarea';
export default Textarea;
