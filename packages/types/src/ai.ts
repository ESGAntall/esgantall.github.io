export type AiProviderName = 'gemini' | 'mock';

export type ChatRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  provider?: AiProviderName;
}

export interface ChatStreamRequest {
  messages: Array<Pick<ChatMessage, 'role' | 'content'>>;
  locale?: 'en' | 'vi';
  provider?: AiProviderName;
}

export interface StreamChunk {
  type: 'delta' | 'meta' | 'done' | 'error';
  text?: string;
  meta?: Record<string, unknown>;
  error?: string;
}

export interface AiTelemetryRecord {
  provider: AiProviderName;
  endpoint: string;
  latencyMs: number;
  promptTokens: number;
  completionTokens: number;
  demoFallback: boolean;
  createdAt: string;
}
