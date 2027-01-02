import type { PortfolioProject } from '@esgantall/types';
import { getAppUrl } from '@/lib/appUrls';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // ── Live Monorepo Ecosystem Demos (6 — WITH demoUrl) ─────────
  {
    id: 'ui-design-system',
    slug: 'ui-design-system',
    title: {
      en: 'ESGAntall UI — Dual-Theme Design System',
      vi: 'ESGAntall UI — Hệ thống Thiết kế Đa chủ đề',
    },
    subtitle: {
      en: 'Interactive Docs · 34 Atomic Components · Light Default & Dark Tech',
      vi: 'Tài liệu tương tác · 34 Component Atomic · Sáng mặc định & Dark Tech',
    },
    summary: {
      en: 'A Chakra UI & Material UI-inspired component library and live documentation site featuring tokenized Light/Dark themes, interactive props playground, CommandPalette (Ctrl+K), and full EN/VI support.',
      vi: 'Thư viện component và trang tài liệu tương tác lấy cảm hứng từ Chakra UI & Material UI với token Sáng/Tối, playground tùy chỉnh props, CommandPalette (Ctrl+K) và song ngữ EN/VI.',
    },
    highlights: {
      en: [
        '34 Atomic Design components with strict 4-file architecture',
        'Anti-FOUC ThemeScript synced via localStorage across all apps',
        'Accessible focus rings, ARIA roles, and copyable TSX snippets',
      ],
      vi: [
        '34 component Atomic Design tuân thủ nghiêm cấu trúc 4 file',
        'ThemeScript chống nháy FOUC đồng bộ giữa toàn bộ app',
        'Chuẩn truy cập ARIA, focus ring và mã TSX sao chép nhanh',
      ],
    },
    category: 'design-system',
    status: 'live',
    techSkills: ['React 18', 'TypeScript', 'SCSS Modules', 'Atomic Design', 'CSS Tokens', 'WCAG AA'],
    programmingLanguages: ['TypeScript', 'SCSS'],
    demoUrl: getAppUrl('ui'),
    repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
    isCrossAppDemo: true,
    featured: true,
  },
  {
    id: 'ai-rag-studio',
    slug: 'ai-rag-studio',
    title: {
      en: 'AI Knowledge Base & RAG Studio',
      vi: 'AI Knowledge Base & RAG Studio',
    },
    subtitle: {
      en: 'MongoDB Atlas Vector Search · SSE Streaming · Citations',
      vi: 'MongoDB Atlas Vector Search · SSE Streaming · Trích dẫn nguồn',
    },
    summary: {
      en: 'End-to-end Retrieval-Augmented Generation workspace with document chunking, hybrid/vector retrieval, streaming answers with inline source citations, latency/token telemetry, and Google Gemini integration.',
      vi: 'Không gian làm việc RAG hoàn chỉnh: chia nhỏ tài liệu (chunking), truy xuất vector/hybrid, streaming phản hồi kèm trích dẫn nguồn, đo độ trễ/token và tích hợp Google Gemini.',
    },
    highlights: {
      en: [
        'Server-Sent Events streaming with clickable inline citations',
        'Google Gemini AI layer with automatic Demo Fallback',
        'MongoDB Atlas TTL persistence protecting free-tier storage',
      ],
      vi: [
        'Streaming SSE kèm trích dẫn nguồn bấm xem trực tiếp',
        'Lớp Google Gemini AI kèm Demo Fallback tự động',
        'Lưu trữ MongoDB Atlas có TTL index tối ưu dung lượng',
      ],
    },
    category: 'ai-native',
    status: 'live',
    techSkills: ['Next.js 14', 'NestJS', 'MongoDB Atlas', 'RAG', 'SSE Streaming', 'Google Gemini'],
    programmingLanguages: ['TypeScript'],
    demoUrl: getAppUrl('rag'),
    repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
    isCrossAppDemo: true,
    featured: true,
  },
  {
    id: 'ai-agent-flow',
    slug: 'ai-agent-flow',
    title: {
      en: 'AI Agent Workflow & Tool-Use Visualizer',
      vi: 'AI Agent Workflow & Tool-Use Visualizer',
    },
    subtitle: {
      en: 'Agentic Loop · Tool Calls · Real-Time Trace Replay',
      vi: 'Vòng lặp Agent · Tool Calls · Xem lại Trace trực tiếp',
    },
    summary: {
      en: 'Interactive observability studio visualizing multi-step AI agent execution: Plan → Tool Call → Observation → Final Synthesis, with expandable structured JSON payloads and persisted run history.',
      vi: 'Công cụ trực quan hóa quy trình chạy đa bước của AI Agent: Lập kế hoạch → Gọi Tool → Quan sát → Tổng hợp, hỗ trợ mở rộng JSON payload và lưu lịch sử trên MongoDB.',
    },
    highlights: {
      en: [
        'Real-time SSE step timeline with latency metrics per node',
        'Structured tool outputs and safety checklist guardrails',
        'Replayable run history persisted in MongoDB Atlas',
      ],
      vi: [
        'Timeline từng bước theo thời gian thực kèm độ trễ từng node',
        'Kết quả tool dạng JSON có cấu trúc và guardrail kiểm tra',
        'Lịch sử chạy có thể xem lại từ MongoDB Atlas',
      ],
    },
    category: 'ai-native',
    status: 'live',
    techSkills: ['Next.js 14', 'NestJS', 'Agentic AI', 'Structured Output', 'SSE', 'MongoDB'],
    programmingLanguages: ['TypeScript'],
    demoUrl: getAppUrl('agent'),
    repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
    isCrossAppDemo: true,
    featured: true,
  },
  {
    id: 'taskflow-realtime',
    slug: 'taskflow-realtime',
    title: {
      en: 'TaskFlow — Realtime Kanban + AI Sprint Copilot',
      vi: 'TaskFlow — Kanban Thời gian thực + AI Copilot',
    },
    subtitle: {
      en: 'Socket.IO · 1-Click Demo JWT · AI Task Breakdown',
      vi: 'Socket.IO · Demo JWT 1 chạm · AI phân rã công việc',
    },
    summary: {
      en: 'Collaborative fullstack Kanban board with drag-and-drop columns, real-time Socket.IO multi-tab sync, 1-click Demo JWT workspace auth, and an embedded AI Copilot that breaks epics into estimated subtasks.',
      vi: 'Bảng Kanban fullstack hỗ trợ kéo thả, đồng bộ Socket.IO đa tab thời gian thực, đăng nhập Demo JWT 1 chạm và AI Copilot tự phân rã Epic thành các subtask kèm ước lượng điểm.',
    },
    highlights: {
      en: [
        'Live WebSocket event broadcasting via NestJS Socket.IO gateway',
        'Optimistic UI updates with activity log tracking',
        'Embedded AI Copilot producing structured subtasks & risk notes',
      ],
      vi: [
        'Đồng bộ WebSocket tức thì qua NestJS Socket.IO gateway',
        'Optimistic UI mượt mà kèm nhật ký hoạt động',
        'AI Copilot sinh subtask có cấu trúc và cảnh báo rủi ro',
      ],
    },
    category: 'fullstack',
    status: 'live',
    techSkills: ['Next.js 14', 'NestJS', 'Socket.IO', 'JWT Auth', 'Drag & Drop', 'AI Copilot'],
    programmingLanguages: ['TypeScript'],
    demoUrl: getAppUrl('taskflow'),
    repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
    isCrossAppDemo: true,
    featured: true,
  },
  {
    id: 'pulse-analytics',
    slug: 'pulse-analytics',
    title: {
      en: 'Pulse Analytics — SaaS Metrics + AI Ask-Your-Data',
      vi: 'Pulse Analytics — Phân tích SaaS + AI Ask-Your-Data',
    },
    subtitle: {
      en: 'MongoDB Aggregation · Safe NL-to-Query · CSV Export',
      vi: 'MongoDB Aggregation · NL-to-Query an toàn · Xuất CSV',
    },
    summary: {
      en: 'SaaS telemetry dashboard featuring MongoDB aggregation pipelines, interactive KPI cards, searchable DataTable, CSV export, and a bilingual AI query bar translating natural language into strictly allowlisted filters.',
      vi: 'Dashboard đo lường SaaS với pipeline MongoDB Aggregation, thẻ KPI, bảng DataTable lọc/sắp xếp, xuất CSV và thanh hỏi AI song ngữ chuyển ngôn ngữ tự nhiên thành truy vấn an toàn.',
    },
    highlights: {
      en: [
        'Strict allowlist query schema preventing injection or raw eval',
        'Live interactive charts synced to natural-language queries',
        'Full client-side CSV export & multi-column sortable DataTable',
      ],
      vi: [
        'Kiểm duyệt truy vấn theo allowlist chống injection tuyệt đối',
        'Biểu đồ trực quan đồng bộ với câu hỏi ngôn ngữ tự nhiên',
        'Xuất CSV nhanh và bảng DataTable đa cột có phân trang',
      ],
    },
    category: 'fullstack',
    status: 'live',
    techSkills: ['Next.js 14', 'NestJS', 'MongoDB Aggregation', 'DataTable', 'NL-to-Query', 'CSV Export'],
    programmingLanguages: ['TypeScript'],
    demoUrl: getAppUrl('analytics'),
    repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
    isCrossAppDemo: true,
    featured: true,
  },
  {
    id: 'esgantall-ai-assistant',
    slug: 'esgantall-ai-assistant',
    title: {
      en: 'ESGAntall Bilingual AI Chat Assistant',
      vi: 'Trợ lý AI Chat Song ngữ ESGAntall',
    },
    subtitle: {
      en: 'Google Gemini Streaming · CV Context · Demo Fallback',
      vi: 'Google Gemini Streaming · Ngữ cảnh CV · Demo Fallback',
    },
    summary: {
      en: 'Conversational AI assistant integrated directly into the main portfolio, powered by the shared NestJS streaming endpoint with Google Gemini and automatic Demo Mode fallback.',
      vi: 'Trợ lý AI hỏi đáp tích hợp trực tiếp trên trang portfolio chính, kết nối endpoint streaming của NestJS với Google Gemini và tự động chuyển sang chế độ Demo khi chưa gắn API key.',
    },
    highlights: {
      en: [
        'Clean AI/UI boundary — zero AI SDKs shipped to browser bundles',
        'Supports Vietnamese and English seamlessly with streaming UX',
      ],
      vi: [
        'Tách biệt sạch AI/UI — không đóng gói SDK AI vào trình duyệt',
        'Hỗ trợ hội thoại mượt cả tiếng Việt và tiếng Anh',
      ],
    },
    category: 'ai-native',
    status: 'live',
    techSkills: ['Next.js 14', 'NestJS', 'SSE', 'Google Gemini', 'Antigravity', 'Demo Fallback'],
    programmingLanguages: ['TypeScript'],
    demoUrl: '/chat/',
    repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
    featured: false,
  },

  // ── CV Production Projects (5 — STRICTLY NO DEMO LINKS) ──────
  {
    id: 'vieon-ott-platform',
    slug: 'vieon-ott-platform',
    title: {
      en: 'VieON OTT Streaming Platform',
      vi: 'Nền tảng Truyền hình & Giải trí VieON OTT',
    },
    subtitle: {
      en: 'High-Traffic OTT Web · DRM Playback · SSR/ISR',
      vi: 'Web OTT lượng truy cập lớn · Phát DRM · SSR/ISR',
    },
    summary: {
      en: 'Developed and optimized the scalable VieON OTT web streaming experience for high concurrent traffic, integrating DRM video playback, VAST/GPT ads, Segment analytics, and responsive UI architecture.',
      vi: 'Phát triển và tối ưu trải nghiệm xem trực tuyến VieON OTT chịu tải lượng người dùng đồng thời cao, tích hợp phát video bản quyền DRM, quảng cáo VAST/GPT, phân tích Segment và giao diện responsive.',
    },
    highlights: {
      en: [
        'Integrated DRM video playback using Shaka Player and HLS.js',
        'Implemented SSR/ISR architecture improving SEO and Core Web Vitals (LCP, CLS, INP)',
        'Integrated VAST/GPT advertising systems and Segment analytics tracking',
      ],
      vi: [
        'Tích hợp phát video bản quyền DRM bằng Shaka Player và HLS.js',
        'Triển khai kiến trúc SSR/ISR cải thiện SEO và Core Web Vitals (LCP, CLS, INP)',
        'Tích hợp hệ thống quảng cáo VAST/GPT và theo dõi hành vi qua Segment',
      ],
    },
    role: {
      en: 'Frontend Developer',
      vi: 'Frontend Developer',
    },
    company: 'DatVietVAC',
    period: '09/2024 – 12/2025',
    category: 'ott-media',
    status: 'summary-only',
    techSkills: ['Next.js', 'React', 'TypeScript', 'SSR / ISR', 'Shaka Player', 'HLS.js', 'DRM', 'VAST/GPT Ads', 'Segment'],
    programmingLanguages: ['TypeScript'],
  },
  {
    id: 'datvietvac-voting-platforms',
    slug: 'datvietvac-voting-platforms',
    title: {
      en: 'Rap Việt 4 & Anh Trai / Em Xinh Say Hi Voting Platforms',
      vi: 'Nền tảng Bình chọn Rap Việt 4 & Anh Trai / Em Xinh Say Hi',
    },
    subtitle: {
      en: 'High-Traffic Campaign Systems · Anti-Fraud Auth · Real-Time Feedback',
      vi: 'Hệ thống chiến dịch tải cao · Bảo mật bình chọn · Phản hồi thời gian thực',
    },
    summary: {
      en: 'Built end-to-end authenticated voting journeys for flagship entertainment campaigns with dynamic event gating, secure validation, real-time notifications, and SSR-optimized responsive UIs.',
      vi: 'Xây dựng trọn gói luồng bình chọn xác thực cho các chương trình giải trí lớn với cơ chế mở cổng sự kiện động, xác thực chống gian lận, thông báo thời gian thực và giao diện SSR tốc độ cao.',
    },
    highlights: {
      en: [
        'Secured voting flows using Google reCAPTCHA v3 and FingerprintJS',
        'Built dynamic event gating, real-time toast feedback, and analytics monitoring',
        'Optimized SSR rendering and caching to sustain peak campaign traffic spikes',
      ],
      vi: [
        'Bảo mật luồng bình chọn bằng Google reCAPTCHA v3 và FingerprintJS',
        'Xây dựng cơ chế event gating động, thông báo thời gian thực và giám sát analytics',
        'Tối ưu SSR và caching giúp ổn định khi lượng truy cập tăng đột biến',
      ],
    },
    role: {
      en: 'Frontend Developer',
      vi: 'Frontend Developer',
    },
    company: 'DatVietVAC',
    period: '09/2024 – 12/2025',
    category: 'ott-media',
    status: 'summary-only',
    techSkills: ['Next.js', 'React', 'TypeScript', 'SSR', 'reCAPTCHA v3', 'FingerprintJS', 'Segment', 'Core Web Vitals'],
    programmingLanguages: ['TypeScript'],
  },
  {
    id: 'aeyes-ai-livestream',
    slug: 'aeyes-ai-livestream',
    title: {
      en: 'Aeyes AI Livestream & Polarista AI Landing Systems',
      vi: 'Nền tảng Aeyes AI Livestream & Polarista AI',
    },
    subtitle: {
      en: 'AI Livestream Frontend · Responsive Design Systems',
      vi: 'Frontend AI Livestream · Hệ thống Landing Page Responsive',
    },
    summary: {
      en: 'Contributed to the Aeyes AI livestream platform frontend, Polarista AI landing page, and corporate marketing systems with standardized mobile-first UI components and accessible UX patterns.',
      vi: 'Tham gia phát triển frontend nền tảng Aeyes AI livestream, landing page Polarista AI và hệ thống web marketing doanh nghiệp theo chuẩn mobile-first, dễ truy cập.',
    },
    highlights: {
      en: [
        'Built high-conversion Next.js & TypeScript web platforms and landing pages',
        'Standardized reusable responsive UI components and mobile-first design patterns',
        'Collaborated closely with Product and UI/UX teams for accessible delivery',
      ],
      vi: [
        'Phát triển web platform và landing page hiệu năng cao với Next.js & TypeScript',
        'Chuẩn hóa bộ component responsive tái sử dụng theo hướng mobile-first',
        'Phối hợp chặt chẽ cùng đội Product & UI/UX để đảm bảo chất lượng trải nghiệm',
      ],
    },
    role: {
      en: 'Software Engineer',
      vi: 'Software Engineer',
    },
    company: 'AEYES Streaming Vietnam',
    period: '09/2023 – 05/2024',
    category: 'ai-native',
    status: 'summary-only',
    techSkills: ['Next.js', 'TypeScript', 'React', 'Responsive UI', 'Mobile-first', 'SEO', 'Accessibility'],
    programmingLanguages: ['TypeScript'],
  },
  {
    id: 'nami-exchange-insurance',
    slug: 'nami-exchange-insurance',
    title: {
      en: 'Nami Exchange App & Nami Insurance Platform',
      vi: 'Ứng dụng Nami Exchange & Nền tảng Nami Insurance',
    },
    subtitle: {
      en: 'Web & Mobile Fintech · Trading Charts · Scalable State',
      vi: 'Fintech Web & Mobile · Biểu đồ giao dịch · Quản lý state',
    },
    summary: {
      en: 'Delivered cross-platform crypto exchange interfaces featuring trading chart integrations alongside the Nami Insurance web platform built with Next.js and Redux Thunk.',
      vi: 'Phát triển giao diện sàn giao dịch crypto đa nền tảng tích hợp biểu đồ giao dịch và nền tảng bảo hiểm Nami Insurance bằng Next.js & Redux Thunk.',
    },
    highlights: {
      en: [
        'Built responsive crypto trading interface with chart integrations in React Native & React.js',
        'Engineered Nami Insurance web frontend with Next.js and Redux Thunk',
        'Standardized reusable component systems across web and mobile surfaces',
      ],
      vi: [
        'Xây dựng giao diện giao dịch tích hợp biểu đồ trên React Native & React.js',
        'Phát triển frontend Nami Insurance bằng Next.js và Redux Thunk',
        'Chuẩn hóa hệ thống component tái sử dụng giữa web và mobile',
      ],
    },
    role: {
      en: 'Mobile & Frontend Developer',
      vi: 'Mobile & Frontend Developer',
    },
    company: 'NAMI FOUNDATION',
    period: '08/2022 – 08/2023',
    category: 'fullstack',
    status: 'summary-only',
    techSkills: ['React.js', 'React Native', 'Next.js', 'Redux Thunk', 'TypeScript', 'Trading Charts', 'REST API'],
    programmingLanguages: ['TypeScript', 'JavaScript'],
  },
  {
    id: 'lofivn-ecommerce-dating',
    slug: 'lofivn-ecommerce-dating',
    title: {
      en: 'LOFIWEB E-Commerce & Realtime Dating App',
      vi: 'Nền tảng E-Commerce LOFIWEB & Ứng dụng Dating Realtime',
    },
    subtitle: {
      en: 'E-Commerce Frontend · WebRTC & Socket.IO Livestream',
      vi: 'Frontend Thương mại điện tử · Livestream WebRTC & Socket.IO',
    },
    summary: {
      en: 'Co-founded LOFIVN and shipped a scalable e-commerce frontend system alongside a React Native dating app featuring real-time livestream and social interaction powered by WebRTC and Socket.IO.',
      vi: 'Đồng sáng lập LOFIVN, xây dựng hệ thống frontend thương mại điện tử và ứng dụng dating React Native tích hợp livestream, tương tác thời gian thực qua WebRTC và Socket.IO.',
    },
    highlights: {
      en: [
        'Built scalable e-commerce frontend architecture with React.js, Next.js, and Redux',
        'Integrated WebRTC and Socket.IO for live video streaming and real-time chat',
        'Owned cross-functional debugging, release reliability, and technical documentation',
      ],
      vi: [
        'Phát triển kiến trúc frontend thương mại điện tử với React.js, Next.js và Redux',
        'Tích hợp WebRTC và Socket.IO cho livestream và trò chuyện thời gian thực',
        'Phụ trách debugging, đảm bảo chất lượng phát hành và tài liệu kỹ thuật',
      ],
    },
    role: {
      en: 'Software Engineer | Cofounder',
      vi: 'Software Engineer | Cofounder',
    },
    company: 'LOFIVN',
    period: '08/2020 – 07/2022',
    category: 'fullstack',
    status: 'summary-only',
    techSkills: ['React.js', 'Next.js', 'Redux', 'React Native', 'WebRTC', 'Socket.IO', 'E-Commerce'],
    programmingLanguages: ['JavaScript', 'TypeScript'],
  },
];
