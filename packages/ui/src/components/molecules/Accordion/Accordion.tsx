import { cn } from '../../../lib/cn';
import styles from './Accordion.module.scss';
import type { AccordionProps } from './Accordion.types';

export default function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn(styles.list, className)}>
      {items.map((item) => (
        <details key={item.id} className={styles.item}>
          <summary className={styles.summary}>
            <span>{item.question}</span>
            <span className={styles.icon} aria-hidden="true">
              +
            </span>
          </summary>
          <div className={styles.answer}>{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
