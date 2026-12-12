import type { LocalizedText } from './i18n';

export interface Project {
  id: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  /** Pontos mostrados no modal de resumo (projetos secundários). */
  highlights: LocalizedText[];
  featured: boolean;
  tags: LocalizedText[];
  image: string;
  imageAlt: LocalizedText;
  githubUrl?: string;
  liveUrl?: string;
}
