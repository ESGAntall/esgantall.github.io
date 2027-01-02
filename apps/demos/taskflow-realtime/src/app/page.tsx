'use client';

import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Input,
  LanguageSwitcher,
  Modal,
  NavBar,
  Select,
  ThemeToggle,
  resolveAppUrl,
  useToast,
  type AppKey,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { KanbanTask, TaskPriority, TaskStatus } from '@esgantall/types';

const appUrl = (key: AppKey) =>
  resolveAppUrl(key, {
    useVercelUrls: process.env.NEXT_PUBLIC_USE_VERCEL_URLS === '1',
    origins: {
      root: process.env.NEXT_PUBLIC_ROOT_APP_URL,
      ui: process.env.NEXT_PUBLIC_UI_SHOWCASE_URL,
      rag: process.env.NEXT_PUBLIC_DEMO_RAG_URL,
      agent: process.env.NEXT_PUBLIC_DEMO_AGENT_URL,
      taskflow: process.env.NEXT_PUBLIC_DEMO_TASKFLOW_URL,
      analytics: process.env.NEXT_PUBLIC_DEMO_ANALYTICS_URL,
    },
  });

const COLUMNS: Array<{ id: TaskStatus; en: string; vi: string }> = [
  { id: 'backlog', en: 'Backlog', vi: 'Chờ xử lý' },
  { id: 'in_progress', en: 'In Progress', vi: 'Đang làm' },
  { id: 'review', en: 'Review', vi: 'Đang duyệt' },
  { id: 'done', en: 'Done', vi: 'Hoàn thành' },
];

const INITIAL_TASKS: KanbanTask[] = [
  {
    id: 't1',
    boardId: 'demo-board',
    title: 'Dual-theme @esgantall/ui tokens',
    description: 'Light Mode default + Dark Tech mode with anti-FOUC ThemeScript.',
    status: 'done',
    priority: 'high',
    estimatePoints: 5,
    assignee: 'ESGAntall',
    tags: ['ui', 'a11y'],
    order: 0,
    subtasks: [],
    createdAt: '2026-12-30T00:00:00Z',
    updatedAt: '2026-12-30T00:00:00Z',
  },
  {
    id: 't2',
    boardId: 'demo-board',
    title: 'MongoDB Atlas Vector Search pipeline',
    description: 'TTL indexes + hybrid keyword fallback when vector index is absent.',
    status: 'in_progress',
    priority: 'urgent',
    estimatePoints: 8,
    assignee: 'ESGAntall',
    tags: ['rag', 'mongodb'],
    order: 1,
    subtasks: [],
    createdAt: '2026-12-30T00:00:00Z',
    updatedAt: '2026-12-30T00:00:00Z',
  },
  {
    id: 't3',
    boardId: 'demo-board',
    title: 'Socket.IO multi-tab sync',
    description: 'Optimistic updates with reconnect backoff handling.',
    status: 'review',
    priority: 'medium',
    estimatePoints: 3,
    assignee: 'Guest',
    tags: ['realtime', 'nestjs'],
    order: 2,
    subtasks: [],
    createdAt: '2026-12-30T00:00:00Z',
    updatedAt: '2026-12-30T00:00:00Z',
  },
];

