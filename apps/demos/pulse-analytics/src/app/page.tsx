'use client';

import { useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CodeBlock,
  DataTable,
  Input,
  LanguageSwitcher,
  NavBar,
  ThemeToggle,
  resolveAppUrl,
  useToast,
  type AppKey,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { AnalyticsEventRow, AnalyticsSeriesPoint, SafeAnalyticsFilter } from '@esgantall/types';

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

function makeSeedEvents(): AnalyticsEventRow[] {
  const services = ['RAG Query SSE', 'Agent Flow', 'Kanban WS', 'Portfolio API', 'AI Chat'];
  const regions = ['VN-SGN', 'SG-SIN', 'US-SFO', 'JP-TYO'];
  const channels = ['Organic SEO', 'GitHub', 'Direct', 'LinkedIn'];
  const cats: Array<AnalyticsEventRow['category']> = ['traffic', 'conversion', 'ai_usage', 'api'];

  return Array.from({ length: 48 }, (_, i) => ({
    id: `evt-${1000 + i}`,
    timestamp: `2026-12-${String((i % 28) + 1).padStart(2, '0')}T10:00:00Z`,
    service: services[i % services.length],
    region: regions[i % regions.length],
    channel: channels[(i * 3) % channels.length],
    category: cats[i % cats.length],
    latencyMs: 44 + ((i * 27) % 290),
    tokensUsed: cats[i % cats.length] === 'ai_usage' ? 320 + ((i * 61) % 1200) : 0,
    revenueUsd: cats[i % cats.length] === 'conversion' ? 59 + ((i * 23) % 210) : 0,
    statusCode: i % 15 === 0 ? 429 : 200,
  }));
}

const SEED_EVENTS = makeSeedEvents();

export default function PulseAnalyticsPage() {
  const { locale, common } = useI18n();
  const toast = useToast();
  const [question, setQuestion] = useState(
    locale === 'vi' ? 'Doanh thu theo kênh' : 'Revenue by channel'
  );
  const [summary, setSummary] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<SafeAnalyticsFilter>({
    metric: 'count',
    groupBy: 'channel',
    range: '30d',
  });
  const [chartData, setChartData] = useState<AnalyticsSeriesPoint[]>(() =>
    aggregateLocal(SEED_EVENTS, 'channel', 'count')
  );

  function aggregateLocal(
    rows: AnalyticsEventRow[],
    groupBy: SafeAnalyticsFilter['groupBy'],
    metric: SafeAnalyticsFilter['metric']
  ): AnalyticsSeriesPoint[] {
    const map = new Map<string, { sum: number; count: number }>();
    for (const r of rows) {
      const key = groupBy === 'day' ? r.timestamp.slice(5, 10) : r[groupBy];
      const cur = map.get(key) ?? { sum: 0, count: 0 };
      cur.count += 1;
      cur.sum += metric === 'count' ? 1 : r[metric];
      map.set(key, cur);
    }
    return Array.from(map.entries())
      .map(([label, v]) => ({
        label,
        value: metric === 'latencyMs' ? Math.round(v.sum / Math.max(1, v.count)) : v.sum,
      }))
      .sort((a, b) => b.value - a.value);
  }

  const runAiQuery = async () => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
    try {
      if (!apiBase) throw new Error('DEMO');
      const res = await fetch(`${apiBase}/api/analytics/ai-query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, locale }),
      });
      if (!res.ok) throw new Error('API_ERR');
      const data = await res.json();
      setActiveFilter(data.interpretedFilter);
      setChartData(data.chartData);
      setSummary(data.summary);
    } catch {
      const q = question.toLowerCase();
      const metric: SafeAnalyticsFilter['metric'] = /revenue|doanh thu|usd/.test(q)
        ? 'revenueUsd'
        : /token/.test(q)
        ? 'tokensUsed'
        : /latency|độ trễ/.test(q)
        ? 'latencyMs'
        : 'count';
      const groupBy: SafeAnalyticsFilter['groupBy'] = /region|khu vực/.test(q)
        ? 'region'
        : /service|dịch vụ/.test(q)
        ? 'service'
        : 'channel';
      const nextFilter: SafeAnalyticsFilter = { metric, groupBy, range: '30d' };
      const data = aggregateLocal(SEED_EVENTS, groupBy, metric);
      setActiveFilter(nextFilter);
      setChartData(data);
      setSummary(
        locale === 'vi'
          ? `Phân tích an toàn ${SEED_EVENTS.length} bản ghi theo "${metric}" nhóm theo "${groupBy}". Cao nhất: ${data[0]?.label} (${data[0]?.value}).`
          : `Safely analyzed ${SEED_EVENTS.length} events using "${metric}" grouped by "${groupBy}". Top segment: ${data[0]?.label} (${data[0]?.value}).`
      );
    }
  };

  const exportCsv = () => {
    const header = 'id,timestamp,service,region,channel,category,latencyMs,tokensUsed,revenueUsd,statusCode';
    const body = SEED_EVENTS.map((r) =>
      [r.id, r.timestamp, r.service, r.region, r.channel, r.category, r.latencyMs, r.tokensUsed, r.revenueUsd, r.statusCode].join(',')
    ).join('\n');
    const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pulse-analytics-events.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.push({ status: 'success', title: 'CSV exported' });
  };

  const kpis = useMemo(() => {
    const rev = SEED_EVENTS.reduce((s, r) => s + r.revenueUsd, 0);
    const tok = SEED_EVENTS.reduce((s, r) => s + r.tokensUsed, 0);
    const lat = Math.round(SEED_EVENTS.reduce((s, r) => s + r.latencyMs, 0) / SEED_EVENTS.length);
    return [
      { label: 'Events', value: SEED_EVENTS.length.toString() },
      { label: 'Revenue', value: `$${rev.toLocaleString()}` },
      { label: 'AI Tokens', value: tok.toLocaleString() },
      { label: 'Avg Latency', value: `${lat} ms` },
    ];
  }, []);

  const maxVal = Math.max(1, ...chartData.map((d) => d.value));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <NavBar
        brandHref={appUrl('root')}
        links={[
          { label: common.nav.backToPortfolio, href: appUrl('root') },
          { label: common.nav.uiSystem, href: appUrl('ui') },
          { label: 'RAG Studio', href: appUrl('rag') },
          { label: 'Agent Flow', href: appUrl('agent') },
          { label: 'TaskFlow', href: appUrl('taskflow') },
          { label: 'Analytics', href: appUrl('analytics'), active: true },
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

      <main style={{ maxWidth: 1280, width: '100%', margin: '0 auto', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <Badge variant="success">Demo 04 · MongoDB Aggregation + AI NL-to-Query</Badge>
            <h1 style={{ fontSize: 'var(--text-3xl)', marginTop: 'var(--space-2)' }}>
              Pulse Analytics — Ask Your Data
            </h1>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              {locale === 'vi'
                ? 'Hỏi dữ liệu bằng tiếng Việt/Anh — chuyển thành truy vấn JSON an toàn theo allowlist (chống injection).'
                : 'Query telemetry in EN/VI — mapped safely into strictly allowlisted aggregation filters.'}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={exportCsv}>
            {common.actions.exportCsv}
          </Button>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
          {kpis.map((k) => (
            <Card key={k.label} glow padding="sm">
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>{k.label}</span>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginTop: 4 }}>{k.value}</div>
            </Card>
          ))}
        </div>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: 240 }}>
              <Input
                label={locale === 'vi' ? 'Hỏi dữ liệu bằng ngôn ngữ tự nhiên' : 'Ask Your Data (Natural Language)'}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={locale === 'vi' ? 'VD: Độ trễ theo khu vực, token theo dịch vụ...' : 'e.g. Latency by region, tokens by service...'}
              />
            </div>
            <Button onClick={runAiQuery}>{locale === 'vi' ? 'Phân tích bằng AI' : 'Run Safe Query'}</Button>
          </div>
          {summary && <Alert status="info">{summary}</Alert>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {chartData.map((pt) => (
                <div key={pt.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)' }}>
                    <strong>{pt.label}</strong>
                    <span style={{ fontFamily: 'var(--font-secondary)', color: 'var(--color-cyan)' }}>{pt.value}</span>
                  </div>
                  <div style={{ height: 10, borderRadius: 'var(--radius-full)', background: 'var(--color-bg-elevated)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${Math.max(4, Math.round((pt.value / maxVal) * 100))}%`,
                        height: '100%',
                        background: 'var(--gradient-brand)',
                        borderRadius: 'var(--radius-full)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <CodeBlock
              title="validated-filter.json"
              language="json"
              code={JSON.stringify(activeFilter, null, 2)}
            />
          </div>
        </Card>

        <DataTable<AnalyticsEventRow>
          searchable
          pageSize={8}
          rows={SEED_EVENTS}
          columns={[
            { key: 'id', header: 'ID', sortable: true },
            { key: 'service', header: 'Service', sortable: true },
            { key: 'region', header: 'Region', sortable: true },
            { key: 'channel', header: 'Channel', sortable: true },
            { key: 'latencyMs', header: 'Latency (ms)', sortable: true, align: 'right' },
            { key: 'revenueUsd', header: 'Revenue ($)', sortable: true, align: 'right' },
            {
              key: 'statusCode',
              header: 'Status',
              render: (r) => (
                <Badge size="sm" variant={r.statusCode === 200 ? 'success' : 'warning'}>
                  {r.statusCode}
                </Badge>
              ),
            },
          ]}
        />
      </main>
    </div>
  );
}
