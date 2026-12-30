import type { AiProviderName, ChatMessage } from '@esgantall/types';

export interface GenerateTextInput {
  systemPrompt: string;
  messages: Array<Pick<ChatMessage, 'role' | 'content'>>;
  maxTokens?: number;
}

export interface GenerateTextResult {
  text: string;
  provider: AiProviderName;
  promptTokens: number;
  completionTokens: number;
  demoFallback: boolean;
}

export interface IAiProvider {
  readonly name: AiProviderName;
  isConfigured(): boolean;
  generateText(input: GenerateTextInput): Promise<GenerateTextResult>;
  streamText(input: GenerateTextInput): AsyncIterable<string>;
}
