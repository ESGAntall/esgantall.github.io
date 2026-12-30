import type { ReactNode } from 'react';

export interface AppShellProps {
  topbar: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
  className?: string;
}
