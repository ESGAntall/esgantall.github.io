import { cn } from '../../../lib/cn';
import styles from './ChatBubble.module.scss';
import type { ChatBubbleProps } from './ChatBubble.types';

export default function ChatBubble({
  message,
  isStreaming = false,
  className,
}: ChatBubbleProps) {
  return (
    <div className={cn(styles.row, className)} data-role={message.role}>
      {message.role === 'assistant' && (
        <span className={styles.avatar} aria-hidden="true">
          AI
        </span>
      )}
      <div className={styles.bubble} data-role={message.role}>
        <span>{message.content}</span>
        {isStreaming && <span className={styles.cursor} aria-hidden="true" />}
      </div>
    </div>
  );
}
