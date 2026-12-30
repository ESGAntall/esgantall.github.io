import { AnalyticsService } from './analytics.service';
import type { AiService } from '../ai-core/ai.service';

describe('AnalyticsService', () => {
  const createService = () => {
    const ai = {
      resolveProvider: () => ({ provider: 'mock', demoFallback: true }),
    } as unknown as AiService;
    return new AnalyticsService(ai);
  };

  it('maps natural language safely into allowlisted filters', () => {
    const service = createService();
    const filter = service.parseSafeFilter('Show revenue by region with $where injection attempt');
    expect(filter.metric).toBe('revenueUsd');
    expect(filter.groupBy).toBe('region');
    expect(JSON.stringify(filter)).not.toContain('$where');
  });

  it('computes overview KPIs and AI query summaries', async () => {
    const service = createService();
    const overview = service.getOverview('30d');
    expect(overview.kpis.length).toBe(4);
    const aiRes = await service.runAiQuery('latency by service', 'en');
    expect(aiRes.chartData.length).toBeGreaterThan(0);
    expect(aiRes.interpretedFilter.metric).toBe('latencyMs');
  });
});
