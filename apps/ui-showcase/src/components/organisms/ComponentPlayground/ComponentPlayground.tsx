'use client';

import { useState } from 'react';
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  ChatBubble,
  Checkbox,
  CodeBlock,
  CommandPalette,
  DataTable,
  Divider,
  Drawer,
  Input,
  InputBar,
  Logo,
  Modal,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Tabs,
  Textarea,
  Tooltip,
  useToast,
  type ButtonSize,
  type ButtonVariant,
  type BadgeVariant,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { PropDocRow } from '@/lib/registry';
import { showcaseCopy } from '@/lib/i18n';
import styles from './ComponentPlayground.module.scss';
import type { ComponentPlaygroundProps } from './ComponentPlayground.types';

export default function ComponentPlayground({ spec }: ComponentPlaygroundProps) {
  const { pick, locale, common } = useI18n();
  const toast = useToast();

  // Independent local preview theme toggle (Chakra/MUI style!)
  const [localTheme, setLocalTheme] = useState<'inherit' | 'light' | 'dark'>('inherit');

  // Interactive controls state
  const [btnVariant, setBtnVariant] = useState<ButtonVariant>('primary');
  const [btnSize, setBtnSize] = useState<ButtonSize>('md');
  const [btnLoading, setBtnLoading] = useState(false);
  const [badgeVariant, setBadgeVariant] = useState<BadgeVariant>('cyan');
  const [switchVal, setSwitchVal] = useState(true);
  const [checkVal, setCheckVal] = useState(true);
  const [cardGlow, setCardGlow] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('preview');
  const [chatDemo, setChatDemo] = useState('Hello from ESGAntall UI!');

  const renderPreview = () => {
    switch (spec.slug) {
      case 'button':
        return (
          <div className={styles.row}>
            <Button variant={btnVariant} size={btnSize} loading={btnLoading}>
              {locale === 'vi' ? 'Thực thi Action' : 'Execute Action'}
            </Button>
            <Button variant="secondary" size={btnSize}>
              Secondary
            </Button>
            <Button variant="ghost" size={btnSize}>
              Ghost
            </Button>
          </div>
        );
      case 'badge':
        return (
          <div className={styles.row}>
            <Badge variant={badgeVariant}>Selected: {badgeVariant}</Badge>
            <Badge variant="success">Live API</Badge>
            <Badge variant="purple">AI Native</Badge>
            <Badge variant="warning">Demo Mode</Badge>
          </div>
        );
      case 'inputs':
        return (
          <div className={styles.stack}>
            <Input label="Project Title" placeholder="AI RAG Studio" helperText="Syncs with @esgantall/types" />
            <Select
              label="AI Provider"
              options={[
                { label: 'Google Gemini (2.0 Flash)', value: 'gemini' },
                { label: 'Demo Mock', value: 'mock' },
              ]}
            />
            <Textarea label="System Prompt" defaultValue="You are a concise fullstack engineering assistant." />
            <div className={styles.row}>
              <Switch checked={switchVal} onChange={setSwitchVal} label="Streaming Mode" />
              <Checkbox checked={checkVal} onChange={(e) => setCheckVal(e.target.checked)} label="Citations enabled" />
            </div>
          </div>
        );
      case 'feedback-atoms':
        return (
          <div className={styles.stack} style={{ alignItems: 'center' }}>
            <Logo size={38} showWordmark />
            <div className={styles.row}>
              <Avatar name="Nguyễn Hoàng Gia Thức" size="lg" />
              <Avatar name="ESG Antall" size="md" />
              <Spinner size="md" />
              <Tooltip content="WCAG AA ready tooltip">
                <Badge variant="blue">Hover me</Badge>
              </Tooltip>
            </div>
            <Divider label="Loading state" />
            <Skeleton height={20} width="80%" />
          </div>
        );
      case 'card':
        return (
          <Card glow={cardGlow} className={styles.stack}>
            <Badge variant="cyan">Atomic Molecule</Badge>
            <h4>ESGAntall Dual-Theme Surface</h4>
            <p>
              {locale === 'vi'
                ? 'Tự động đổi nền, viền và bóng đổ giữa Light Mode (mặc định) và Dark Tech Mode.'
                : 'Adapts surfaces, borders, and glow elevation between Light (default) and Dark Tech modes.'}
            </p>
          </Card>
        );
      case 'overlays':
        return (
          <div className={styles.stack}>
            <Alert status="info" title="MongoDB Atlas Connected">
              TTL indexes enabled on temporary demo collections.
            </Alert>
            <div className={styles.row}>
              <Button size="sm" onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Button size="sm" variant="secondary" onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
              <Button
                size="sm"
                variant="glow"
                onClick={() => toast.push({ status: 'success', title: 'Action completed', description: 'Toast rendered via portal context.' })}
              >
                Trigger Toast
              </Button>
            </div>
            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="ESGAntall Modal">
              <p>Accessible dialog supporting Escape dismissal and backdrop click.</p>
            </Modal>
            <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Inspector Drawer">
              <p>Used for chunk inspection and mobile navigation.</p>
            </Drawer>
          </div>
        );
      case 'disclosure':
        return (
          <div className={styles.stack}>
            <Breadcrumb
              items={[
                { label: 'UI System', href: '/ui/' },
                { label: 'Molecules' },
                { label: 'Disclosure' },
              ]}
            />
            <Tabs
              activeId={activeTab}
              onChange={setActiveTab}
              items={[
                { id: 'preview', label: 'Overview', content: <Alert status="success">ARIA tablist active panel.</Alert> },
                { id: 'details', label: 'Details', content: <Alert status="warning">Keyboard & screen-reader friendly.</Alert> },
              ]}
            />
            <Accordion
              items={[
                {
                  id: 'a1',
                  question: 'Why native <details>?',
                  answer: 'Instant progressive enhancement and crawler visibility for SEO FAQ schemas.',
                },
              ]}
            />
          </div>
        );
      case 'ai-chat-ui':
        return (
          <div className={styles.stack}>
            <ChatBubble
              isStreaming
              message={{
                id: 'demo-1',
                role: 'assistant',
                content: chatDemo,
                createdAt: new Date().toISOString(),
              }}
            />
            <InputBar
              placeholder="Update preview bubble message..."
              onSend={(msg) => setChatDemo(msg)}
            />
            <CodeBlock
              title="stream.ts"
              language="ts"
              code={`const event = { type: 'delta', text: '${chatDemo.slice(0, 32)}' };`}
            />
          </div>
        );
      case 'data-table':
        return (
          <div className={styles.stack} style={{ maxWidth: '100%' }}>
            <DataTable
              searchable
              pageSize={3}
              columns={[
                { key: 'name', header: 'App', sortable: true },
                { key: 'route', header: 'Route', sortable: true },
                {
                  key: 'status',
                  header: 'Status',
                  render: (r) => <Badge variant={r.status === 'Live' ? 'success' : 'blue'}>{r.status}</Badge>,
                },
              ]}
              rows={[
                { id: '1', name: 'Portfolio Root', route: '/', status: 'Live' },
                { id: '2', name: 'UI Showcase', route: '/ui/', status: 'Live' },
                { id: '3', name: 'AI RAG Studio', route: '/demos/ai-rag-studio/', status: 'Live' },
                { id: '4', name: 'AI Agent Flow', route: '/demos/ai-agent-flow/', status: 'Live' },
              ]}
            />
          </div>
        );
      case 'command-palette':
        return (
          <div className={styles.row}>
            <Button onClick={() => setCmdOpen(true)}>Open CommandPalette (Ctrl+K)</Button>
            <CommandPalette
              open={cmdOpen}
              onClose={() => setCmdOpen(false)}
              items={[
                { id: '1', label: 'Button', category: 'atoms', href: '/ui/components/button/' },
                { id: '2', label: 'Foundations & Tokens', category: 'docs', href: '/ui/foundations/' },
                { id: '3', label: 'Portfolio Home', category: 'cross-app', href: '/' },
              ]}
            />
          </div>
        );
      default:
        return <Badge>Preview unavailable</Badge>;
    }
  };

  const renderControls = () => {
    switch (spec.slug) {
      case 'button':
        return (
          <>
            <Select
              label="variant"
              value={btnVariant}
              onChange={(e) => setBtnVariant(e.target.value as ButtonVariant)}
              options={[
                { label: 'primary', value: 'primary' },
                { label: 'secondary', value: 'secondary' },
                { label: 'ghost', value: 'ghost' },
                { label: 'glow', value: 'glow' },
                { label: 'danger', value: 'danger' },
              ]}
            />
            <Select
              label="size"
              value={btnSize}
              onChange={(e) => setBtnSize(e.target.value as ButtonSize)}
              options={[
                { label: 'sm', value: 'sm' },
                { label: 'md', value: 'md' },
                { label: 'lg', value: 'lg' },
              ]}
            />
            <Switch checked={btnLoading} onChange={setBtnLoading} label="loading" />
          </>
        );
      case 'badge':
        return (
          <Select
            label="variant"
            value={badgeVariant}
            onChange={(e) => setBadgeVariant(e.target.value as BadgeVariant)}
            options={[
              { label: 'cyan', value: 'cyan' },
              { label: 'blue', value: 'blue' },
              { label: 'purple', value: 'purple' },
              { label: 'success', value: 'success' },
              { label: 'warning', value: 'warning' },
              { label: 'danger', value: 'danger' },
              { label: 'neutral', value: 'neutral' },
            ]}
          />
        );
      case 'card':
        return <Switch checked={cardGlow} onChange={setCardGlow} label="glow" />;
      default:
        return (
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-hint)' }}>
            {locale === 'vi'
              ? 'Tương tác trực tiếp trên khung preview bên trái hoặc chuyển theme Sáng/Tối.'
              : 'Interact directly with the live preview canvas or toggle local theme.'}
          </p>
        );
    }
  };

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <Badge variant="cyan">{spec.category}</Badge>
          <h1 className={styles.title}>{spec.name}</h1>
        </div>
        <p className={styles.summary}>{pick(spec.summary)}</p>
      </header>

      <section className={styles.canvasShell}>
        <div className={styles.canvasTop}>
          <span>{pick(showcaseCopy.playground.livePreview)}</span>
          <Select
            aria-label={pick(showcaseCopy.playground.localTheme)}
            value={localTheme}
            onChange={(e) => setLocalTheme(e.target.value as 'inherit' | 'light' | 'dark')}
            options={[
              { label: 'Global Theme', value: 'inherit' },
              { label: 'Preview: Light', value: 'light' },
              { label: 'Preview: Dark', value: 'dark' },
            ]}
          />
        </div>
        <div className={styles.canvasBody}>
          <div
            className={styles.preview}
            data-theme={localTheme === 'inherit' ? undefined : localTheme}
          >
            {renderPreview()}
          </div>
          <div className={styles.controls}>
            <div className={styles.controlsTitle}>{pick(showcaseCopy.playground.controls)}</div>
            {renderControls()}
          </div>
        </div>
      </section>

      <section>
        <h2 className={styles.sectionTitle}>{pick(showcaseCopy.playground.code)}</h2>
        <CodeBlock
          code={spec.code}
          language="tsx"
          copyLabel={common.status.copy}
          copiedLabel={common.status.copied}
        />
      </section>

      <section>
        <h2 className={styles.sectionTitle}>{pick(showcaseCopy.playground.propsApi)}</h2>
        <DataTable<PropDocRow>
          rows={spec.props}
          pageSize={10}
          columns={[
            { key: 'name', header: 'Prop', render: (r) => <span className={styles.codeCell}>{r.name}</span> },
            { key: 'type', header: 'Type', render: (r) => <span className={styles.codeCell}>{r.type}</span> },
            { key: 'defaultValue', header: 'Default' },
            { key: 'description', header: 'Description', render: (r) => pick(r.description) },
          ]}
        />
      </section>

      <section>
        <h2 className={styles.sectionTitle}>{pick(showcaseCopy.playground.a11y)}</h2>
        <ul className={styles.a11yList}>
          {spec.a11y.map((note, idx) => (
            <li key={idx}>{pick(note)}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
