'use client';

import { useI18n } from '@esgantall/i18n';
import { cn } from '../../../lib/cn';
import styles from './LanguageSwitcher.module.scss';
import type { LanguageSwitcherProps } from './LanguageSwitcher.types';

export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { locale, setLocale, common } = useI18n();

  return (
    <div
      role="group"
      aria-label={common.locale.label}
      className={cn(styles.group, className)}
    >
      <button
        type="button"
        className={styles.option}
        data-active={locale === 'vi'}
        onClick={() => setLocale('vi')}
        aria-pressed={locale === 'vi'}
      >
        {common.locale.vi}
      </button>
      <button
        type="button"
        className={styles.option}
        data-active={locale === 'en'}
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
      >
        {common.locale.en}
      </button>
    </div>
  );
}
