import { cn } from '../../../lib/cn';
import styles from './Tabs.module.scss';
import type { TabsProps } from './Tabs.types';

export default function Tabs({ items, activeId, onChange, className }: TabsProps) {
  const activeItem = items.find((item) => item.id === activeId);

  return (
    <div className={cn(styles.root, className)}>
      <div role="tablist" className={styles.list}>
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-active={isActive}
              className={styles.tab}
              onClick={() => onChange(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {activeItem?.content !== undefined && (
        <div role="tabpanel" className={styles.panel}>
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
