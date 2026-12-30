'use client';

import Link from 'next/link';
import { Badge, Button, Card } from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import DocsLayout from '@/components/organisms/DocsLayout';
import { COMPONENT_REGISTRY } from '@/lib/registry';
import { showcaseCopy } from '@/lib/i18n';

export default function ShowcaseHomePage() {
  const { pick } = useI18n();

  return (
    <DocsLayout activeSlug="overview">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)', maxWidth: 980 }}>
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <Badge variant="cyan">{pick(showcaseCopy.hero.badge)}</Badge>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', lineHeight: 1.08 }}>
            {pick(showcaseCopy.hero.title)}
          </h1>
          <p style={{ maxWidth: 700, fontSize: 'var(--text-lg)' }}>
            {pick(showcaseCopy.hero.subtitle)}
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Link href="/components/button">
              <Button size="lg">{pick(showcaseCopy.hero.exploreComponents)}</Button>
            </Link>
            <Link href="/foundations">
              <Button size="lg" variant="secondary">
                {pick(showcaseCopy.hero.viewFoundations)}
              </Button>
            </Link>
          </div>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          <Card glow>
            <Badge variant="blue">Atomic Design</Badge>
            <h3 style={{ marginTop: 'var(--space-3)' }}>34 Components</h3>
            <p style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)' }}>
              14 Atoms, 16 Molecules, 4 Organisms — 4 files each with strict TypeScript.
            </p>
          </Card>
          <Card glow>
            <Badge variant="purple">Dual Theme</Badge>
            <h3 style={{ marginTop: 'var(--space-3)' }}>Light Default + Dark</h3>
            <p style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)' }}>
              Zero-FOUC ThemeScript + semantic CSS tokens synced across all monorepo apps.
            </p>
          </Card>
          <Card glow>
            <Badge variant="success">Bilingual</Badge>
            <h3 style={{ marginTop: 'var(--space-3)' }}>EN &amp; VI Ready</h3>
            <p style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)' }}>
              Shared @esgantall/i18n engine synced across tabs via localStorage.
            </p>
          </Card>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <h2>Component Catalog</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 'var(--space-4)',
            }}
          >
            {COMPONENT_REGISTRY.map((comp) => (
              <Link
                key={comp.slug}
                href={`/components/${comp.slug}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <Card glow style={{ height: '100%' }}>
                  <Badge variant={comp.category === 'atoms' ? 'cyan' : comp.category === 'molecules' ? 'blue' : 'purple'} size="sm">
                    {comp.category}
                  </Badge>
                  <h4 style={{ marginTop: 'var(--space-3)' }}>{comp.name}</h4>
                  <p style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)' }}>
                    {pick(comp.summary)}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </DocsLayout>
  );
}
