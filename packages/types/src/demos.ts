import type { AiProviderName } from './ai';
import type { Locale } from './theme';

// ── Demo 1: RAG Studio ───────────────────────────────────────
export interface RagDocument {
  id: string;
  title: string;
  sourceType: 'markdown' | 'text' | 'url';
  language: Locale;
  chunkCount: number;
  status: 'indexed' | 'processing';
  tags: string[];
  preview: string;
  createdAt: string;
}

export interface RagChunk {
  id: string;
  documentId: string;
  documentTitle: string;
  index: number;
  content: string;
  score?: number;
}

export interface RagCitation {
  chunkId: string;
  documentId: string;
  documentTitle: string;
  snippet: string;
  score: number;
}

export interface RagQueryRequest {
  question: string;
  locale: Locale;
  provider?: AiProviderName;
  topK?: number;
  documentIds?: string[];
}

export interface RagQueryStreamEvent {
  type: 'citations' | 'delta' | 'telemetry' | 'done' | 'error';
  citations?: RagCitation[];
  text?: string;
  telemetry?: {
    provider: AiProviderName;
    searchMode: 'vector' | 'hybrid-keyword';
    latencyMs: number;
    retrievedChunks: number;
    tokens: number;
    demoFallback: boolean;
  };
  error?: string;
}

// ── Demo 2: AI Agent Workflow Visualizer ─────────────────────
export type AgentStepKind = 'plan' | 'tool_call' | 'observation' | 'final_answer';

export interface AgentStepEvent {
  id: string;
  kind: AgentStepKind;
  title: string;
  toolName?: string;
  status: 'running' | 'completed' | 'failed';
  detail: string;
  payload?: Record<string, unknown>;
  latencyMs: number;
  timestamp: string;
}

export interface AgentRunRecord {
  id: string;
  goal: string;
  locale: Locale;
  provider: AiProviderName;
  status: 'running' | 'completed' | 'failed';
  steps: AgentStepEvent[];
  finalSummary: string;
  totalLatencyMs: number;
  demoFallback: boolean;
  createdAt: string;
}

export interface AgentRunRequest {
  goal: string;
  locale: Locale;
  provider?: AiProviderName;
}

// ── Demo 3: TaskFlow Realtime Kanban + AI Copilot ────────────
export type TaskStatus = 'backlog' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface KanbanTask {
  id: string;
  boardId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  estimatePoints: number;
  assignee: string;
  tags: string[];
  order: number;
  subtasks: Array<{ id: string; title: string; done: boolean }>;
  createdAt: string;
  updatedAt: string;
}

export interface TaskActivity {
  id: string;
  boardId: string;
  actor: string;
  action: string;
  taskTitle: string;
  createdAt: string;
}

export interface DemoAuthResponse {
  token: string;
  workspaceId: string;
  displayName: string;
  expiresInSeconds: number;
  mode: 'live' | 'demo';
}

export interface TaskBreakdownRequest {
  epicTitle: string;
  context?: string;
  locale: Locale;
  provider?: AiProviderName;
}

export interface TaskBreakdownSuggestion {
  title: string;
  description: string;
  priority: TaskPriority;
  estimatePoints: number;
  tags: string[];
  riskNote: string;
}

export interface TaskBreakdownResponse {
  epicTitle: string;
  provider: AiProviderName;
  demoFallback: boolean;
  summary: string;
  suggestions: TaskBreakdownSuggestion[];
}

// ── Demo 4: Pulse Analytics + AI Ask-Your-Data ───────────────
export type AnalyticsEventCategory = 'traffic' | 'conversion' | 'ai_usage' | 'api';

export interface AnalyticsKpi {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  changePct: number;
  unit?: string;
}

export interface AnalyticsSeriesPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface AnalyticsEventRow {
  id: string;
  timestamp: string;
  service: string;
  region: string;
  channel: string;
  category: AnalyticsEventCategory;
  latencyMs: number;
  tokensUsed: number;
  revenueUsd: number;
  statusCode: number;
}

export interface AnalyticsOverviewResponse {
  range: '7d' | '30d' | '90d';
  kpis: AnalyticsKpi[];
  timeSeries: AnalyticsSeriesPoint[];
  byChannel: AnalyticsSeriesPoint[];
  byRegion: AnalyticsSeriesPoint[];
  mode: 'live' | 'demo';
}

export interface SafeAnalyticsFilter {
  category?: AnalyticsEventCategory;
  region?: string;
  channel?: string;
  range: '7d' | '30d' | '90d';
  metric: 'count' | 'revenueUsd' | 'latencyMs' | 'tokensUsed';
  groupBy: 'day' | 'channel' | 'region' | 'service';
}

export interface AnalyticsAiQueryRequest {
  question: string;
  locale: Locale;
  provider?: AiProviderName;
}

export interface AnalyticsAiQueryResponse {
  question: string;
  interpretedFilter: SafeAnalyticsFilter;
  summary: string;
  chartData: AnalyticsSeriesPoint[];
  totalValue: number;
  provider: AiProviderName;
  demoFallback: boolean;
  latencyMs: number;
}
