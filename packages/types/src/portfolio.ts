import type { LocalizedText } from './theme';

export type ProjectCategory =
  | 'ai-native'
  | 'fullstack'
  | 'design-system'
  | 'ott-media';

export type ProjectStatus = 'live' | 'summary-only' | 'in-progress';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  highlights: Record<'en' | 'vi', string[]>;
  role?: LocalizedText;
  company?: string;
  period?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  techSkills: string[];
  programmingLanguages: string[];
  /**
   * When present, the Portfolio renders a live demo button & link.
   * When undefined (e.g. CV production projects), ONLY synthesized overview,
   * role/company context, highlights and techSkills are shown.
   */
  demoUrl?: string;
  repoUrl?: string;
  isCrossAppDemo?: boolean;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: string;
  summary: LocalizedText;
  highlights: Record<'en' | 'vi', string[]>;
  keyProjects: string[];
}

export interface EducationItem {
  school: LocalizedText;
  degree: LocalizedText;
  period: string;
  highlights: Record<'en' | 'vi', string>;
}

export interface ContactSubmissionRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
  locale?: 'en' | 'vi';
}

export interface ContactSubmissionResponse {
  id: string;
  received: boolean;
  mode: 'live' | 'demo';
  createdAt: string;
}
