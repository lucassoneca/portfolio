import type { LocalizedText } from './i18n';

export type SkillLevel = 'advanced' | 'intermediate';

export interface SkillItem {
  name: LocalizedText;
  level: SkillLevel;
  /** Anos de uso prático, quando faz sentido indicar. Sem porcentagens. */
  years?: number;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: SkillItem[];
}
