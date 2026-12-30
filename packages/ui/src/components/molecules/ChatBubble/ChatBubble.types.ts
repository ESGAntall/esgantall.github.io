import type { ChatMessage } from '@esgantall/types';

export interface ChatBubbleProps {
  message: ChatMessage;
  isStreaming?: boolean;
  className?: string;
}
