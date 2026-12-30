import { useId } from 'react';
import { cn } from '../../../lib/cn';
import styles from './Logo.module.scss';
import type { LogoProps } from './Logo.types';

export default function Logo({ size = 30, showWordmark = true, className }: LogoProps) {
  const gradId = useId();

  return (
    <span className={cn(styles.logo, className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--color-cyan)' }} />
            <stop offset="52%" style={{ stopColor: 'var(--color-blue)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-purple)' }} />
          </linearGradient>
        </defs>
        <path
          d="M16 2.5L28 9.25V22.75L16 29.5L4 22.75V9.25L16 2.5Z"
          style={{ fill: 'var(--color-bg-surface)' }}
          stroke={`url(#${gradId})`}
          strokeWidth="1.8"
        />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fill={`url(#${gradId})`}
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="-0.4"
          style={{ fontFamily: 'var(--font-primary)' }}
        >
          ESG
        </text>
      </svg>
      {showWordmark && (
        <span className={styles.wordmark} style={{ fontSize: `${Math.round(size * 0.58)}px` }}>
          <span className={styles.brand}>ESG</span>Antall
        </span>
      )}
    </span>
  );
}
