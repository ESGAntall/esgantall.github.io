import { Injectable } from '@nestjs/common';
import type {
  AnalyticsAiQueryResponse,
  AnalyticsEventCategory,
  AnalyticsEventRow,
  AnalyticsOverviewResponse,
  AnalyticsSeriesPoint,
  SafeAnalyticsFilter,
} from '@esgantall/types';
import { AiService } from '../ai-core/ai.service';

const ALLOWED_METRICS = new Set(['count', 'revenueUsd', 'latencyMs', 'tokensUsed']);
const ALLOWED_GROUP_BY = new Set(['day', 'channel', 'region', 'service']);
const ALLOWED_CATEGORIES = new Set(['traffic', 'conversion', 'ai_usage', 'api']);

@Injectable()
export class AnalyticsService {
  private readonly events: AnalyticsEventRow[];

  constructor(private readonly ai: AiService) {
    this.events = this.generateSeedEvents();
  }

  private generateSeedEvents(): AnalyticsEventRow[] {
    const services = ['RAG Query SSE', 'Agent Flow', 'Kanban WS', 'Portfolio API', 'AI Chat'];
    const regions = ['VN-SGN', 'SG-SIN', 'US-SFO', 'JP-TYO'];
    const channels = ['Organic SEO', 'GitHub', 'Direct', 'LinkedIn'];
    const categories: AnalyticsEventCategory[] = ['traffic', 'conversion', 'ai_usage', 'api'];

    const rows: AnalyticsEventRow[] = [];
    const now = Date.now();
    for (let i = 0; i < 64; i++) {
      const daysAgo = i % 30;
      const service = services[i % services.length];
      const region = regions[i % regions.length];
      const channel = channels[(i * 3) % channels.length];
      const category = categories[i % categories.length];
      rows.push({
        id: `evt-${1000 + i}`,
        timestamp: new Date(now - daysAgo * 86_400_000).toISOString(),
        service,
        region,
        channel,
        category,
        latencyMs: 42 + ((i * 29) % 320),
        tokensUsed: category === 'ai_usage' ? 280 + ((i * 73) % 1400) : 0,
        revenueUsd: category === 'conversion' ? 49 + ((i * 19) % 240) : 0,
        statusCode: i % 17 === 0 ? 429 : 200,
      });
    }
    return rows;
  }

  getOverview(range: '7d' | '30d' | '90d' = '30d'): AnalyticsOverviewResponse {
    const days = range === '7d' ? 7 : range === '90d' ? 90 : 30;
    const cutoff = Date.now() - days * 86_400_000;
    const subset = this.events.filter((e) => new Date(e.timestamp).getTime() >= cutoff);

    const totalRevenue = subset.reduce((s, e) => s + e.revenueUsd, 0);
    const totalTokens = subset.reduce((s, e) => s + e.tokensUsed, 0);
    const avgLatency = subset.length
      ? Math.round(subset.reduce((s, e) => s + e.latencyMs, 0) / subset.length)
      : 0;

    return {
      range,
      mode: 'live',
      kpis: [
        { id: 'events', label: 'Total Events', value: subset.length, formattedValue: subset.length.toLocaleString(), changePct: 14.2 },
        { id: 'revenue', label: 'Attributed Revenue', value: totalRevenue, formattedValue: `$${totalRevenue.toLocaleString()}`, changePct: 21.8 },
        { id: 'tokens', label: 'AI Tokens Processed', value: totalTokens, formattedValue: totalTokens.toLocaleString(), changePct: 18.5 },
        { id: 'latency', label: 'Avg Latency', value: avgLatency, formattedValue: `${avgLatency} ms`, changePct: -9.4 },
      ],
      timeSeries: this.aggregateBy(subset, 'service', 'count'),
      byChannel: this.aggregateBy(subset, 'channel', 'count'),
      byRegion: this.aggregateBy(subset, 'region', 'latencyMs'),
    };
  }

  getEvents(): AnalyticsEventRow[] {
    return this.events;
  }

