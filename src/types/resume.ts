export type TemplateId = 'aurora' | 'executive' | 'minimal' | 'folio' | 'timeline' | 'sidebar' | 'mono' | 'gradient' | 'compact';
export type SectionType = 'education' | 'work' | 'project' | 'skills' | 'awards' | 'certificates' | 'research' | 'campus' | 'summary' | 'custom';

export interface Profile {
  name: string;
  headline: string;
  avatar?: string;
  phone: string;
  email: string;
  location: string;
  website: string;
  github: string;
}

export interface ResumeItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  start: string;
  end: string;
  tags: string[];
  bullets: string[];
}

export interface ResumeSection {
  id: string;
  type: SectionType;
  title: string;
  visible: boolean;
  items: ResumeItem[];
}

export interface ThemeSettings {
  template: TemplateId;
  accent: string;
  fontScale: number;
  density: 'compact' | 'comfortable' | 'spacious';
  showAvatar: boolean;
  profileAlign: 'left' | 'center';
}

export interface ResumeDocument {
  schemaVersion: 1;
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  profile: Profile;
  sections: ResumeSection[];
  theme: ThemeSettings;
}

export interface ResumeScore {
  score: number;
  checks: Array<{ label: string; passed: boolean; hint: string }>;
}
