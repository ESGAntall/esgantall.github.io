import type { LocalizedText } from '@esgantall/types';

export type ComponentCategory = 'atoms' | 'molecules' | 'organisms';

export interface PropDocRow {
  id: string;
  name: string;
  type: string;
  defaultValue: string;
  description: LocalizedText;
}

export interface ComponentDocSpec {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: LocalizedText;
  a11y: LocalizedText[];
  code: string;
  props: PropDocRow[];
}

export const COMPONENT_REGISTRY: ComponentDocSpec[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'atoms',
    summary: {
      en: 'Primary interactive trigger supporting 5 semantic variants, 3 sizes, loading spinner, and full-width layout.',
      vi: 'Nút tương tác chính với 5 biến thể ngữ nghĩa, 3 kích thước, trạng thái loading và full-width.',
    },
    a11y: [
      {
        en: 'Uses native <button> with explicit type="button" default to prevent accidental form submits.',
        vi: 'Dùng thẻ <button> chuẩn với mặc định type="button" tránh submit nhầm form.',
      },
      {
        en: 'Includes high-contrast :focus-visible outline ring across both Light and Dark themes.',
        vi: 'Hỗ trợ focus ring tương phản cao trên cả giao diện Sáng và Tối.',
      },
    ],
    code: `import { Button } from '@esgantall/ui';

<Button variant="primary" size="md">
  Launch Demo
</Button>`,
    props: [
      { id: 'variant', name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'glow' | 'danger'", defaultValue: "'primary'", description: { en: 'Visual emphasis variant', vi: 'Kiểu hiển thị nút' } },
      { id: 'size', name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: { en: 'Control height and padding', vi: 'Kích thước chiều cao và padding' } },
      { id: 'loading', name: 'loading', type: 'boolean', defaultValue: 'false', description: { en: 'Disables input and shows spinner', vi: 'Khóa nút và hiển thị vòng xoay' } },
      { id: 'fullWidth', name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: { en: 'Spans 100% container width', vi: 'Rộng 100% khung chứa' } },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'atoms',
    summary: {
      en: 'Compact status and technology pill with WCAG-tuned contrast in both Light and Dark themes.',
      vi: 'Nhãn trạng thái và công nghệ nhỏ gọn, tối ưu độ tương phản trên cả nền Sáng và Tối.',
    },
    a11y: [
      {
        en: 'Pairs border and soft background tint for clear separation regardless of surface.',
        vi: 'Kết hợp viền và nền nhạt giúp phân biệt rõ ràng trên mọi nền.',
      },
    ],
    code: `import { Badge } from '@esgantall/ui';

<Badge variant="cyan">Next.js 14</Badge>
<Badge variant="success">Live API</Badge>`,
    props: [
      { id: 'variant', name: 'variant', type: "'cyan' | 'blue' | 'purple' | 'success' | 'warning' | 'danger' | 'neutral'", defaultValue: "'cyan'", description: { en: 'Semantic color tone', vi: 'Tông màu ngữ nghĩa' } },
      { id: 'size', name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: { en: 'Compact or default pill size', vi: 'Kích thước nhãn' } },
    ],
  },
  {
    slug: 'inputs',
    name: 'Form Controls',
    category: 'atoms',
    summary: {
      en: 'Input, Textarea, Select, Switch, and Checkbox built with connected labels and accessible validation states.',
      vi: 'Bộ Input, Textarea, Select, Switch và Checkbox có liên kết label chuẩn và thông báo lỗi accessible.',
    },
    a11y: [
      {
        en: 'Automatically binds unique id via React useId() for label-input pairing.',
        vi: 'Tự động gắn id duy nhất bằng useId() để liên kết label với input.',
      },
      {
        en: 'Error messages use role="alert" and aria-invalid="true".',
        vi: 'Thông báo lỗi dùng role="alert" và aria-invalid="true".',
      },
    ],
    code: `import { Input, Textarea, Select, Switch, Checkbox } from '@esgantall/ui';

<Input label="Project Title" placeholder="AI RAG Studio" />
<Switch checked={enabled} onChange={setEnabled} label="Demo Mode" />`,
    props: [
      { id: 'label', name: 'label', type: 'string', defaultValue: 'undefined', description: { en: 'Accessible field label', vi: 'Nhãn trường nhập liệu' } },
      { id: 'error', name: 'error', type: 'string', defaultValue: 'undefined', description: { en: 'Inline validation error text', vi: 'Thông báo lỗi kiểm tra' } },
      { id: 'disabled', name: 'disabled', type: 'boolean', defaultValue: 'false', description: { en: 'Disables user interaction', vi: 'Vô hiệu hóa tương tác' } },
    ],
  },
  {
    slug: 'feedback-atoms',
    name: 'Feedback & Identity Atoms',
    category: 'atoms',
    summary: {
      en: 'Avatar, Spinner, Skeleton, Divider, Tooltip, and Logo brand mark.',
      vi: 'Bộ Avatar, Spinner, Skeleton, Divider, Tooltip và Logo thương hiệu ESGAntall.',
    },
    a11y: [
      {
        en: 'Spinner renders role="status" with descriptive aria-label.',
        vi: 'Spinner gắn role="status" kèm aria-label mô tả.',
      },
    ],
    code: `import { Avatar, Spinner, Skeleton, Tooltip, Logo } from '@esgantall/ui';

<Logo size={32} showWordmark />
<Avatar name="Nguyễn Hoàng Gia Thức" size="md" />`,
    props: [
      { id: 'size', name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: { en: 'Element dimension token', vi: 'Kích thước phần tử' } },
      { id: 'name', name: 'name', type: 'string', defaultValue: '-', description: { en: 'Avatar initials source & aria-label', vi: 'Tên dùng tạo ký tự đầu & aria-label' } },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'molecules',
    summary: {
      en: 'Elevated surface container with optional brand glow hover and configurable padding density.',
      vi: 'Khung chứa bề mặt nổi có tùy chọn hiệu ứng glow khi hover và mật độ padding linh hoạt.',
    },
    a11y: [
      {
        en: 'Maintains clear border separation in Light Mode and subtle glowing edge in Dark Mode.',
        vi: 'Giữ đường viền rõ ở chế độ Sáng và viền sáng tinh tế ở chế độ Tối.',
      },
    ],
    code: `import { Card } from '@esgantall/ui';

<Card glow padding="md">
  <h3>Architecture Card</h3>
  <p>Clean surface container</p>
</Card>`,
    props: [
      { id: 'glow', name: 'glow', type: 'boolean', defaultValue: 'false', description: { en: 'Enables hover accent border & shadow', vi: 'Bật viền & bóng sáng khi hover' } },
      { id: 'padding', name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: { en: 'Internal spacing preset', vi: 'Khoảng đệm bên trong' } },
    ],
  },
  {
    slug: 'overlays',
    name: 'Alert, Modal, Drawer & Toast',
    category: 'molecules',
    summary: {
      en: 'Complete feedback and overlay suite with keyboard Escape dismissal and live region announcements.',
      vi: 'Bộ phản hồi và overlay đầy đủ hỗ trợ đóng bằng phím Escape và ARIA live region.',
    },
    a11y: [
      {
        en: 'Modal and Drawer expose role="dialog", aria-modal="true", and Escape key handling.',
        vi: 'Modal và Drawer gắn role="dialog", aria-modal="true" và hỗ trợ phím Escape.',
      },
      {
        en: 'Toast viewport uses aria-live="polite".',
        vi: 'Vùng Toast sử dụng aria-live="polite".',
      },
    ],
    code: `import { Alert, Modal, Drawer, useToast } from '@esgantall/ui';

const toast = useToast();
toast.push({ status: 'success', title: 'Saved to MongoDB Atlas' });`,
    props: [
      { id: 'open', name: 'open', type: 'boolean', defaultValue: 'false', description: { en: 'Controls visibility', vi: 'Bật/tắt hiển thị' } },
      { id: 'status', name: 'status', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: { en: 'Alert or Toast severity', vi: 'Mức độ thông báo' } },
    ],
  },
  {
    slug: 'disclosure',
    name: 'Tabs, Accordion & Breadcrumb',
    category: 'molecules',
    summary: {
      en: 'Navigation and disclosure primitives built on semantic ARIA tablist and native <details> elements.',
      vi: 'Nhóm điều hướng và đóng/mở xây dựng trên ARIA tablist và thẻ <details> gốc.',
    },
    a11y: [
      {
        en: 'Accordion uses native <details>/<summary> for zero-JS progressive enhancement and SEO crawlers.',
        vi: 'Accordion dùng <details>/<summary> chuẩn HTML giúp thân thiện SEO và hoạt động không cần JS.',
      },
    ],
    code: `import { Tabs, Accordion, Breadcrumb } from '@esgantall/ui';

<Tabs items={items} activeId={tab} onChange={setTab} />`,
    props: [
      { id: 'items', name: 'items', type: 'Array<{ id, label, content? }>', defaultValue: '[]', description: { en: 'Tab or accordion entries', vi: 'Danh sách mục hiển thị' } },
      { id: 'activeId', name: 'activeId', type: 'string', defaultValue: '-', description: { en: 'Selected tab identifier', vi: 'ID tab đang kích hoạt' } },
    ],
  },
  {
    slug: 'ai-chat-ui',
    name: 'CodeBlock, ChatBubble & InputBar',
    category: 'molecules',
    summary: {
      en: 'Specialized developer and AI-native molecules supporting streaming cursors, clipboard copy, and Enter-to-send.',
      vi: 'Bộ molecule chuyên biệt cho developer và AI-native: con trỏ streaming, copy code và Enter gửi nhanh.',
    },
    a11y: [
      {
        en: 'InputBar handles Shift+Enter newlines and Enter submit with accessible labels.',
        vi: 'InputBar hỗ trợ Shift+Enter xuống dòng, Enter gửi và nhãn truy cập đầy đủ.',
      },
    ],
    code: `import { CodeBlock, ChatBubble, InputBar } from '@esgantall/ui';

<ChatBubble message={msg} isStreaming />
<InputBar onSend={handleSend} />`,
    props: [
      { id: 'isStreaming', name: 'isStreaming', type: 'boolean', defaultValue: 'false', description: { en: 'Displays pulsing token cursor', vi: 'Hiển thị con trỏ nhấp nháy streaming' } },
      { id: 'code', name: 'code', type: 'string', defaultValue: '-', description: { en: 'Source code snippet to render & copy', vi: 'Đoạn mã hiển thị và sao chép' } },
    ],
  },
  {
    slug: 'data-table',
    name: 'DataTable',
    category: 'organisms',
    summary: {
      en: 'Full-featured sortable, searchable, and paginated table engineered for analytics dashboards and docs APIs.',
      vi: 'Bảng dữ liệu hỗ trợ sắp xếp, lọc tìm kiếm và phân trang cho dashboard và tài liệu API.',
    },
    a11y: [
      {
        en: 'Uses semantic <table>, <thead>, <tbody>, and sortable button controls.',
        vi: 'Dùng cấu trúc <table> chuẩn kèm nút sắp xếp truy cập bằng bàn phím.',
      },
    ],
    code: `import { DataTable } from '@esgantall/ui';

<DataTable columns={columns} rows={rows} searchable pageSize={5} />`,
    props: [
      { id: 'columns', name: 'columns', type: 'DataTableColumn<T>[]', defaultValue: '[]', description: { en: 'Column definitions & custom renderers', vi: 'Cấu hình cột và hàm render' } },
      { id: 'searchable', name: 'searchable', type: 'boolean', defaultValue: 'false', description: { en: 'Shows live filter toolbar', vi: 'Hiển thị thanh lọc tìm kiếm' } },
      { id: 'pageSize', name: 'pageSize', type: 'number', defaultValue: '8', description: { en: 'Rows per page', vi: 'Số dòng mỗi trang' } },
    ],
  },
  {
    slug: 'command-palette',
    name: 'CommandPalette',
    category: 'organisms',
    summary: {
      en: 'Ctrl+K keyboard-first search modal enabling instant navigation across components, tokens, and demo apps.',
      vi: 'Cửa sổ tìm kiếm nhanh Ctrl+K giúp điều hướng tức thì giữa components, tokens và demo apps.',
    },
    a11y: [
      {
        en: 'Auto-focuses search input and closes cleanly on Escape or backdrop click.',
        vi: 'Tự focus ô tìm kiếm và đóng mượt khi nhấn Escape hoặc bấm nền ngoài.',
      },
    ],
    code: `import { CommandPalette } from '@esgantall/ui';

<CommandPalette open={open} onClose={() => setOpen(false)} items={items} />`,
    props: [
      { id: 'open', name: 'open', type: 'boolean', defaultValue: 'false', description: { en: 'Dialog visibility state', vi: 'Trạng thái mở/đóng' } },
      { id: 'items', name: 'items', type: 'CommandItem[]', defaultValue: '[]', description: { en: 'Searchable actions or links', vi: 'Danh sách lệnh hoặc liên kết' } },
    ],
  },
];

export const COLOR_TOKENS = [
  { name: '--color-bg', group: 'Surface' },
  { name: '--color-bg-surface', group: 'Surface' },
  { name: '--color-bg-elevated', group: 'Surface' },
  { name: '--color-bg-subtle', group: 'Surface' },
  { name: '--color-text', group: 'Text' },
  { name: '--color-text-muted', group: 'Text' },
  { name: '--color-text-hint', group: 'Text' },
  { name: '--color-cyan', group: 'Brand' },
  { name: '--color-blue', group: 'Brand' },
  { name: '--color-purple', group: 'Brand' },
  { name: '--color-success', group: 'Status' },
  { name: '--color-warning', group: 'Status' },
  { name: '--color-danger', group: 'Status' },
  { name: '--color-info', group: 'Status' },
] as const;
