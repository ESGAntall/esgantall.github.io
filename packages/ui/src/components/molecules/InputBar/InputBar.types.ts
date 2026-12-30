export interface InputBarProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  sendLabel?: string;
  className?: string;
}
