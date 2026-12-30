import { cn } from '../../../lib/cn';
import styles from './Checkbox.module.scss';
import type { CheckboxProps } from './Checkbox.types';

export default function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label className={cn(styles.wrapper, className)}>
      <input type="checkbox" className={styles.input} {...props} />
      {label && <span>{label}</span>}
    </label>
  );
}
