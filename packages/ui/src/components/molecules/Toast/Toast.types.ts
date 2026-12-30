import type { ReactNode } from 'react';

export type ToastStatus = 'info' | 'success' | 'warning' | 'danger';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  status?: ToastStatus;
}

export interface ToastProviderProps {
  children: ReactNode;
}