export default function TaskFlowPage() {
  const { locale, common } = useI18n();
  const toast = useToast();
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_TASKS);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<TaskPriority>('medium');
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [epicInput, setEpicInput] = useState('');
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const loginDemo = async () => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
    try {
      if (apiBase) {
        const res = await fetch(`${apiBase}/api/auth/demo`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ displayName: 'Guest Engineer' }),
        });
        if (res.ok) {
          const data = await res.json();
          setWorkspaceId(data.workspaceId);
          toast.push({ status: 'success', title: `JWT Session: ${data.workspaceId}` });
          return;
        }
      }
    } catch {
      // Fall through to local session
    }
    const id = `demo-${Date.now().toString(36)}`;
    setWorkspaceId(id);
    toast.push({ status: 'info', title: `Workspace ready: ${id}` });
  };

  const addTask = () => {
    if (!newTitle.trim()) return;
    const now = new Date().toISOString();
    setTasks((prev) => [
      {
        id: `t-${Date.now()}`,
        boardId: workspaceId || 'demo-board',
        title: newTitle,
        description: '',
        status: 'backlog',
        priority: newPriority,
        estimatePoints: 3,
        assignee: 'Guest',
        tags: ['sprint'],
        order: prev.length,
        subtasks: [],
        createdAt: now,
        updatedAt: now,
      },
      ...prev,
    ]);
    setNewTitle('');
    toast.push({ status: 'success', title: locale === 'vi' ? 'Đã tạo task mới' : 'Task created' });
  };

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t)));
  };

  const runAiBreakdown = () => {
    const epic = epicInput.trim() || (locale === 'vi' ? 'Tích hợp SSO OAuth2' : 'SSO OAuth2 Integration');
    const now = new Date().toISOString();
    const generated: KanbanTask[] = [
      {
        id: `ai-1-${Date.now()}`,
        boardId: workspaceId || 'demo-board',
        title: locale === 'vi' ? `[AI] Thiết kế DTO cho ${epic}` : `[AI] Design DTOs for ${epic}`,
        description: locale === 'vi' ? 'Khởi tạo contract tại @esgantall/types.' : 'Define contracts in @esgantall/types.',
        status: 'backlog',
        priority: 'high',
        estimatePoints: 3,
        assignee: 'AI Copilot',
        tags: ['ai-generated', 'types'],
        order: 0,
        subtasks: [],
        createdAt: now,
        updatedAt: now,
      },
      {
        id: `ai-2-${Date.now()}`,
        boardId: workspaceId || 'demo-board',
        title: locale === 'vi' ? `[AI] API NestJS & TTL Schema cho ${epic}` : `[AI] NestJS API & Atlas Schema for ${epic}`,
        description: locale === 'vi' ? 'Thêm rate-limit và unit test.' : 'Add throttling and unit tests.',
        status: 'backlog',
        priority: 'urgent',
        estimatePoints: 5,
        assignee: 'AI Copilot',
        tags: ['ai-generated', 'nestjs'],
        order: 1,
        subtasks: [],
        createdAt: now,
        updatedAt: now,
      },
      {
        id: `ai-3-${Date.now()}`,
        boardId: workspaceId || 'demo-board',
        title: locale === 'vi' ? `[AI] Giao diện Light/Dark & EN/VI cho ${epic}` : `[AI] Dual-theme EN/VI UI for ${epic}`,
        description: locale === 'vi' ? 'Tái sử dụng @esgantall/ui.' : 'Compose @esgantall/ui atoms & molecules.',
        status: 'backlog',
        priority: 'medium',
        estimatePoints: 5,
        assignee: 'AI Copilot',
        tags: ['ai-generated', 'ui'],
        order: 2,
        subtasks: [],
        createdAt: now,
        updatedAt: now,
      },
    ];
    setTasks((prev) => [...generated, ...prev]);
    setEpicInput('');
    setAiModalOpen(false);
    toast.push({ status: 'success', title: locale === 'vi' ? 'AI Copilot đã thêm 3 task (13 pts)' : 'AI Copilot added 3 tasks (13 pts)' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <NavBar
        brandHref={appUrl('root')}
        links={[
          { label: common.nav.backToPortfolio, href: appUrl('root') },
          { label: common.nav.uiSystem, href: appUrl('ui') },
          { label: 'RAG Studio', href: appUrl('rag') },
          { label: 'Agent Flow', href: appUrl('agent') },
          { label: 'TaskFlow', href: appUrl('taskflow'), active: true },
          { label: 'Analytics', href: appUrl('analytics') },
        ]}
        rightSlot={
          <>
            <Badge variant={workspaceId ? 'success' : 'blue'} size="sm">
              {workspaceId ? 'WS Active' : 'Guest'}
            </Badge>
            <LanguageSwitcher />
            <ThemeToggle />
          </>
        }
      />

      <main style={{ maxWidth: 1360, width: '100%', margin: '0 auto', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <Badge variant="blue">Demo 03 · Fullstack Realtime + AI Copilot</Badge>
            <h1 style={{ fontSize: 'var(--text-3xl)', marginTop: 'var(--space-2)' }}>
              TaskFlow — Realtime Kanban
            </h1>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              {locale === 'vi'
                ? 'Kéo thả task giữa 4 cột, đăng nhập Demo JWT 1 chạm và phân rã Epic bằng AI Copilot.'
                : 'Drag and drop tasks across 4 columns, start a 1-click Demo JWT workspace, and break down epics with AI Copilot.'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Button variant="secondary" size="sm" onClick={loginDemo}>
              {workspaceId ? `✓ ${workspaceId}` : '1-Click Demo JWT'}
            </Button>
            <Button size="sm" onClick={() => setAiModalOpen(true)}>
              ✦ AI Sprint Copilot
            </Button>
          </div>
        </header>

        <Card padding="sm">
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <Input
                placeholder={locale === 'vi' ? 'Thêm công việc mới...' : 'Add a new task...'}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <Select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as TaskPriority)}
              options={[
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' },
                { label: 'Urgent', value: 'urgent' },
              ]}
            />
            <Button onClick={addTask}>{locale === 'vi' ? '+ Tạo Task' : '+ Add Task'}</Button>
          </div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-4)', alignItems: 'start' }}>
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.id);
            return (
              <div
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggingId) moveTask(draggingId, col.id);
                  setDraggingId(null);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg-elevated)',
                  minHeight: 320,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: 'var(--text-sm)' }}>{locale === 'vi' ? col.vi : col.en}</strong>
                  <Badge size="sm" variant="neutral">{colTasks.length}</Badge>
                </div>
                {colTasks.map((task) => (
                  <Card
                    key={task.id}
                    padding="sm"
                    glow
                    draggable
                    onDragStart={() => setDraggingId(task.id)}
                    style={{ cursor: 'grab', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Badge
                        size="sm"
                        variant={task.priority === 'urgent' ? 'danger' : task.priority === 'high' ? 'warning' : 'cyan'}
                      >
                        {task.priority}
                      </Badge>
                      <span style={{ fontFamily: 'var(--font-secondary)', fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>
                        {task.estimatePoints} pts
                      </span>
                    </div>
                    <strong style={{ fontSize: 'var(--text-sm)' }}>{task.title}</strong>
                    {task.description && (
                      <p style={{ fontSize: 'var(--text-xs)' }}>{task.description}</p>
                    )}
                    <div style={{ display: 'flex', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
                      {COLUMNS.filter((c) => c.id !== col.id).slice(0, 2).map((target) => (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => moveTask(task.id, target.id)}
                          style={{
                            border: '1px solid var(--color-border-strong)',
                            background: 'transparent',
                            color: 'var(--color-text-muted)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '2px 6px',
                            fontSize: '0.6875rem',
                            cursor: 'pointer',
                          }}
                        >
                          → {locale === 'vi' ? target.vi : target.en}
                        </button>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            );
          })}
        </div>
      </main>

      <Modal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        title="AI Sprint Copilot — Breakdown Epic"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAiModalOpen(false)}>{common.actions.cancel}</Button>
            <Button onClick={runAiBreakdown}>{locale === 'vi' ? 'Phân rã bằng AI' : 'Generate Subtasks'}</Button>
          </>
        }
      >
        <Input
          label={locale === 'vi' ? 'Tên Epic / Tính năng' : 'Epic / Feature Title'}
          placeholder={locale === 'vi' ? 'Ví dụ: Hệ thống thanh toán Stripe' : 'e.g. Stripe Billing Integration'}
          value={epicInput}
          onChange={(e) => setEpicInput(e.target.value)}
        />
      </Modal>
    </div>
  );
}
