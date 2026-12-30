'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './CommandPalette.module.scss';
import type { CommandPaletteProps } from './CommandPalette.types';

export default function CommandPalette({
  open,
  onClose,
  items,
  placeholder = 'Jump to component, page or action...',
  emptyText = 'No matches found',
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.category ?? '').toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={styles.input}
        />
        {filtered.length === 0 ? (
          <div className={styles.empty}>{emptyText}</div>
        ) : (
          <ul className={styles.list}>
            {filtered.map((item) => (
              <li key={item.id}>
                {item.href ? (
                  <a
                    href={item.href}
                    className={styles.itemBtn}
                    onClick={() => onClose()}
                  >
                    <span>{item.label}</span>
                    {item.category && <span className={styles.cat}>{item.category}</span>}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={styles.itemBtn}
                    onClick={() => {
                      item.onSelect?.();
                      onClose();
                    }}
                  >
                    <span>{item.label}</span>
                    {item.category && <span className={styles.cat}>{item.category}</span>}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
