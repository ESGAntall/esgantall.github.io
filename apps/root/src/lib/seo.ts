import type { EducationItem, ExperienceItem, LocalizedText } from '@esgantall/types';
import { getAppUrl, isExternalUrl } from '@/lib/appUrls';

export interface ServiceOffering {
  id: string;
  index: string;
  topicParam: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: Record<'en' | 'vi', string[]>;
  ctaLabel: LocalizedText;
}

export interface FaqLink {
  label: LocalizedText;
  href: string;
  external?: boolean;
  download?: boolean;
}

export interface FaqItemWithLinks {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  links?: FaqLink[];
}

export const SITE_CONFIG = {
  url: 'https://esgantall.vercel.app',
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
  jobTitle: 'Senior Frontend Engineer & Fullstack Web/App Consultant',
  githubUrl: 'https://github.com/ESGAntall',
  linkedinUrl: 'https://www.linkedin.com/in/giathuc/',
  email: 'nguyenhoanggiathuc1999@gmail.com',
  repoUrl: 'https://github.com/ESGAntall/esgantall.github.io',
  cvUrl: '/cv/Nguyen-Hoang-Gia-Thuc-CV.pdf',
  cvFileName: 'Nguyen-Hoang-Gia-Thuc-CV.pdf',
  portraitUrl: '/images/gia-thuc-portrait.jpg',
  location: {
    district: 'Gò Vấp',
    city: 'Ho Chi Minh City',
    country: 'Vietnam',
    countryCode: 'VN',
  },
  dateCreated: '2026-05-23',
  dateModified: '2026-12-30',
  defaultTitle: 'Nguyễn Hoàng Gia Thức - Frontend Developer | ESGAntall',
  titleTemplate: '%s | ESGAntall',
  defaultDescription:
    'Portfolio Nguyễn Hoàng Gia Thức (ESGAntall) - Senior Frontend Developer 5+ năm React, Next.js, TypeScript, NestJS. Tư vấn Web, App & Tool tại TP.HCM.',
  chatTitle: 'Tư vấn Dự án Web, App & Tool Tự động',
  chatDescription:
    'Hệ thống tư vấn kế hoạch xây dựng Website, Web/Mobile App và Tool tự động hóa của ESGAntall (Nguyễn Hoàng Gia Thức) — lập lộ trình rõ ràng và đặt lịch trực tiếp.',
  ogImage: '/og-image.png',
  ogImageAlt:
    'Nguyễn Hoàng Gia Thức (ESGAntall) — Senior Frontend Engineer & Fullstack Web/App Consultant',
  keywords: [
    'ESGAntall',
    'ESG Antall',
    'Nguyễn Hoàng Gia Thức',
    'Nguyen Hoang Gia Thuc',
    'Senior Frontend Engineer Vietnam',
    'Tư vấn thiết kế website Next.js',
    'Xây dựng Web App theo yêu cầu',
    'Thiết kế Tool tự động hóa',
    'Lập trình viên Fullstack TP.HCM',
    'React Next.js TypeScript Developer',
    'Next.js SSR ISR SEO Optimization',
    'Core Web Vitals Specialist',
    'OTT Streaming Shaka Player HLS DRM',
    'NestJS MongoDB Atlas Developer',
    'Redis Socket.IO WebRTC',
    'Design System Atomic Design',
    'Material UI Chakra UI Engineer',
    'Google Gemini AI Workflow',
    'Freelance Web App Consultant Vietnam',
    'Technical SEO Schema JSON-LD',
    'Ho Chi Minh City Open University',
  ],
} as const;

export const HERO_METRICS = [
  { value: '5+ yrs', label: { en: 'Production Experience', vi: 'Năm kinh nghiệm thực chiến' } },
  { value: '11+', label: { en: 'Web, OTT & Ecosystem Builds', vi: 'Dự án & Hệ thống đã bàn giao' } },
  { value: '4', label: { en: 'Tech Companies & Startup', vi: 'Công ty & Startup công nghệ' } },
  { value: '24h', label: { en: 'Project Consultation Response', vi: 'Phản hồi tư vấn dự án' } },
] as const;

