import type { ReactNode } from 'react';

export type AlertStatus = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps {
  status?: AlertStatus;
  title?: string;
  children: ReactNode;
  className?: string;
}
