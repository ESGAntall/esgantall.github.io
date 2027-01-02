import { Body, Controller, Module, Post, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { IsArray, IsOptional, IsString } from 'class-validator';
import type { AiProviderName } from '@esgantall/types';
import { AiService } from '../ai-core/ai.service';

class ChatStreamDto {
  @IsArray()
  messages!: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>;

  @IsOptional()
  @IsString()
  locale?: 'en' | 'vi';

  @IsOptional()
  @IsString()
  provider?: AiProviderName;
}

const SYSTEM_PROMPT = `You are the official AI assistant of ESGAntall (Nguyễn Hoàng Gia Thức), a Software Developer | Senior Frontend Engineer with 5+ years of experience based in Gò Vấp, Ho Chi Minh City, Vietnam.
Education: Web Programming (Backend), FPL (FPT Polytechnic) (09/2026–09/2028, expected graduation); Bachelor of Computer Science, Ho Chi Minh City Open University (2017–2021).
Experience: DatVietVAC (09/2024–12/2025, VieON OTT with Shaka Player/HLS.js/DRM/VAST/Segment, Rap Việt 4 & Anh Trai Say Hi voting platforms), AEYES Streaming Vietnam (09/2023–05/2024, Aeyes AI Livestream, Polarista AI), NAMI FOUNDATION (08/2022–08/2023, Nami Exchange & Nami Insurance), LOFIVN (08/2020–07/2022, Cofounder, LOFIWEB E-Commerce & WebRTC/Socket.IO Dating App).
Stack: React (18/19), Next.js (12–15), TypeScript, SSR/ISR, Redux Toolkit/Zustand, Core Web Vitals, NestJS, MongoDB Atlas, Redis, Socket.IO, Playwright, Material UI/Chakra UI, Google Gemini API & Antigravity.
Links: LinkedIn https://www.linkedin.com/in/giathuc/ | GitHub https://github.com/ESGAntall | Email nguyenhoanggiathuc1999@gmail.com.
Note: CV production projects do NOT have public demo links. Respond concisely in Vietnamese or English matching the user's language.`;

@ApiTags('chat')
@Controller('chat')
class ChatController {
  constructor(private readonly ai: AiService) {}

  @Post('stream')
  async streamChat(@Body() body: ChatStreamDto, @Res() res: Response) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    try {
      for await (const chunk of this.ai.streamText(
        '/api/chat/stream',
        {
          systemPrompt: SYSTEM_PROMPT,
          messages: body.messages,
        },
        body.provider
      )) {
        res.write(
          `data: ${JSON.stringify({ type: 'delta', text: chunk.text, meta: { provider: chunk.provider, demoFallback: chunk.demoFallback } })}\n\n`
        );
      }
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    } catch (err) {
      res.write(
        `data: ${JSON.stringify({ type: 'error', error: (err as Error).message })}\n\n`
      );
    } finally {
      res.end();
    }
  }
}

@Module({
  controllers: [ChatController],
})
export class ChatModule {}
