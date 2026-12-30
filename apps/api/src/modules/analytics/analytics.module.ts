import { Body, Controller, Get, Module, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { AnalyticsService } from './analytics.service';

class AnalyticsAiQueryDto {
  @IsString()
  question!: string;

  @IsOptional()
  @IsString()
  locale?: 'en' | 'vi';
}

@ApiTags('analytics')
@Controller('analytics')
class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Get('overview')
  getOverview(@Query('range') range?: '7d' | '30d' | '90d') {
    return this.analytics.getOverview(range ?? '30d');
  }

  @Get('events')
  getEvents() {
    return this.analytics.getEvents();
  }

  @Post('ai-query')
  aiQuery(@Body() dto: AnalyticsAiQueryDto) {
    return this.analytics.runAiQuery(dto.question, dto.locale ?? 'vi');
  }
}

@Module({
  providers: [AnalyticsService],
  controllers: [AnalyticsController],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
