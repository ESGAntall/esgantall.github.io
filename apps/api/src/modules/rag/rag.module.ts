import {
  Body,
  Controller,
  Delete,
  Get,
  Module,
  NotFoundException,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import type { AiProviderName } from '@esgantall/types';
import { RagService } from './rag.service';

class CreateRagDocDto {
  @IsString()
  title!: string;

  @IsString()
  content!: string;

  @IsOptional()
  @IsString()
  sourceType?: 'markdown' | 'text' | 'url';

  @IsOptional()
  @IsString()
  language?: 'en' | 'vi';

  @IsOptional()
  @IsArray()
  tags?: string[];
}

class RagQueryDto {
  @IsString()
  question!: string;

  @IsOptional()
  @IsString()
  locale?: 'en' | 'vi';

  @IsOptional()
  @IsString()
  provider?: AiProviderName;

  @IsOptional()
  @IsNumber()
  topK?: number;
}

@ApiTags('rag')
@Controller('rag')
class RagController {
  constructor(private readonly rag: RagService) {}

  @Get('documents')
  listDocuments() {
    return this.rag.listDocuments();
  }

  @Post('documents')
  addDocument(@Body() dto: CreateRagDocDto) {
    return this.rag.addDocument(dto);
  }

  @Delete('documents/:id')
  removeDocument(@Param('id') id: string) {
    if (!this.rag.deleteDocument(id)) {
      throw new NotFoundException('Document not found');
    }
    return { deleted: true, id };
  }

  @Post('query')
  async queryStream(@Body() dto: RagQueryDto, @Res() res: Response) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    try {
      const result = await this.rag.answerWithCitations({
        question: dto.question,
        locale: dto.locale ?? 'vi',
        provider: dto.provider,
        topK: dto.topK,
      });

      res.write(`data: ${JSON.stringify({ type: 'citations', citations: result.citations })}\n\n`);
      for (const word of result.answer.split(/(\s+)/)) {
        res.write(`data: ${JSON.stringify({ type: 'delta', text: word })}\n\n`);
        await new Promise((r) => setTimeout(r, 14));
      }
      res.write(`data: ${JSON.stringify({ type: 'telemetry', telemetry: result.telemetry })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    } catch (err) {
      res.write(`data: ${JSON.stringify({ type: 'error', error: (err as Error).message })}\n\n`);
    } finally {
      res.end();
    }
  }
}

@Module({
  providers: [RagService],
  controllers: [RagController],
  exports: [RagService],
})
export class RagModule {}
