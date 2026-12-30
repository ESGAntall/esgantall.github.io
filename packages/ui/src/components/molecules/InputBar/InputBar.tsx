'use client';

import { useState, type KeyboardEvent } from 'react';
import { cn } from '../../../lib/cn';
import styles from './InputBar.module.scss';
import type { InputBarProps } from './InputBar.types';

export default function InputBar({
  onSend,
  disabled = false,
  placeholder = 'Ask anything...',
  sendLabel = 'Send',
  className,
}: InputBarProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={cn(styles.bar, className)}>
      <textarea
        className={styles.textarea}
        rows={1}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label={placeholder}
      />
      <button
        type="button"
        className={styles.sendBtn}
        disabled={disabled || !value.trim()}
        onClick={handleSubmit}
      >
        {sendLabel}
      </button>
    </div>
  );
}
