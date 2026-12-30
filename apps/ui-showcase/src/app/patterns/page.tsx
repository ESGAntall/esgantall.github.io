'use client';

import {
  Alert,
  Badge,
  Button,
  Card,
  ChatBubble,
  DataTable,
  EmptyState,
  Input,
  Textarea,
  useToast,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import DocsLayout from '@/components/organisms/DocsLayout';
import { showcaseCopy } from '@/lib/i18n';

export default function PatternsPage() {
  const { pick } = useI18n();
  const toast = useToast();

  return (
    <DocsLayout activeSlug="patterns">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', maxWidth: 980 }}>
        <header>
          <Badge variant="success">Patterns</Badge>
          <h1 style={{ marginTop: 'var(--space-3)' }}>{pick(showcaseCopy.patterns.title)}</h1>
          <p style={{ marginTop: 'var(--space-3)', maxWidth: 720 }}>
            {pick(showcaseCopy.patterns.subtitle)}
          </p>
        </header>

        <Card>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>1. Contact &amp; Lead Form Pattern</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
            <Input label="Name" placeholder="Nguyen Van A" />
            <Input label="Email" type="email" placeholder="hello@example.com" />
          </div>
          <div style={{ marginTop: 'var(--space-4)' }}>
            <Textarea label="Project Brief" placeholder="Next.js + NestJS + MongoDB Atlas + AI..." />
          </div>
          <div style={{ marginTop: 'var(--space-4)' }}>
            <Button onClick={() => toast.push({ status: 'success', title: 'Form submitted (pattern preview)' })}>
              Send Inquiry
            </Button>
          </div>
        </Card>

        <Card>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>2. Dashboard KPI &amp; Table Pattern</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
            <Card padding="sm"><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>P95 Latency</span><h3>142 ms</h3></Card>
            <Card padding="sm"><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>AI Requests</span><h3>18,420</h3></Card>
            <Card padding="sm"><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>Cache Hit</span><h3>94.2%</h3></Card>
          </div>
          <DataTable
            columns={[
              { key: 'service', header: 'Service', sortable: true },
              { key: 'latency', header: 'P95 (ms)', sortable: true, align: 'right' },
              { key: 'health', header: 'Health', render: (r) => <Badge variant="success">{r.health}</Badge> },
            ]}
            rows={[
              { id: '1', service: 'RAG Query SSE', latency: 210, health: 'Healthy' },
              { id: '2', service: 'Agent Orchestrator', latency: 340, health: 'Healthy' },
              { id: '3', service: 'Kanban Socket.IO', latency: 28, health: 'Healthy' },
            ]}
          />
        </Card>

        <Card>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>3. AI Chat &amp; Empty State Pattern</h3>
          <Alert status="info" title="Multi-Provider AI Layer">
            Streams responses via NestJS SSE with automatic Demo Mode fallback.
          </Alert>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBlock: 'var(--space-4)' }}>
            <ChatBubble message={{ id: 'u1', role: 'user', content: 'Explain ESGAntall dual-theme architecture', createdAt: '' }} />
            <ChatBubble message={{ id: 'a1', role: 'assistant', content: 'Light Mode is the default with zero-FOUC ThemeScript, while Dark Mode unlocks the signature cyan/blue/purple dark-tech aesthetic.', createdAt: '' }} />
          </div>
          <EmptyState title="No saved traces yet" description="Run a workflow in AI Agent Flow to see trace history persisted in MongoDB Atlas." />
        </Card>
      </div>
    </DocsLayout>
  );
}
