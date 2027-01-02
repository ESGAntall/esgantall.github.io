'use client';

import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CodeBlock,
  EmptyState,
  LanguageSwitcher,
  NavBar,
  Textarea,
  ThemeToggle,
  resolveAppUrl,
  type AppKey,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { AgentRunRecord, AgentStepEvent } from '@esgantall/types';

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

const PRESETS = {
  vi: [
    'Thiết kế kiến trúc RAG đa tenant trên MongoDB Atlas và NestJS',
    'Lên kế hoạch chuyển đổi monolith Next.js sang monorepo Turborepo',
  ],
  en: [
    'Design a multi-tenant RAG architecture on MongoDB Atlas and NestJS',
    'Plan a migration from a single Next.js app to a Turborepo monorepo',
  ],
};

export default function AgentFlowPage() {
  const { locale, common } = useI18n();
  const [goal, setGoal] = useState(PRESETS[locale][0]);
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState<AgentStepEvent[]>([]);
  const [history, setHistory] = useState<AgentRunRecord[]>([]);

  const runAgent = async () => {
    if (!goal.trim()) return;
    setRunning(true);
    setSteps([]);
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
    const startedAt = Date.now();

    try {
      if (!apiBase) throw new Error('DEMO');
      const res = await fetch(`${apiBase}/api/agents/runs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, locale }),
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
          if (ev.type === 'step') setSteps((prev) => [...prev, ev.step]);
          if (ev.type === 'run') setHistory((prev) => [ev.run, ...prev.slice(0, 5)]);
        }
      }
    } catch {
      const demoSteps: AgentStepEvent[] = [
        {
          id: `s1-${Date.now()}`,
          kind: 'plan',
          title: locale === 'vi' ? 'Phân rã mục tiêu thành các bước thực thi' : 'Decompose goal into executable steps',
          status: 'completed',
          detail: goal,
          payload: { stepsPlanned: ['analyze_spec', 'search_knowledge', 'estimate_effort'] },
          latencyMs: 112,
          timestamp: new Date().toISOString(),
        },
        {
          id: `s2-${Date.now()}`,
          kind: 'tool_call',
          toolName: 'analyze_spec',
          title: locale === 'vi' ? 'Gọi công cụ: analyze_spec' : 'Invoke tool: analyze_spec',
          status: 'completed',
          detail: locale === 'vi' ? 'Đã trích xuất ranh giới FE/BE và DTO dùng chung.' : 'Extracted FE/BE boundaries and shared DTO contracts.',
          payload: { frontend: 'Next.js 14 Static Export', backend: 'NestJS + MongoDB Atlas' },
          latencyMs: 168,
          timestamp: new Date().toISOString(),
        },
        {
          id: `s3-${Date.now()}`,
          kind: 'observation',
          toolName: 'estimate_effort',
          title: locale === 'vi' ? 'Quan sát & Kiểm tra rủi ro' : 'Observation & Guardrail Check',
          status: 'completed',
          detail: locale === 'vi' ? 'Đã kiểm tra TTL index Atlas M0 và contrast WCAG AA.' : 'Validated Atlas M0 TTL indexes and WCAG AA contrast.',
          payload: { confidence: 0.93, sprints: 2 },
          latencyMs: 135,
          timestamp: new Date().toISOString(),
        },
        {
          id: `s4-${Date.now()}`,
          kind: 'final_answer',
          title: locale === 'vi' ? 'Tổng hợp kế hoạch hoàn chỉnh' : 'Final Synthesized Execution Plan',
          status: 'completed',
          detail:
            locale === 'vi'
              ? '1) Chốt DTO tại @esgantall/types\n2) Triển khai service NestJS + Atlas TTL index\n3) Ghép UI song ngữ EN/VI với Light default + Dark mode.'
              : '1) Lock DTOs in @esgantall/types\n2) Build NestJS services with Atlas TTL indexes\n3) Compose EN/VI UI with Light default & Dark mode.',
          payload: { mode: 'demo-fallback' },
          latencyMs: Date.now() - startedAt,
          timestamp: new Date().toISOString(),
        },
      ];
      for (const s of demoSteps) {
        setSteps((prev) => [...prev, s]);
        await new Promise((r) => setTimeout(r, 260));
      }
      setHistory((prev) => [
        {
          id: `run-${Date.now()}`,
          goal,
          locale,
          provider: 'mock',
          status: 'completed',
          steps: demoSteps,
          finalSummary: demoSteps[3].detail,
          totalLatencyMs: Date.now() - startedAt,
          demoFallback: true,
          createdAt: new Date().toISOString(),
        },
        ...prev.slice(0, 5),
      ]);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <NavBar
        brandHref={appUrl('root')}
        links={[
          { label: common.nav.backToPortfolio, href: appUrl('root') },
          { label: common.nav.uiSystem, href: appUrl('ui') },
          { label: 'RAG Studio', href: appUrl('rag') },
          { label: 'Agent Flow', href: appUrl('agent'), active: true },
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

      <main style={{ maxWidth: 1200, width: '100%', margin: '0 auto', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <header>
          <Badge variant="purple">Demo 02 · Agentic AI</Badge>
          <h1 style={{ fontSize: 'var(--text-3xl)', marginTop: 'var(--space-2)' }}>
            AI Agent Workflow &amp; Tool-Use Visualizer
          </h1>
          <p style={{ fontSize: 'var(--text-sm)' }}>
            {locale === 'vi'
              ? 'Theo dõi trực tiếp vòng lặp Plan → Tool Call → Observation → Final Output qua SSE stream.'
              : 'Observe live agent execution across Plan → Tool Call → Observation → Final Output via SSE.'}
          </p>
        </header>

        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <Textarea
              label={locale === 'vi' ? 'Mục tiêu cho AI Agent' : 'Agent Goal'}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center' }}>
              <Button onClick={runAgent} loading={running}>
                {locale === 'vi' ? 'Chạy Agent Workflow' : 'Run Agent Workflow'}
              </Button>
              {PRESETS[locale].map((preset) => (
                <Button key={preset} size="sm" variant="secondary" onClick={() => setGoal(preset)}>
                  Preset
                </Button>
              ))}
            </div>
          </div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(260px, 1fr)', gap: 'var(--space-5)', alignItems: 'start' }}>
          <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <h3>{locale === 'vi' ? 'Timeline Thực thi' : 'Execution Trace Timeline'}</h3>
            {steps.length === 0 ? (
              <EmptyState
                title={locale === 'vi' ? 'Chưa có lượt chạy' : 'No trace running'}
                description={locale === 'vi' ? 'Nhấn "Chạy Agent Workflow" để xem từng bước gọi tool.' : 'Click "Run Agent Workflow" to watch live tool execution.'}
              />
            ) : (
              steps.map((step, i) => (
                <Card key={step.id} glow padding="sm">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <Badge
                        size="sm"
                        variant={
                          step.kind === 'plan'
                            ? 'blue'
                            : step.kind === 'tool_call'
                            ? 'purple'
                            : step.kind === 'observation'
                            ? 'warning'
                            : 'success'
                        }
                      >
                        {i + 1} · {step.kind}
                      </Badge>
                      <strong style={{ fontSize: 'var(--text-sm)' }}>{step.title}</strong>
                    </div>
                    <span style={{ fontFamily: 'var(--font-secondary)', fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>
                      {step.latencyMs} ms
                    </span>
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)', whiteSpace: 'pre-wrap' }}>
                    {step.detail}
                  </p>
                  {step.payload && (
                    <div style={{ marginTop: 'var(--space-3)' }}>
                      <CodeBlock
                        language="json"
                        title={step.toolName || 'payload'}
                        code={JSON.stringify(step.payload, null, 2)}
                      />
                    </div>
                  )}
                </Card>
              ))
            )}
          </section>

          <Card padding="sm" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <h3>{locale === 'vi' ? 'Lịch sử Run' : 'Run History'}</h3>
            {history.length === 0 ? (
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>
                {locale === 'vi' ? 'Các trace hoàn tất sẽ lưu tại đây.' : 'Completed traces appear here.'}
              </p>
            ) : (
              history.map((run) => (
                <Card
                  key={run.id}
                  padding="sm"
                  glow
                  onClick={() => setSteps(run.steps)}
                  style={{ background: 'var(--color-bg-elevated)' }}
                >
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>{run.goal.slice(0, 72)}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    <Badge size="sm" variant="neutral">{run.steps.length} steps</Badge>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>{run.totalLatencyMs} ms</span>
                  </div>
                </Card>
              ))
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}
