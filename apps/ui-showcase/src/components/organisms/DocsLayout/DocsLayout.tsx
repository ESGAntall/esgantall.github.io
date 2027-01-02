'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AppShell,
  CommandPalette,
  LanguageSwitcher,
  Logo,
  NavBar,
  ThemeToggle,
  resolveAppUrl,
  type CommandItem,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import { COMPONENT_REGISTRY, type ComponentCategory } from '@/lib/registry';
import { showcaseCopy } from '@/lib/i18n';
import styles from './DocsLayout.module.scss';
import type { DocsLayoutProps } from './DocsLayout.types';

const CATEGORIES: ComponentCategory[] = ['atoms', 'molecules', 'organisms'];

const PORTFOLIO_URL = resolveAppUrl('root', {
  useVercelUrls: process.env.NEXT_PUBLIC_USE_VERCEL_URLS === '1',
  origins: { root: process.env.NEXT_PUBLIC_ROOT_APP_URL },
});

export default function DocsLayout({ children, activeSlug }: DocsLayoutProps) {
  const { pick, common } = useI18n();
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const commandItems = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      { id: 'overview', label: pick(showcaseCopy.nav.overview), category: 'Docs', href: '/ui/' },
      { id: 'foundations', label: pick(showcaseCopy.nav.foundations), category: 'Docs', href: '/ui/foundations/' },
      { id: 'patterns', label: pick(showcaseCopy.nav.patterns), category: 'Docs', href: '/ui/patterns/' },
      { id: 'portfolio', label: common.nav.backToPortfolio, category: 'Cross-App', href: PORTFOLIO_URL },
    ];
    return [
      ...base,
      ...COMPONENT_REGISTRY.map((comp) => ({
        id: comp.slug,
        label: comp.name,
        category: comp.category,
        href: `/ui/components/${comp.slug}/`,
      })),
    ];
  }, [pick, common.nav.backToPortfolio]);

  const topbar = (
    <NavBar
      brandHref="/ui/"
      brandSlot={
        <span className={styles.brandWrap}>
          <Logo size={26} showWordmark />
          <span className={styles.brandTag}>UI</span>
        </span>
      }
      links={[
        { label: pick(showcaseCopy.nav.overview), href: '/ui/', active: activeSlug === 'overview' },
        { label: pick(showcaseCopy.nav.foundations), href: '/ui/foundations/', active: activeSlug === 'foundations' },
        { label: pick(showcaseCopy.nav.patterns), href: '/ui/patterns/', active: activeSlug === 'patterns' },
        { label: common.nav.portfolio, href: PORTFOLIO_URL },
      ]}
      rightSlot={
        <>
          <button
            type="button"
            className={styles.searchBtn}
            onClick={() => setCmdOpen(true)}
          >
            {pick(showcaseCopy.searchPlaceholder)}
          </button>
          <LanguageSwitcher />
          <ThemeToggle />
        </>
      }
    />
  );

  const sidebar = (
    <nav className={styles.sidebarNav} aria-label="Design system navigation">
      <div>
        <div className={styles.groupTitle}>Getting Started</div>
        <ul className={styles.navList}>
          <li>
            <Link href="/" className={styles.navLink} data-active={activeSlug === 'overview'}>
              {pick(showcaseCopy.nav.overview)}
            </Link>
          </li>
          <li>
            <Link href="/foundations" className={styles.navLink} data-active={activeSlug === 'foundations'}>
              {pick(showcaseCopy.nav.foundations)}
            </Link>
          </li>
          <li>
            <Link href="/patterns" className={styles.navLink} data-active={activeSlug === 'patterns'}>
              {pick(showcaseCopy.nav.patterns)}
            </Link>
          </li>
        </ul>
      </div>

      {CATEGORIES.map((category) => (
        <div key={category}>
          <div className={styles.groupTitle}>{pick(showcaseCopy.nav[category])}</div>
          <ul className={styles.navList}>
            {COMPONENT_REGISTRY.filter((c) => c.category === category).map((comp) => (
              <li key={comp.slug}>
                <Link
                  href={`/components/${comp.slug}`}
                  className={styles.navLink}
                  data-active={activeSlug === comp.slug}
                >
                  {comp.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <AppShell topbar={topbar} sidebar={sidebar}>
        {children}
      </AppShell>
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        items={commandItems}
        placeholder={pick(showcaseCopy.searchPlaceholder)}
      />
    </>
  );
}
