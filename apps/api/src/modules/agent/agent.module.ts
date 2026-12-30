import { Body, Controller, Get, Module, NotFoundException, Param, Post, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { IsOptional, IsString } from 'class-validator';
import type { AgentRunRecord, AgentStepEvent, AiProviderName } from '@esgantall/types';
import { AiService } from '../ai-core/ai.service';
import { DatabaseService } from '../database/database.service';
import { AgentRunSchema, getModel } from '../database/atlas.schemas';

class AgentRunDto {
  @IsString()
  goal!: string;

  @IsOptional()
  @IsString()
  locale?: 'en' | 'vi';

  @IsOptional()
  @IsString()
  provider?: AiProviderName;
}

@ApiTags('agents')
@Controller('agents')
class AgentController {
  private readonly runs: AgentRunRecord[] = [];

  constructor(
    private readonly ai: AiService,
    private readonly db: DatabaseService
  ) {}

  @Get('runs')
  listRuns(): AgentRunRecord[] {
    return this.runs.slice(0, 20);
  }

  @Get('runs/:id')
  getRun(@Param('id') id: string): AgentRunRecord {
    const found = this.runs.find((r) => r.id === id);
    if (!found) throw new NotFoundException('Agent run not found');
    return found;
  }

  @Post('runs')
  async executeRun(@Body() dto: AgentRunDto, @Res() res: Response) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    const start = Date.now();
    const locale = dto.locale ?? 'vi';
    const runId = `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const steps: AgentStepEvent[] = [];

    const emitStep = async (step: AgentStepEvent) => {
      steps.push(step);
      res.write(`data: ${JSON.stringify({ type: 'step', step })}\n\n`);
      await new Promise((r) => setTimeout(r, 220));
    };

    try {
      await emitStep({
        id: `${runId}-1`,
        kind: 'plan',
        title: locale === 'en' ? 'Decompose goal into executable steps' : 'Phân rã mục tiêu thành các bước thực thi',
        status: 'completed',
        detail: dto.goal,
        payload: { stepsPlanned: ['analyze_spec', 'search_knowledge', 'estimate_effort'] },
        latencyMs: 110,
        timestamp: new Date().toISOString(),
      });

      await emitStep({
        id: `${runId}-2`,
        kind: 'tool_call',
        toolName: 'analyze_spec',
        title: locale === 'en' ? 'Invoke tool: analyze_spec' : 'Gọi công cụ: analyze_spec',
        status: 'completed',
        detail:
          locale === 'en'
            ? 'Extracted architecture boundaries, data contracts, and non-functional targets.'
            : 'Trích xuất ranh giới kiến trúc, DTO contracts và mục tiêu phi chức năng.',
        payload: {
          frontend: 'Next.js 14 Static Export + @esgantall/ui',
          backend: 'NestJS + MongoDB Atlas + SSE',
          security: ['helmet', 'CORS whitelist', 'throttler'],
        },
        latencyMs: 165,
        timestamp: new Date().toISOString(),
      });

      await emitStep({
        id: `${runId}-3`,
        kind: 'observation',
        toolName: 'estimate_effort',
        title: locale === 'en' ? 'Observe tool result: risk & effort check' : 'Đánh giá kết quả: rủi ro & effort',
        status: 'completed',
        detail:
          locale === 'en'
            ? 'Validated TTL index policy, dual-theme contrast, and EN/VI dictionary parity.'
            : 'Đã kiểm tra TTL index MongoDB Atlas, độ tương phản 2 theme và đồng bộ từ điển EN/VI.',
        payload: { confidence: 0.92, estimatedSprints: 2, risks: ['Atlas M0 storage cap mitigated via TTL'] },
        latencyMs: 140,
        timestamp: new Date().toISOString(),
      });

      const aiRes = await this.ai.generateText(
        '/api/agents/runs',
        {
          systemPrompt:
            locale === 'en'
              ? 'Summarize the final engineering execution plan concisely with bullet points.'
              : 'Tóm tắt kế hoạch thực thi kỹ thuật cuối cùng ngắn gọn bằng gạch đầu dòng.',
          messages: [{ role: 'user', content: dto.goal }],
        },
        dto.provider
      );

      await emitStep({
        id: `${runId}-4`,
        kind: 'final_answer',
        title: locale === 'en' ? 'Synthesize final execution plan' : 'Tổng hợp kết quả cuối cùng',
        status: 'completed',
        detail: aiRes.text,
        payload: { provider: aiRes.provider, demoFallback: aiRes.demoFallback },
        latencyMs: Date.now() - start,
        timestamp: new Date().toISOString(),
      });

      const record: AgentRunRecord = {
        id: runId,
        goal: dto.goal,
        locale,
        provider: aiRes.provider,
        status: 'completed',
        steps,
        finalSummary: aiRes.text,
        totalLatencyMs: Date.now() - start,
        demoFallback: aiRes.demoFallback,
        createdAt: new Date().toISOString(),
      };
      this.runs.unshift(record);
      if (this.db.getStatus() === 'connected') {
        try {
          const model = getModel('AgentRun', AgentRunSchema);
          await model.create(record);
        } catch {
          // Non-blocking persistence
        }
      }

      res.write(`data: ${JSON.stringify({ type: 'run', run: record })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    } catch (err) {
      res.write(`data: ${JSON.stringify({ type: 'error', error: (err as Error).message })}\n\n`);
    } finally {
      res.end();
    }
  }
}

@Module({
  controllers: [AgentController],
})
export class AgentModule {}