export const SERVICES_ITEMS: ServiceOffering[] = [
  {
    id: 'website-seo',
    index: '01',
    topicParam: 'Tư vấn xây dựng Website chuẩn SEO, tốc độ cao cho thương hiệu',
    title: { en: 'High-Speed Websites & SEO', vi: 'Website Tốc độ cao & Chuẩn SEO' },
    description: {
      en: 'Landing pages, personal/agency portfolios, and campaign websites engineered for sharp visual symmetry, Core Web Vitals, and organic search growth.',
      vi: 'Landing page, portfolio cá nhân/agency và website chiến dịch được thiết kế cân đối, sắc nét, đạt chuẩn Core Web Vitals và tăng trưởng SEO tự nhiên.',
    },
    deliverables: {
      en: ['Symmetrical Light/Dark UI', 'SEO Schema & Sitemap', 'Responsive Mobile-first'],
      vi: ['Giao diện cân đối Sáng/Tối', 'Chuẩn Schema SEO & Sitemap', 'Hiển thị mượt mọi thiết bị'],
    },
    ctaLabel: { en: 'Plan a Website', vi: 'Tư vấn làm Website' },
  },
  {
    id: 'web-mobile-app',
    index: '02',
    topicParam: 'Tư vấn xây dựng Web App / SaaS hoặc Mobile App theo yêu cầu',
    title: { en: 'Web Apps, SaaS & Mobile', vi: 'Web App, SaaS & Ứng dụng Mobile' },
    description: {
      en: 'Fullstack business applications, dashboards, booking portals, voting campaigns, and real-time collaborative systems built to scale cleanly.',
      vi: 'Ứng dụng nghiệp vụ, dashboard quản trị, đặt lịch, nền tảng bình chọn tải cao và hệ thống thời gian thực dễ bảo trì và mở rộng.',
    },
    deliverables: {
      en: ['Product Flow & Architecture', 'Realtime & Auth Design', 'Scalable Admin Workspace'],
      vi: ['Kiến trúc & Luồng sản phẩm', 'Đăng nhập & Thời gian thực', 'Trang quản trị hoàn chỉnh'],
    },
    ctaLabel: { en: 'Plan an App', vi: 'Tư vấn làm App' },
  },
  {
    id: 'automation-tool',
    index: '03',
    topicParam: 'Tư vấn xây dựng Tool tự động hóa quy trình & tích hợp AI nội bộ',
    title: { en: 'Automation & AI Tools', vi: 'Tool Tự động hóa & Quy trình AI' },
    description: {
      en: 'Custom internal web tools, reporting dashboards, and workflow automation assisted by Google Gemini AI to save operational hours.',
      vi: 'Công cụ web nội bộ, báo cáo tự động và luồng tự động hóa ứng dụng Google Gemini AI giúp tiết kiệm đáng kể thời gian vận hành.',
    },
    deliverables: {
      en: ['Workflow Mapping', 'Validation & Reporting', 'Clean Handover Guide'],
      vi: ['Chuẩn hóa quy trình', 'Kiểm lỗi & Báo cáo tự động', 'Tài liệu bàn giao rõ ràng'],
    },
    ctaLabel: { en: 'Plan a Tool', vi: 'Tư vấn làm Tool' },
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'frontend-experience',
    tag: '01 · HIGH-TRAFFIC FRONTEND',
    title: { en: 'Scalable Web Delivery', vi: 'Triển khai Web Tải cao' },
    description: {
      en: 'Proven record shipping OTT streaming (VieON), flagship voting campaigns, fintech, and e-commerce platforms with React, Next.js (12–15), and SSR/ISR.',
      vi: 'Kinh nghiệm thực chiến với OTT (VieON), hệ thống bình chọn quy mô lớn, fintech và e-commerce bằng React, Next.js (12–15) và SSR/ISR.',
    },
  },
  {
    id: 'fullstack-core',
    tag: '02 · FULLSTACK & REALTIME',
    title: { en: 'NestJS, MongoDB & Redis', vi: 'NestJS, MongoDB & Redis' },
    description: {
      en: 'Modern fullstack foundation covering NestJS, MongoDB Atlas, Redis, JWT Auth, Socket.IO, WebRTC, and structured API documentation.',
      vi: 'Nền tảng fullstack hiện đại gồm NestJS, MongoDB Atlas, Redis, JWT Auth, Socket.IO, WebRTC và tài liệu API chuẩn chỉnh.',
    },
  },
  {
    id: 'ai-native',
    tag: '03 · PRODUCT & SYSTEMS',
    title: { en: 'Design Systems & AI Workflows', vi: 'Design System & AI Workflows' },
    description: {
      en: 'Combining accessible dual-theme design systems with Google Gemini AI workflows to turn business requirements into dependable products faster.',
      vi: 'Kết hợp Design System đa chủ đề dễ truy cập cùng quy trình Google Gemini AI để biến ý tưởng thành sản phẩm tin cậy nhanh chóng.',
    },
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: { en: 'Frontend Development', vi: 'Phát triển Frontend' },
    badgeVariant: 'neutral' as const,
    skills: [
      'React.js (18/19)',
      'Next.js (12–15)',
      'TypeScript',
      'JavaScript (ES6+)',
      'App Router / SSR / ISR',
      'Server Components',
      'HTML5 / CSS3 / SCSS',
      'Tailwind CSS',
      'Mobile-first UI',
    ],
  },
  {
    id: 'state-data',
    title: { en: 'State Management & Data', vi: 'Quản lý State & Dữ liệu' },
    badgeVariant: 'neutral' as const,
    skills: [
      'Redux Toolkit',
      'Redux Thunk',
      'Zustand',
      'React Query Patterns',
      'Axios',
      'Fetch API',
      'RESTful APIs',
    ],
  },
  {
    id: 'perf-media',
    title: { en: 'Performance, SEO & Media', vi: 'Hiệu năng, SEO & Media' },
    badgeVariant: 'neutral' as const,
    skills: [
      'Core Web Vitals (LCP/CLS/INP)',
      'SEO Optimization',
      'Code Splitting & Caching',
      'Lighthouse Tuning',
      'Shaka Player',
      'HLS.js & DRM Playback',
      'VAST / GPT Ads',
      'Segment Analytics',
      'Firebase Messaging',
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend & Fullstack', vi: 'Backend & Fullstack' },
    badgeVariant: 'neutral' as const,
    skills: [
      'Node.js',
      'NestJS',
      'ExpressJS',
      'MongoDB & Mongoose',
      'MongoDB Atlas',
      'Redis',
      'JWT Authentication',
      'Socket.IO & WebRTC',
      'Swagger API Docs',
    ],
  },
  {
    id: 'testing-ui',
    title: { en: 'Testing, UI Libraries & Tooling', vi: 'Kiểm thử, Thư viện UI & Tooling' },
    badgeVariant: 'neutral' as const,
    skills: [
      'Jest & React Testing Library',
      'Playwright',
      'Sentry',
      'GitHub Actions CI/CD',
      'Material UI (MUI)',
      'Chakra UI',
      'Ant Design',
      'Radix UI',
      'Git / GitHub',
    ],
  },
  {
    id: 'ai',
    title: { en: 'AI-Native & Automation', vi: 'AI-Native & Tự động hóa' },
    badgeVariant: 'neutral' as const,
    skills: [
      'Google Gemini API',
      'Antigravity',
      'RAG & Vector Search',
      'AI Agents & Tool Use',
      'SSE Streaming UX',
      'Prompt Engineering',
      'Workflow Automation',
      'Rapid Prototyping',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'datvietvac',
    company: 'DatVietVAC',
    role: { en: 'Frontend Developer', vi: 'Frontend Developer' },
    period: '09/2024 – 12/2025',
    summary: {
      en: 'Developed and optimized large-scale web applications including VieON OTT streaming platform and high-traffic campaign voting systems.',
      vi: 'Phát triển và tối ưu ứng dụng web quy mô lớn gồm nền tảng VieON OTT và các hệ thống bình chọn chiến dịch lượng truy cập cao.',
    },
    highlights: {
      en: [
        'Implemented SSR/ISR architecture improving SEO and page load efficiency',
        'Integrated DRM video playback with Shaka Player and HLS.js',
        'Built secure voting flows with Google reCAPTCHA v3 and FingerprintJS',
        'Integrated VAST/GPT ads and Segment analytics tracking',
      ],
      vi: [
        'Triển khai kiến trúc SSR/ISR nâng cao hiệu quả SEO và tốc độ tải trang',
        'Tích hợp phát video bản quyền DRM với Shaka Player và HLS.js',
        'Xây dựng luồng xác thực an toàn bằng Google reCAPTCHA v3 và FingerprintJS',
        'Tích hợp quảng cáo VAST/GPT và hệ thống phân tích Segment',
      ],
    },
    keyProjects: [
      'VieON OTT Platform',
      'Rap Việt 4 Voting',
      'Anh Trai / Em Xinh Say Hi',
    ],
  },
  {
    id: 'aeyes',
    company: 'AEYES Streaming Vietnam',
    role: { en: 'Software Engineer', vi: 'Software Engineer' },
    period: '09/2023 – 05/2024',
    summary: {
      en: 'Shipped Next.js & TypeScript web platforms, standardized mobile-first UI components, and contributed to the AI livestream platform.',
      vi: 'Phát triển nền tảng web & landing page bằng Next.js & TypeScript, chuẩn hóa UI mobile-first và đóng góp vào nền tảng AI livestream.',
    },
    highlights: {
      en: [
        'Standardized responsive UI components and accessible frontend patterns',
        'Collaborated with Product and UI/UX teams on Polarista AI & corporate systems',
      ],
      vi: [
        'Chuẩn hóa component responsive và mẫu giao diện dễ truy cập',
        'Phối hợp cùng Product & UI/UX triển khai Polarista AI & hệ thống marketing',
      ],
    },
    keyProjects: ['Aeyes AI Livestream', 'Polarista AI', 'Marketing Landings'],
  },
  {
    id: 'nami',
    company: 'NAMI FOUNDATION',
    role: { en: 'Mobile & Frontend Developer', vi: 'Mobile & Frontend Developer' },
    period: '08/2022 – 08/2023',
    summary: {
      en: 'Built cross-platform web and mobile applications for crypto trading and digital insurance using React.js, Next.js, and React Native.',
      vi: 'Phát triển ứng dụng web và mobile cho giao dịch crypto và bảo hiểm số bằng React.js, Next.js và React Native.',
    },
    highlights: {
      en: [
        'Built crypto exchange interfaces with trading chart integrations',
        'Shipped Nami Insurance web frontend using Next.js and Redux Thunk',
      ],
      vi: [
        'Xây dựng giao diện sàn giao dịch tích hợp biểu đồ trading',
        'Phát triển frontend Nami Insurance bằng Next.js và Redux Thunk',
      ],
    },
    keyProjects: ['Nami Exchange App', 'Nami Insurance'],
  },
  {
    id: 'lofivn',
    company: 'LOFIVN',
    role: { en: 'Software Engineer | Cofounder', vi: 'Software Engineer | Cofounder' },
    period: '08/2020 – 07/2022',
    summary: {
      en: 'Co-founded LOFIVN and delivered scalable e-commerce and real-time livestream/social applications across web and React Native.',
      vi: 'Đồng sáng lập LOFIVN, xây dựng hệ thống thương mại điện tử và ứng dụng mạng xã hội/livestream thời gian thực trên web & React Native.',
    },
    highlights: {
      en: [
        'Integrated WebRTC and Socket.IO for real-time communication features',
        'Led frontend optimization, debugging, and technical documentation',
      ],
      vi: [
        'Tích hợp WebRTC và Socket.IO cho tính năng giao tiếp thời gian thực',
        'Phụ trách tối ưu frontend, debugging và tài liệu kỹ thuật',
      ],
    },
    keyProjects: ['LOFIWEB E-Commerce', 'Realtime Dating App'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    school: {
      en: 'FPL (FPT Polytechnic)',
      vi: 'FPL (FPT Polytechnic)',
    },
    degree: {
      en: 'Web Programming (Backend)',
      vi: 'Lập trình Web (mảng Backend)',
    },
    period: '09/2026 – 09/2028',
    highlights: {
      en: 'Studying Web Programming with a Backend focus (expected graduation: 09/2028).',
      vi: 'Đang theo học ngành Lập trình Web, mảng Backend (dự kiến tốt nghiệp: 09/2028).',
    },
  },
  {
    school: {
      en: 'Ho Chi Minh City Open University',
      vi: 'Trường Đại học Mở TP. Hồ Chí Minh',
    },
    degree: {
      en: 'Bachelor of Computer Science',
      vi: 'Cử nhân Khoa học Máy tính (Computer Science)',
    },
    period: '2017 – 2021',
    highlights: {
      en: 'Core foundations in Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Software Engineering, Web & Mobile Development.',
      vi: 'Nền tảng vững về Cấu trúc dữ liệu & Giải thuật, OOP, Hệ quản trị CSDL, Hệ điều hành, Mạng máy tính, Công nghệ phần mềm, Phát triển Web & Mobile.',
    },
  },
];

export const FAQ_ITEMS: FaqItemWithLinks[] = [
  {
    id: 'who-is-esgantall',
    question: {
      en: 'Who is ESGAntall (Nguyễn Hoàng Gia Thức)?',
      vi: 'ESGAntall (Nguyễn Hoàng Gia Thức) là ai?',
    },
    answer: {
      en: 'ESGAntall is the personal developer portfolio and consulting brand of Nguyễn Hoàng Gia Thức — a Senior Frontend Engineer with 5+ years of experience (DatVietVAC / VieON, AEYES Streaming Vietnam, NAMI Foundation, LOFIVN Cofounder) based in Gò Vấp, Ho Chi Minh City.',
      vi: 'ESGAntall là portfolio và thương hiệu tư vấn kỹ thuật cá nhân của Nguyễn Hoàng Gia Thức — Senior Frontend Engineer hơn 5 năm kinh nghiệm (DatVietVAC / VieON, AEYES Streaming Vietnam, NAMI Foundation, Cofounder LOFIVN), tại Gò Vấp, TP. Hồ Chí Minh.',
    },
    links: [
      { label: { en: 'Download CV (PDF)', vi: 'Tải CV (PDF)' }, href: '/cv/Nguyen-Hoang-Gia-Thuc-CV.pdf', download: true },
      { label: { en: 'View LinkedIn', vi: 'Mở LinkedIn' }, href: 'https://www.linkedin.com/in/giathuc/', external: true },
    ],
  },
  {
    id: 'how-consultation-works',
    question: {
      en: 'How does the Automated Project Consultant work?',
      vi: 'Hệ thống Tư vấn Tự động hoạt động như thế nào?',
    },
    answer: {
      en: 'The consultant focuses strictly on scoping and planning Websites, Web/Mobile Apps, and Automation Tools. It does not provide source code or files. Once you approve the proposed plan, simply leave your contact details and your request is emailed directly to Nguyễn Hoàng Gia Thức.',
      vi: 'Hệ thống chỉ tư vấn kế hoạch xây dựng Website, Web/Mobile App và Tool tự động hóa (không cung cấp code hay file). Khi bạn đồng ý với kế hoạch, chỉ cần điền thông tin liên hệ và yêu cầu sẽ được gửi thẳng tới email của Nguyễn Hoàng Gia Thức.',
    },
    links: [
      { label: { en: 'Open Automated Consultant', vi: 'Mở Tư vấn Tự động' }, href: '/chat/' },
    ],
  },
  {
    id: 'cv-vs-demos',
    question: {
      en: 'Why do CV projects show summaries instead of demo links?',
      vi: 'Vì sao các dự án trong CV không gắn link demo?',
    },
    answer: {
      en: 'CV projects are production systems built for companies and clients, so only synthesized summaries, roles, highlights, and tech skills are shown. Public interactive demos live separately inside the monorepo showcase.',
      vi: 'Các dự án trong CV là hệ thống vận hành thực tế của doanh nghiệp/khách hàng nên chỉ hiển thị thông tin tổng hợp, vai trò, điểm nhấn và tech skills. Các bản demo tương tác công khai được đặt riêng trong hệ sinh thái monorepo.',
    },
    links: [
      { label: { en: 'Open UI System', vi: 'Mở UI System' }, href: getAppUrl('ui'), external: isExternalUrl(getAppUrl('ui')) },
      { label: { en: 'Explore RAG Studio Demo', vi: 'Xem Demo RAG Studio' }, href: getAppUrl('rag'), external: isExternalUrl(getAppUrl('rag')) },
    ],
  },
  {
    id: 'contact-info',
    question: {
      en: 'How can recruiters or clients get in touch directly?',
      vi: 'Nhà tuyển dụng hoặc khách hàng liên hệ trực tiếp bằng cách nào?',
    },
    answer: {
      en: 'You can download my CV, email me directly, connect on LinkedIn or GitHub, or send a brief through the consultation / contact form on this page.',
      vi: 'Bạn có thể tải CV, gửi email trực tiếp, kết nối qua LinkedIn hoặc GitHub, hoặc gửi yêu cầu qua trang Tư vấn Tự động / mục Liên hệ.',
    },
    links: [
      { label: { en: 'Email Gia Thức', vi: 'Gửi Email' }, href: 'mailto:nguyenhoanggiathuc1999@gmail.com', external: true },
      { label: { en: 'GitHub', vi: 'Mở GitHub' }, href: 'https://github.com/ESGAntall', external: true },
      { label: { en: 'Contact Section', vi: 'Đi tới Liên hệ' }, href: '/#contact' },
    ],
  },
];
