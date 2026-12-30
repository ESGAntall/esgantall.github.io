'use client';

import { useI18n } from '@esgantall/i18n';
import { useTheme } from '../../../theme/ThemeProvider';
import { cn } from '../../../lib/cn';
import styles from './ThemeToggle.module.scss';
import type { ThemeToggleProps } from './ThemeToggle.types';

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const { common } = useI18n();
  const label = isDark ? common.theme.switchToLight : common.theme.switchToDark;

  return (
    <button
      type="button"
      className={cn(styles.toggle, className)}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
    </button>
  );
}
