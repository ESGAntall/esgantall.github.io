import type { BadgeVariant } from '@/components/atoms/Badge/Badge.types';

export interface AboutHighlight {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  badgeVariant: BadgeVariant;
  skills: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  badgeVariant: BadgeVariant;
  technologies: string[];
  programmingLanguages: string[];
  url: string;
  codeRepository?: string;
  links: ProjectLink[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  url: 'https://esgantall.github.io',
  name: 'ESGAntall',
  alternateNames: [
    'ESG Antall',
    'ESGAntall Portfolio',
    'ESGAntall Dev',
    'Nguyễn Hoàng Gia Thức',
    'Nguyen Hoang Gia Thuc',
  ],
  authorName: 'Nguyễn Hoàng Gia Thức',
  authorNameAscii: 'Nguyen Hoang Gia Thuc',
  jobTitle: 'Full-stack Developer & AI Integration Engineer',
  githubUrl: 'https://github.com/ESGAntall',
  repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
  location: {
    city: 'Ho Chi Minh City',
    country: 'Vietnam',
    countryCode: 'VN',
  },
  dateCreated: '2026-05-23',
  dateModified: '2026-12-30',
  defaultTitle: 'ESGAntall — Full-stack Developer | Next.js, TypeScript & AI',
  titleTemplate: '%s | ESGAntall',
  defaultDescription:
    'Portfolio chính thức của ESGAntall (ESG Antall — Nguyễn Hoàng Gia Thức). Full-stack Developer chuyên Next.js, TypeScript, System Design, Technical SEO & tích hợp AI.',
  chatTitle: 'AI Chat Assistant',
  chatDescription:
    'Trò chuyện với trợ lý AI của ESGAntall (Nguyễn Hoàng Gia Thức) — hỏi đáp về Next.js, TypeScript, System Design, Technical SEO và tích hợp Anthropic Claude API.',
  ogImage: '/og-image.png',
  ogImageAlt:
    'ESGAntall (Nguyễn Hoàng Gia Thức) — Full-stack Developer, Next.js, TypeScript & AI Integration Portfolio',
  keywords: [
    // Brand & identity variants
    'ESGAntall',
    'ESG Antall',
    'esgantall',
    'Nguyễn Hoàng Gia Thức',
    'Nguyen Hoang Gia Thuc',
    'ESGAntall portfolio',
    'ESGAntall AI',
    'esgantall.github.io',
    // Roles (VI + EN)
    'Full-stack Developer',
    'Full-stack Developer Vietnam',
    'Lập trình viên Full-stack',
    'Frontend Engineer',
    'Software Engineer Vietnam',
    'Web Developer Portfolio',
    'Developer Portfolio Vietnam',
    // Core stack & engineering topics
    'Next.js Developer',
    'Next.js 14 App Router',
    'React Developer',
    'TypeScript Developer',
    'AI Integration Engineer',
    'Tích hợp AI',
    'Anthropic Claude API',
    'AI Chatbot Next.js',
    'System Design',
    'Kiến trúc phần mềm',
    'Atomic Design',
    'SCSS Modules',
    'Technical SEO',
    'Schema.org JSON-LD',
    'Web Performance Optimization',
    'Core Web Vitals',
    'Dark Tech UI',
  ],
} as const;

export const HERO_BADGES = [
  { label: 'Next.js 14', variant: 'cyan' as BadgeVariant },
  { label: 'TypeScript', variant: 'blue' as BadgeVariant },
  { label: 'AI Integration', variant: 'purple' as BadgeVariant },
  { label: 'System Design', variant: 'cyan' as BadgeVariant },
  { label: 'Technical SEO', variant: 'neutral' as BadgeVariant },
] as const;

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'clean-architecture',
    tag: '01 / ARCHITECTURE',
    title: 'Clean Architecture',
    description:
      'Tổ chức mã nguồn theo Atomic Design và TypeScript strict mode giúp hệ thống dễ bảo trì, mở rộng và tái sử dụng dài hạn.',
  },
  {
    id: 'ai-native',
    tag: '02 / AI INTEGRATION',
    title: 'AI-Native Engineering',
    description:
      'Thiết kế lớp AI tách biệt phía server với Anthropic Claude API, streaming SSE và prompt engineering tối ưu cho trải nghiệm thực tế.',
  },
  {
    id: 'performance-seo',
    tag: '03 / SEO & SPEED',
    title: 'Performance & Technical SEO',
    description:
      'Ưu tiên static-first rendering, Semantic HTML5, Schema.org JSON-LD liên kết chặt chẽ và Core Web Vitals tối đa cho khả năng tìm kiếm tự nhiên.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-ui',
    title: 'Frontend & UI Architecture',
    description:
      'Xây dựng giao diện tốc độ cao, accessible và chuẩn design system trên nền React & Next.js.',
    badgeVariant: 'cyan',
    skills: [
      'Next.js 14 App Router',
      'React 18',
      'TypeScript (Strict)',
      'Atomic Design',
      'SCSS Modules',
      'CSS Custom Properties',
      'Responsive UI',
      'Semantic HTML5',
    ],
  },
  {
    id: 'backend-system',
    title: 'Backend & System Design',
    description:
      'Thiết kế API rõ ràng, luồng dữ liệu ổn định và kiến trúc phân tách rõ giữa UI và nghiệp vụ.',
    badgeVariant: 'blue',
    skills: [
      'Node.js',
      'REST API & Route Handlers',
      'Server-Sent Events (SSE)',
      'Edge Runtime',
      'System Design',
      'Static Export (SSG)',
      'Clean Modular Architecture',
      'GitHub Actions CI/CD',
    ],
  },
  {
    id: 'ai-llm',
    title: 'AI & LLM Engineering',
    description:
      'Tích hợp mô hình ngôn ngữ lớn an toàn ở server layer với trải nghiệm phản hồi thời gian thực.',
    badgeVariant: 'purple',
    skills: [
      'Anthropic Claude API',
      'AI Integration',
      'Streaming Chat UX',
      'Prompt Engineering',
      'AI/UI Layer Separation',
      'Bilingual AI Assistant',
    ],
  },
  {
    id: 'seo-delivery',
    title: 'Technical SEO & Delivery',
    description:
      'Tối ưu hóa toàn diện từ cấu trúc metadata, dữ liệu có cấu trúc đến khả năng index và tìm kiếm.',
    badgeVariant: 'neutral',
    skills: [
      'Technical SEO',
      'Schema.org JSON-LD',
      'Open Graph & Twitter Cards',
      'Sitemap & Robots.txt',
      'Core Web Vitals',
      'GEO / llms.txt',
      'GitHub Pages Deployment',
      'Web Accessibility (a11y)',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'esgantall-ai-portfolio',
    title: 'ESGAntall AI Portfolio & Streaming Chat',
    subtitle: 'Next.js 14 · TypeScript · Anthropic Claude',
    description:
      'Website portfolio cá nhân của ESGAntall (Nguyễn Hoàng Gia Thức) kết hợp giao diện dark-tech Atomic Design, xuất tĩnh cho GitHub Pages và trang trợ lý AI Chat sử dụng streaming SSE.',
    category: 'Full-stack Web & AI',
    badgeVariant: 'cyan',
    technologies: ['Next.js 14', 'TypeScript', 'SCSS Modules', 'Atomic Design', 'Anthropic Claude'],
    programmingLanguages: ['TypeScript', 'SCSS'],
    url: `${SITE_CONFIG.url}/chat`,
    codeRepository: SITE_CONFIG.repoUrl,
    links: [
      { label: 'Mở AI Chat', href: '/chat' },
      { label: 'GitHub Repo', href: SITE_CONFIG.repoUrl, external: true },
    ],
  },
  {
    id: 'technical-seo-architecture',
    title: 'High-Speed SEO & Structured Data Web Architecture',
    subtitle: 'Static-First · Schema.org @graph · Core Web Vitals',
    description:
      'Kiến trúc Technical SEO đa từ khóa song ngữ Việt–Anh: liên kết thực thể WebSite, Person, ProfilePage, ItemList, FAQPage và BreadcrumbList qua JSON-LD @graph cùng sitemap, robots, manifest và llms.txt.',
    category: 'Technical SEO',
    badgeVariant: 'blue',
    technologies: ['Next.js Metadata API', 'JSON-LD @graph', 'Semantic HTML5', 'Sitemap XML', 'GEO'],
    programmingLanguages: ['TypeScript', 'HTML'],
    url: `${SITE_CONFIG.url}/#about`,
    codeRepository: SITE_CONFIG.repoUrl,
    links: [
      { label: 'Xem FAQ & Schema', href: '/#faq' },
      { label: 'Mã nguồn', href: SITE_CONFIG.repoUrl, external: true },
    ],
  },
  {
    id: 'dark-tech-atomic-design',
    title: 'Dark-Tech Atomic Design System',
    subtitle: 'CSS Tokens · SCSS Modules · Strict Interfaces',
    description:
      'Hệ thống UI dark-tech tái sử dụng theo cấu trúc Atoms / Molecules / Organisms, mỗi component gồm đủ 4 file chuẩn hóa với token màu sắc, typography Space Grotesk & JetBrains Mono và focus ring accessible.',
    category: 'UI Architecture',
    badgeVariant: 'purple',
    technologies: ['Atomic Design', 'CSS Variables', 'SCSS Mixins', 'Space Grotesk', 'JetBrains Mono'],
    programmingLanguages: ['TypeScript', 'SCSS'],
    url: `${SITE_CONFIG.url}/#skills`,
    codeRepository: SITE_CONFIG.repoUrl,
    links: [
      { label: 'Xem Tech Stack', href: '/#skills' },
      { label: 'GitHub', href: SITE_CONFIG.githubUrl, external: true },
    ],
  },
  {
    id: 'ai-streaming-orchestration',
    title: 'Server-Side AI Orchestration & Streaming UX',
    subtitle: 'Edge Runtime · ReadableStream · Prompt System',
    description:
      'Kiến trúc tích hợp AI tách biệt hoàn toàn giữa server (`src/ai/`) và giao diện client, truyền phản hồi theo thời gian thực qua ReadableStream SSE và hỗ trợ hỏi đáp song ngữ Việt–Anh.',
    category: 'AI Engineering',
    badgeVariant: 'neutral',
    technologies: ['Anthropic SDK', 'SSE Streaming', 'Edge Route', 'Prompt Engineering', 'React State'],
    programmingLanguages: ['TypeScript'],
    url: `${SITE_CONFIG.url}/chat`,
    codeRepository: SITE_CONFIG.repoUrl,
    links: [
      { label: 'Trải nghiệm Chat', href: '/chat' },
      { label: 'Mã nguồn', href: SITE_CONFIG.repoUrl, external: true },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-is-esgantall',
    question: 'ESGAntall (ESG Antall) là ai?',
    answer:
      'ESGAntall (còn viết là ESG Antall) là thương hiệu developer portfolio cá nhân của Nguyễn Hoàng Gia Thức (Nguyen Hoang Gia Thuc), một Full-stack Developer & AI Integration Engineer đang làm việc tại TP. Hồ Chí Minh, Việt Nam.',
  },
  {
    id: 'tech-stack',
    question: 'ESGAntall chuyên về những công nghệ và lĩnh vực nào?',
    answer:
      'Các lĩnh vực trọng tâm bao gồm Next.js 14 App Router, React, TypeScript (strict mode), SCSS Modules theo kiến trúc Atomic Design, System Design, Technical SEO (Schema.org JSON-LD, Core Web Vitals) và tích hợp AI với Anthropic Claude API.',
  },
  {
    id: 'ai-chat-how-it-works',
    question: 'Trợ lý AI Chat trên ESGAntall hoạt động như thế nào?',
    answer:
      'Trang AI Chat tại /chat sử dụng giao diện client kết nối tới endpoint streaming SSE phía server với Anthropic SDK và system prompt chuyên biệt cho ESGAntall, tách biệt hoàn toàn khóa API khỏi trình duyệt để đảm bảo an toàn.',
  },
  {
    id: 'collaboration-services',
    question: 'ESGAntall có nhận phát triển web Next.js, tối ưu SEO hay tích hợp AI không?',
    answer:
      'Có. Portfolio này thể hiện năng lực thiết kế và xây dựng website Next.js tốc độ cao, kiến trúc giao diện dark-tech Atomic Design, tối ưu Technical SEO / Schema đa từ khóa và tích hợp trợ lý AI theo yêu cầu.',
  },
  {
    id: 'how-to-connect',
    question: 'Làm sao để xem mã nguồn hoặc kết nối với ESGAntall?',
    answer:
      'Bạn có thể khám phá mã nguồn trực tiếp trên GitHub tại github.com/ESGAntall, xem repository esgantall.github.io hoặc tương tác nhanh qua trang trợ lý AI Chat ngay trên website.',
  },
];
