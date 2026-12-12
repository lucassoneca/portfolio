import type { LocalizedText } from './i18n';

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  /** Ex.: "Cargo comissionado" / "Commissioned position". */
  employmentNote?: LocalizedText;
  period: LocalizedText;
  current: boolean;
  summary: LocalizedText;
  highlights: LocalizedText[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  title: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
  note?: LocalizedText;
}
