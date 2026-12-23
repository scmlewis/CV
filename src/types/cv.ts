export type RoleLens = 'all' | 'insights' | 'analytics' | 'research' | 'finance';

export type ExperienceViewMode = 'editorial' | 'compact' | 'timeline';

export type SectionKey = 'about' | 'experience' | 'education' | 'skills' | 'certifications';

export interface RoleLensOption {
  id: RoleLens;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ExperienceMetric {
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  startDate: string; // YYYY-MM
  endDate: string;   // YYYY-MM or 'present'
  dateLabel: string;
  location: string;
  summary: string;
  highlights: string[];
  sectors: string[];
  lenses: Exclude<RoleLens, 'all'>[];
  keyMetric?: ExperienceMetric;
  visible: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  grade: string;
  focus: string;
  details: string[];
  lenses: Exclude<RoleLens, 'all'>[];
  visible: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  lenses: Exclude<RoleLens, 'all'>[];
  visible: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  credentialGroup: 'analytics' | 'research' | 'executive' | 'insurance';
  lenses: Exclude<RoleLens, 'all'>[];
  visible: boolean;
}

export interface CompetencyItem {
  id: string;
  name: string;
  lenses: Exclude<RoleLens, 'all'>[];
  visible: boolean;
}

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: string;
  visible: boolean;
}

export interface ProfileData {
  name: string;
  eyebrow: string;
  disciplines: string[];
  location: string;
  availability: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  leadSummary: string;
  extendedBio: string;
  lensSummaries: Record<RoleLens, string>;
  avatarDataUrl: string | null;
}

export interface SectionConfig {
  key: SectionKey;
  label: string;
  visible: boolean;
}

export interface CVData {
  profile: ProfileData;
  experience: ExperienceItem[];
  education: EducationItem[];
  competencies: CompetencyItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  sections: SectionConfig[];
}

export interface PrintSettings {
  template: 'editorial' | 'swiss';
  density: 'standard' | 'compact';
  respectActiveLens: boolean;
  showLanguages: boolean;
  showCertifications: boolean;
  showCompetencies: boolean;
  showGrade: boolean;
  showLinks: boolean;
  showAvatar: boolean;
}
