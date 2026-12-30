'use client';

import { Badge, Card, CodeBlock, useToast } from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import DocsLayout from '@/components/organisms/DocsLayout';
import { COLOR_TOKENS } from '@/lib/registry';
import { showcaseCopy } from '@/lib/i18n';

export default function FoundationsPage() {
  const { pick, common } = useI18n();
  const toast = useToast();

  const copyToken = async (tokenName: string) => {
    try {
      await navigator.clipboard.writeText(`var(${tokenName})`);
      toast.push({ status: 'success', title: common.status.copied, description: `var(${tokenName})` });
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <DocsLayout activeSlug="foundations">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)', maxWidth: 980 }}>
        <header>
          <Badge variant="purple">Foundations</Badge>
          <h1 style={{ marginTop: 'var(--space-3)' }}>{pick(showcaseCopy.foundations.title)}</h1>
          <p style={{ marginTop: 'var(--space-3)', maxWidth: 720 }}>
            {pick(showcaseCopy.foundations.subtitle)}
          </p>
        </header>

        <section>
          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--text-2xl)' }}>
            {pick(showcaseCopy.foundations.colors)}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
              gap: 'var(--space-4)',
            }}
          >
            {COLOR_TOKENS.map((token) => (
              <Card
                key={token.name}
                glow
                padding="sm"
                onClick={() => copyToken(token.name)}
              >
                <div
                  style={{
                    height: 52,
                    borderRadius: 'var(--radius-md)',
                    background: `var(${token.name})`,
                    border: '1px solid var(--color-border-strong)',
                    marginBottom: 'var(--space-3)',
                  }}
                />
                <div style={{ fontFamily: 'var(--font-secondary)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                  {token.name}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>
                  {token.group} · Click to copy
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--text-2xl)' }}>
            {pick(showcaseCopy.foundations.typography)}
          </h2>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div>
                <Badge size="sm">Space Grotesk — UI &amp; Headings</Badge>
                <h2 style={{ marginTop: 'var(--space-2)' }}>
                  Nguyễn Hoàng Gia Thức · Full-stack &amp; AI
                </h2>
              </div>
              <div>
                <Badge size="sm" variant="blue">JetBrains Mono — Code &amp; Tokens</Badge>
                <p style={{ fontFamily: 'var(--font-secondary)', marginTop: 'var(--space-2)' }}>
                  const theme = &apos;light&apos; | &apos;dark&apos;; // WCAG AA dual-theme tokens
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--text-2xl)' }}>
            {pick(showcaseCopy.foundations.spacing)}
          </h2>
          <CodeBlock
            title="theme-usage.tsx"
            language="tsx"
            code={`import { ThemeScript, ThemeProvider } from '@esgantall/ui';\nimport '@esgantall/ui/styles';\n\n// In RootLayout:\n<head><ThemeScript /></head>\n<body><ThemeProvider defaultTheme="light">{children}</ThemeProvider></body>`}
          />
        </section>
      </div>
    </DocsLayout>
  );
}