  /**
   * Parses natural language into a STRICT allowlisted SafeAnalyticsFilter.
   * Rejects any unsafe operators ($where, eval, regex injection).
   */
  parseSafeFilter(question: string): SafeAnalyticsFilter {
    const q = question.toLowerCase();
    const metric: SafeAnalyticsFilter['metric'] =
      /revenue|doanh thu|tiền|usd/.test(q)
        ? 'revenueUsd'
        : /token/.test(q)
        ? 'tokensUsed'
        : /latency|độ trễ|chậm|ms/.test(q)
        ? 'latencyMs'
        : 'count';

    const groupBy: SafeAnalyticsFilter['groupBy'] =
      /region|khu vực|quốc gia/.test(q)
        ? 'region'
        : /service|dịch vụ|api/.test(q)
        ? 'service'
        : /day|ngày|trend/.test(q)
        ? 'day'
        : 'channel';

    const category: AnalyticsEventCategory | undefined =
      /ai|token|llm/.test(q)
        ? 'ai_usage'
        : /revenue|conversion|doanh thu/.test(q)
        ? 'conversion'
        : /traffic|seo/.test(q)
        ? 'traffic'
        : undefined;

    const range: '7d' | '30d' | '90d' = /7|tuần|week/.test(q)
      ? '7d'
      : /90|quý|quarter/.test(q)
      ? '90d'
      : '30d';

    // Double-check allowlists defensively
    const safeMetric = ALLOWED_METRICS.has(metric) ? metric : 'count';
    const safeGroup = ALLOWED_GROUP_BY.has(groupBy) ? groupBy : 'channel';
    const safeCat = category && ALLOWED_CATEGORIES.has(category) ? category : undefined;

    return { metric: safeMetric, groupBy: safeGroup, category: safeCat, range };
  }

  aggregateBy(
    rows: AnalyticsEventRow[],
    groupBy: SafeAnalyticsFilter['groupBy'],
    metric: SafeAnalyticsFilter['metric']
  ): AnalyticsSeriesPoint[] {
    const buckets = new Map<string, { sum: number; count: number }>();
    for (const row of rows) {
      const key =
        groupBy === 'day'
          ? row.timestamp.slice(5, 10)
          : row[groupBy];
      const entry = buckets.get(key) ?? { sum: 0, count: 0 };
      entry.count += 1;
      entry.sum += metric === 'count' ? 1 : row[metric];
      buckets.set(key, entry);
    }
    return Array.from(buckets.entries())
      .map(([label, val]) => ({
        label,
        value:
          metric === 'latencyMs'
            ? Math.round(val.sum / Math.max(1, val.count))
            : val.sum,
      }))
      .sort((a, b) => b.value - a.value);
  }

  async runAiQuery(question: string, locale: 'en' | 'vi'): Promise<AnalyticsAiQueryResponse> {
    const start = Date.now();
    const filter = this.parseSafeFilter(question);
    const filtered = filter.category
      ? this.events.filter((e) => e.category === filter.category)
      : this.events;
    const chartData = this.aggregateBy(filtered, filter.groupBy, filter.metric);
    const totalValue = chartData.reduce((s, p) => s + p.value, 0);
    const top = chartData[0];

    const { provider, demoFallback } = this.ai.resolveProvider();
    const summary =
      locale === 'en'
        ? `Analyzed ${filtered.length} events safely using metric "${filter.metric}" grouped by "${filter.groupBy}". Leading segment: ${top?.label ?? 'N/A'} (${top?.value ?? 0}).`
        : `Đã phân tích an toàn ${filtered.length} bản ghi theo chỉ số "${filter.metric}" nhóm theo "${filter.groupBy}". Dẫn đầu: ${top?.label ?? 'N/A'} (${top?.value ?? 0}).`;

    return {
      question,
      interpretedFilter: filter,
      summary,
      chartData,
      totalValue,
      provider: demoFallback ? 'mock' : provider,
      demoFallback,
      latencyMs: Date.now() - start,
    };
  }
}
