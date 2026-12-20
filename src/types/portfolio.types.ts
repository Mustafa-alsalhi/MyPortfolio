export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type ProjectCategoryId = 'all' | 'erp' | 'platforms' | 'hospitality';

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  architecture: LocalizedText;
  highlights: {
    ar: string[];
    en: string[];
  };
  techStack: string[];
  githubUrl: string;
  liveDemoUrl: string;
  screenshots: string[];
  metrics?: ProjectMetric[];
}

export interface SkillItem {
  name: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface ServiceItem {
  id: string;
  iconName: 'layers' | 'database' | 'smartphone';
  title: LocalizedText;
  description: LocalizedText;
  deliverables: {
    ar: string[];
    en: string[];
  };
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  achievements: {
    ar: string[];
    en: string[];
  };
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
  details: LocalizedText;
}

export interface CertificationGroup {
  id: string;
  issuer: LocalizedText;
  badge: string;
  items: {
    ar: string[];
    en: string[];
  };
}

export interface HeroStat {
  id: string;
  numericValue?: number;
  suffix?: string;
  valueText?: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface AboutPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationErrors {
  name?: 'required' | 'minLength';
  email?: 'required' | 'invalid';
  subject?: 'required' | 'minLength';
  message?: 'required' | 'minLength';
}

export interface ContactSubmitResult {
  ok: boolean;
  mode: 'endpoint' | 'fallback' | 'blocked';
  errorCode?: 'network' | 'server' | 'validation';
}

export interface SiteConfig {
  brandName: string;
  ownerName: LocalizedText;
  displayName: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  cvUrl: string;
  siteUrl: string;
  contactEndpoint: string;
}

export type ToastVariant = 'success' | 'info' | 'error';

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}
