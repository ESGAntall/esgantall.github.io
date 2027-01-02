import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AiProviderName, AiTelemetryRecord } from '@esgantall/types';
import { DatabaseService } from '../database/database.service';
import { AiTelemetrySchema, getModel } from '../database/atlas.schemas';
import type { GenerateTextInput, GenerateTextResult } from './ai-provider.interface';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  public readonly telemetryLog: AiTelemetryRecord[] = [];

  constructor(
    private readonly config: ConfigService,
    private readonly db: DatabaseService
  ) {}

  getDefaultProvider(): AiProviderName {
    const raw = (this.config.get<string>('AI_PROVIDER') || 'gemini').toLowerCase();
    return raw === 'mock' ? 'mock' : 'gemini';
  }

  hasCredentials(provider: AiProviderName): boolean {
    if (provider === 'gemini') {
      return Boolean(this.config.get<string>('GEMINI_API_KEY')?.trim());
    }
    return false;
  }

  resolveProvider(requested?: AiProviderName): {
    provider: AiProviderName;
    demoFallback: boolean;
  } {
    const candidate: AiProviderName =
      requested === 'mock' || requested === 'gemini'
        ? requested
        : this.getDefaultProvider();
    if (candidate === 'mock' || !this.hasCredentials(candidate)) {
      return { provider: candidate, demoFallback: true };
    }
    return { provider: candidate, demoFallback: false };
  }

  async generateText(
    endpoint: string,
    input: GenerateTextInput,
    requestedProvider?: AiProviderName
  ): Promise<GenerateTextResult> {
    const start = Date.now();
    const { provider, demoFallback } = this.resolveProvider(requestedProvider);

    let result: GenerateTextResult;
    if (demoFallback) {
      result = this.buildMockResponse(input, provider);
    } else {
      try {
        result = await this.callGemini(input);
      } catch (err) {
        this.logger.warn(
          `Gemini provider failed (${(err as Error).message}); using demo fallback.`
        );
        result = this.buildMockResponse(input, provider);
      }
    }

    await this.recordTelemetry({
      provider: result.provider,
      endpoint,
      latencyMs: Date.now() - start,
      promptTokens: result.promptTokens,
      completionTokens: result.completionTokens,
      demoFallback: result.demoFallback,
      createdAt: new Date().toISOString(),
    });

    return result;
  }

  async *streamText(
    endpoint: string,
    input: GenerateTextInput,
    requestedProvider?: AiProviderName
  ): AsyncGenerator<{ text: string; provider: AiProviderName; demoFallback: boolean }> {
    const res = await this.generateText(endpoint, input, requestedProvider);
    const words = res.text.split(/(\s+)/);
    for (const token of words) {
      yield { text: token, provider: res.provider, demoFallback: res.demoFallback };
      await new Promise((r) => setTimeout(r, res.demoFallback ? 18 : 6));
    }
  }

  private async callGemini(input: GenerateTextInput): Promise<GenerateTextResult> {
    const apiKey = this.config.get<string>('GEMINI_API_KEY')!;
    const model = this.config.get<string>('GEMINI_MODEL')?.trim() || 'gemini-2.0-flash';
    const promptText = [
      input.systemPrompt,
      ...input.messages.map((m) => `${m.role.toUpperCase()}: ${m.content}`),
    ].join('\n\n');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
      }),
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    return {
      text,
      provider: 'gemini',
      promptTokens: Math.ceil(promptText.length / 4),
      completionTokens: Math.ceil(text.length / 4),
      demoFallback: false,
    };
  }

  private buildMockResponse(
    input: GenerateTextInput,
    requestedProvider: AiProviderName
  ): GenerateTextResult {
    const last = input.messages[input.messages.length - 1]?.content ?? '';
    const isEn =
      !/[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i.test(last) &&
      /[a-z]{3,}/i.test(last) &&
      /(what|how|why|who|explain|build|architecture|design)/i.test(last);

    const text = isEn
      ? `[Demo Mode · ${requestedProvider}] Summary for "${last.slice(0, 120)}":\n\n• Nguyễn Hoàng Gia Thức (ESGAntall) is a Senior Frontend Engineer with 5+ years of experience (DatVietVAC / VieON, AEYES Streaming Vietnam, NAMI Foundation, LOFIVN Cofounder).\n• Core stack: React 18/19, Next.js 12–15, TypeScript, SSR/ISR, Core Web Vitals, Shaka Player/HLS.js/DRM — expanding into NestJS, MongoDB Atlas, Redis, Socket.IO & Google Gemini AI.\n• Education: Web Programming (Backend), FPL (FPT Polytechnic) (09/2026–09/2028, expected); Bachelor of Computer Science, Ho Chi Minh City Open University (2017–2021).\n• LinkedIn: linkedin.com/in/giathuc/ · GitHub: github.com/ESGAntall.`
      : `[Chế độ Demo · ${requestedProvider}] Tóm tắt cho câu hỏi "${last.slice(0, 120)}":\n\n• Nguyễn Hoàng Gia Thức (ESGAntall) — Senior Frontend Engineer 5+ năm kinh nghiệm (DatVietVAC / VieON, AEYES Streaming Vietnam, NAMI Foundation, Cofounder LOFIVN).\n• Công nghệ cốt lõi: React 18/19, Next.js 12–15, TypeScript, SSR/ISR, Core Web Vitals, Shaka Player/HLS.js/DRM — mở rộng sang NestJS, MongoDB Atlas, Redis, Socket.IO & Google Gemini AI.\n• Học vấn: Lập trình Web (mảng Backend), FPL (FPT Polytechnic) (09/2026–09/2028, dự kiến tốt nghiệp); Cử nhân Khoa học Máy tính, ĐH Mở TP.HCM (2017–2021).\n• LinkedIn: linkedin.com/in/giathuc/ · GitHub: github.com/ESGAntall.`;

    return {
      text,
      provider: 'mock',
      promptTokens: Math.ceil(last.length / 4),
      completionTokens: Math.ceil(text.length / 4),
      demoFallback: true,
    };
  }

  private async recordTelemetry(record: AiTelemetryRecord) {
    this.telemetryLog.push(record);
    if (this.telemetryLog.length > 200) {
      this.telemetryLog.shift();
    }
    if (this.db.getStatus() === 'connected') {
      try {
        const model = getModel('AiTelemetry', AiTelemetrySchema);
        await model.create(record);
      } catch {
        // Non-blocking telemetry
      }
    }
  }
}
