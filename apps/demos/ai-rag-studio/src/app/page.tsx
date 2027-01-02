'use client';

import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  ChatBubble,
  EmptyState,
  Input,
  InputBar,
  LanguageSwitcher,
  NavBar,
  Select,
  Textarea,
  ThemeToggle,
  resolveAppUrl,
  useToast,
  type AppKey,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { AiProviderName, ChatMessage, RagCitation, RagDocument } from '@esgantall/types';

const appUrl = (key: AppKey) =>
  resolveAppUrl(key, {
    useVercelUrls: process.env.NEXT_PUBLIC_USE_VERCEL_URLS === '1',
    origins: {
      root: process.env.NEXT_PUBLIC_ROOT_APP_URL,
      ui: process.env.NEXT_PUBLIC_UI_SHOWCASE_URL,
      rag: process.env.NEXT_PUBLIC_DEMO_RAG_URL,
      agent: process.env.NEXT_PUBLIC_DEMO_AGENT_URL,
      taskflow: process.env.NEXT_PUBLIC_DEMO_TASKFLOW_URL,
      analytics: process.env.NEXT_PUBLIC_DEMO_ANALYTICS_URL,
    },
  });

const SEED_DOCS: RagDocument[] = [
  {
    id: 'doc-1',
    title: 'Nguyễn Hoàng Gia Thức — CV & Experience',
    sourceType: 'markdown',
    language: 'en',
    chunkCount: 4,
    status: 'indexed',
    tags: ['cv', 'frontend', 'vieon'],
    preview: '5+ years Senior Frontend Engineer: DatVietVAC (VieON OTT, Rap Việt 4), AEYES, NAMI Foundation, LOFIVN (Cofounder), FPL (Web Backend, 2026–2028) & HCMC Open University (2017–2021).',
    createdAt: '2026-12-30T00:00:00Z',
  },
  {
    id: 'doc-2',
    title: 'MongoDB Atlas & Multi-Provider AI',
    sourceType: 'markdown',
    language: 'vi',
    chunkCount: 3,
    status: 'indexed',
    tags: ['nestjs', 'mongodb', 'ai'],
    preview: 'Backend NestJS dùng TTL Index 7 ngày bảo vệ MongoDB Atlas M0 và điều phối Google Gemini AI / Mock Fallback.',
    createdAt: '2026-12-30T00:00:00Z',
  },
];

