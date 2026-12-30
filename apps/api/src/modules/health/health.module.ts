import { Controller, Get, Module } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { HealthStatus } from '@esgantall/types';
import { DatabaseService } from '../database/database.service';
import { AiService } from '../ai-core/ai.service';

@ApiTags('health')
@Controller('health')
class HealthController {
  private readonly startedAt = Date.now();

  constructor(
    private readonly db: DatabaseService,
    private readonly ai: AiService
  ) {}

  @Get()
  getHealth(): HealthStatus {
    const { provider, demoFallback } = this.ai.resolveProvider();
    return {
      status: 'ok',
      db: this.db.getStatus(),
      aiProvider: provider,
      demoMode: demoFallback,
      uptimeSeconds: Math.floor((Date.now() - this.startedAt) / 1000),
      timestamp: new Date().toISOString(),
    };
  }
}

@Module({
  controllers: [HealthController],
})
export class HealthModule {}
