import { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';
import { DatabaseService } from '../database/database.service';

describe('AiService', () => {
  const createService = (env: Record<string, string> = {}) => {
    const config = {
      get: (key: string) => env[key],
    } as unknown as ConfigService;
    const db = { getStatus: () => 'memory-fallback' } as unknown as DatabaseService;
    return new AiService(config, db);
  };

  it('falls back to mock demo mode when GEMINI_API_KEY is missing', async () => {
    const service = createService({ AI_PROVIDER: 'gemini' });
    const res = await service.generateText('/api/chat/stream', {
      systemPrompt: 'test',
      messages: [{ role: 'user', content: 'Explain ESGAntall architecture' }],
    });
    expect(res.demoFallback).toBe(true);
    expect(res.provider).toBe('mock');
    expect(res.text.length).toBeGreaterThan(20);
  });

  it('detects live Gemini credentials when GEMINI_API_KEY is configured', () => {
    const service = createService({
      AI_PROVIDER: 'gemini',
      GEMINI_API_KEY: 'fake-key',
    });
    expect(service.resolveProvider()).toEqual({
      provider: 'gemini',
      demoFallback: false,
    });
  });
});