export default function RagStudioPage() {
  const { locale, common } = useI18n();
  const toast = useToast();
  const [docs, setDocs] = useState<RagDocument[]>(SEED_DOCS);
  const [provider, setProvider] = useState<AiProviderName>('gemini');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [citations, setCitations] = useState<RagCitation[]>([]);
  const [telemetry, setTelemetry] = useState<{
    provider: string;
    searchMode: string;
    latencyMs: number;
    retrievedChunks: number;
    tokens: number;
    demoFallback: boolean;
  } | null>(null);
  const [streaming, setStreaming] = useState(false);

  const handleAddDoc = async () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
    try {
      if (apiBase) {
        const res = await fetch(`${apiBase}/api/rag/documents`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: newTitle, content: newContent, language: locale, sourceType: 'text' }),
        });
        if (res.ok) {
          const created = (await res.json()) as RagDocument;
          setDocs((prev) => [created, ...prev]);
        }
      } else {
        setDocs((prev) => [
          {
            id: `local-${Date.now()}`,
            title: newTitle,
            sourceType: 'text',
            language: locale,
            chunkCount: Math.max(1, Math.ceil(newContent.split(/\s+/).length / 40)),
            status: 'indexed',
            tags: ['custom'],
            preview: newContent.slice(0, 130),
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
      setNewTitle('');
      setNewContent('');
      toast.push({ status: 'success', title: locale === 'vi' ? 'Đã lập chỉ mục tài liệu' : 'Document indexed' });
    } catch {
      toast.push({ status: 'warning', title: common.status.demoMode });
    }
  };

  const handleQuery = async (question: string) => {
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', content: question, createdAt: new Date().toISOString() };
    const aiId = `a-${Date.now()}`;
    setMessages((prev) => [...prev, userMsg, { id: aiId, role: 'assistant', content: '', createdAt: new Date().toISOString() }]);
    setStreaming(true);
    const start = Date.now();
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');

    try {
      if (!apiBase) throw new Error('DEMO');
      const res = await fetch(`${apiBase}/api/rag/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, locale, provider, topK: 3 }),
      });
      if (!res.ok || !res.body) throw new Error('API_ERR');
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop() ?? '';
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const ev = JSON.parse(line.slice(6));
          if (ev.type === 'citations') setCitations(ev.citations);
          if (ev.type === 'telemetry') setTelemetry(ev.telemetry);
          if (ev.type === 'delta') {
            setMessages((prev) => prev.map((m) => (m.id === aiId ? { ...m, content: m.content + ev.text } : m)));
          }
        }
      }
    } catch {
      const localCites: RagCitation[] = docs.slice(0, 2).map((d, i) => ({
        chunkId: `${d.id}-c${i}`,
        documentId: d.id,
        documentTitle: d.title,
        snippet: d.preview,
        score: Number((0.92 - i * 0.11).toFixed(2)),
      }));
      setCitations(localCites);
      const answer =
        locale === 'vi'
          ? `Dựa trên các nguồn đã truy xuất [1][2]: ESGAntall tổ chức monorepo gồm @esgantall/ui (Sáng mặc định + Dark Tech), @esgantall/i18n (EN/VI) và backend NestJS + MongoDB Atlas với TTL Index 7 ngày cùng lớp AI đa provider.`
          : `Based on retrieved sources [1][2]: ESGAntall combines a pnpm/Turborepo monorepo, @esgantall/ui (Light default + Dark Tech), @esgantall/i18n (EN/VI), and a NestJS + MongoDB Atlas backend with 7-day TTL indexes and multi-provider AI orchestration.`;
      for (const word of answer.split(/(\s+)/)) {
        setMessages((prev) => prev.map((m) => (m.id === aiId ? { ...m, content: m.content + word } : m)));
        await new Promise((r) => setTimeout(r, 12));
      }
      setTelemetry({
        provider: 'mock',
        searchMode: 'hybrid-keyword',
        latencyMs: Date.now() - start,
        retrievedChunks: localCites.length,
        tokens: 148,
        demoFallback: true,
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <NavBar
        brandHref={appUrl('root')}
        links={[
          { label: common.nav.backToPortfolio, href: appUrl('root') },
          { label: common.nav.uiSystem, href: appUrl('ui') },
          { label: 'RAG Studio', href: appUrl('rag'), active: true },
          { label: 'Agent Flow', href: appUrl('agent') },
          { label: 'TaskFlow', href: appUrl('taskflow') },
          { label: 'Analytics', href: appUrl('analytics') },
        ]}
        rightSlot={
          <>
            <Badge variant={process.env.NEXT_PUBLIC_API_URL ? 'success' : 'warning'} size="sm">
              {process.env.NEXT_PUBLIC_API_URL ? common.status.liveApi : common.status.demoMode}
            </Badge>
            <LanguageSwitcher />
            <ThemeToggle />
          </>
        }
      />

      <main style={{ maxWidth: 1360, width: '100%', margin: '0 auto', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <Badge variant="cyan">Demo 01 · AI-Native RAG</Badge>
            <h1 style={{ fontSize: 'var(--text-3xl)', marginTop: 'var(--space-2)' }}>
              AI Knowledge Base &amp; RAG Studio
            </h1>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              {locale === 'vi'
                ? 'Ingest tài liệu, truy xuất Vector/Hybrid trên MongoDB Atlas và streaming câu trả lời kèm trích dẫn.'
                : 'Ingest documents, run Vector/Hybrid retrieval on MongoDB Atlas, and stream grounded answers with citations.'}
            </p>
          </div>
          <Select
            label="AI Provider"
            value={provider}
            onChange={(e) => setProvider(e.target.value as AiProviderName)}
            options={[
              { label: 'Google Gemini (2.0 Flash)', value: 'gemini' },
              { label: 'Demo Mock', value: 'mock' },
            ]}
          />
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-5)', alignItems: 'start' }}>
          {/* Column 1: Document Library & Ingestion */}
          <Card padding="sm" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <h3>{locale === 'vi' ? 'Kho tài liệu' : 'Document Library'} ({docs.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <Input
                placeholder={locale === 'vi' ? 'Tiêu đề tài liệu...' : 'Document title...'}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <Textarea
                placeholder={locale === 'vi' ? 'Dán nội dung kỹ thuật để chunk & index...' : 'Paste technical content to chunk & index...'}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              />
              <Button size="sm" onClick={handleAddDoc}>
                {locale === 'vi' ? '+ Thêm & Index tài liệu' : '+ Ingest & Index'}
              </Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {docs.map((doc) => (
                <Card key={doc.id} padding="sm" style={{ background: 'var(--color-bg-elevated)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                    <strong style={{ fontSize: 'var(--text-sm)' }}>{doc.title}</strong>
                    <Badge size="sm" variant="blue">{doc.chunkCount} chunks</Badge>
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', marginTop: 'var(--space-1)' }}>{doc.preview}</p>
                </Card>
              ))}
            </div>
          </Card>

          {/* Column 2: Grounded Streaming Chat */}
          <Card padding="sm" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <h3>{locale === 'vi' ? 'Hỏi đáp kèm trích dẫn' : 'Grounded Q&A'}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', minHeight: 280, maxHeight: 440, overflowY: 'auto' }}>
              {messages.length === 0 ? (
                <EmptyState
                  title={locale === 'vi' ? 'Sẵn sàng truy vấn RAG' : 'Ready for RAG queries'}
                  description={locale === 'vi' ? 'Thử hỏi: "MongoDB Atlas TTL index hoạt động ra sao?"' : 'Try asking: "How is the ESGAntall monorepo structured?"'}
                />
              ) : (
                messages.map((m, i) => (
                  <ChatBubble key={m.id} message={m} isStreaming={streaming && i === messages.length - 1} />
                ))
              )}
            </div>
            <InputBar
              onSend={handleQuery}
              disabled={streaming}
              placeholder={locale === 'vi' ? 'Đặt câu hỏi dựa trên kho tài liệu...' : 'Ask a question over indexed docs...'}
              sendLabel={common.actions.send}
            />
          </Card>

          {/* Column 3: Citations & Telemetry */}
          <Card padding="sm" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <h3>{locale === 'vi' ? 'Trích dẫn & Telemetry' : 'Citations & Telemetry'}</h3>
            {telemetry && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
                <Card padding="sm" style={{ background: 'var(--color-bg-elevated)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>Latency</span>
                  <div style={{ fontWeight: 700 }}>{telemetry.latencyMs} ms</div>
                </Card>
                <Card padding="sm" style={{ background: 'var(--color-bg-elevated)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>Tokens</span>
                  <div style={{ fontWeight: 700 }}>{telemetry.tokens}</div>
                </Card>
                <Card padding="sm" style={{ background: 'var(--color-bg-elevated)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>Mode</span>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-xs)' }}>{telemetry.searchMode}</div>
                </Card>
                <Card padding="sm" style={{ background: 'var(--color-bg-elevated)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>Provider</span>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-xs)' }}>{telemetry.provider}</div>
                </Card>
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {citations.length === 0 ? (
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>
                  {locale === 'vi' ? 'Các đoạn nguồn trích dẫn sẽ xuất hiện tại đây.' : 'Retrieved source chunks will appear here.'}
                </p>
              ) : (
                citations.map((c, idx) => (
                  <Card key={c.chunkId} padding="sm" style={{ background: 'var(--color-bg-elevated)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Badge size="sm" variant="cyan">[{idx + 1}] {c.documentTitle}</Badge>
                      <span style={{ fontFamily: 'var(--font-secondary)', fontSize: 'var(--text-xs)', color: 'var(--color-success)' }}>
                        {c.score}
                      </span>
                    </div>
                    <p style={{ fontSize: 'var(--text-xs)', marginTop: 'var(--space-2)' }}>{c.snippet}</p>
                  </Card>
                ))
              )}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
