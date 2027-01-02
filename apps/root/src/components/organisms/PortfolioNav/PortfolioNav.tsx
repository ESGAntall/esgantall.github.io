'use client';

import { LanguageSwitcher, NavBar, ThemeToggle } from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import { SITE_CONFIG } from '@/lib/seo';
import { portfolioCopy } from '@/lib/i18n';
import { getAppUrl } from '@/lib/appUrls';
import styles from './PortfolioNav.module.scss';
import type { PortfolioNavProps } from './PortfolioNav.types';

export default function PortfolioNav({ active = 'home' }: PortfolioNavProps) {
  const { common, pick } = useI18n();

  return (
    <NavBar
      brandHref="/"
      className={styles.navOverride}
      links={[
        { label: pick(portfolioCopy.nav.services), href: '/#services' },
        { label: common.nav.about, href: '/#about' },
        { label: pick(portfolioCopy.nav.experience), href: '/#experience' },
        { label: common.nav.projects, href: '/#projects' },
        { label: common.nav.uiSystem, href: getAppUrl('ui') },
        { label: common.nav.faq, href: '/#faq' },
      ]}
      rightSlot={
        <>
          <a
            href={SITE_CONFIG.cvUrl}
            download={SITE_CONFIG.cvFileName}
            className={styles.cvLink}
          >
            ↓ {pick(portfolioCopy.nav.downloadCv)}
          </a>
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="/chat/"
            className={styles.cta}
            aria-current={active === 'chat' ? 'page' : undefined}
          >
            {pick(portfolioCopy.nav.consultant)} →
          </a>
        </>
      }
    />
  );
}
