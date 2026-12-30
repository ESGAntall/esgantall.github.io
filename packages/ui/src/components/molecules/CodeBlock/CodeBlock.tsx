'use client';

import { useState } from 'react';
import { cn } from '../../../lib/cn';
import styles from './CodeBlock.module.scss';
import type { CodeBlockProps } from './CodeBlock.types';

export default function CodeBlock({
  code,
  language = 'tsx',
  title,
  copyLabel = 'Copy',
  copiedLabel = 'Copied!',
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className={cn(styles.root, className)}>
      <div className={styles.header}>
        <span className={styles.meta}>
          {title ? `${title} · ` : ''}
          {language}
        </span>
        <button type="button" className={styles.copyBtn} onClick={handleCopy}>
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre className={styles.pre}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
