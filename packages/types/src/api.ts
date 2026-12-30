export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  mode?: 'live' | 'demo';
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export type HealthState = 'ok' | 'degraded';

export interface HealthStatus {
  status: HealthState;
  db: 'connected' | 'memory-fallback' | 'disconnected';
  aiProvider: string;
  demoMode: boolean;
  uptimeSeconds: number;
  timestamp: string;
}
