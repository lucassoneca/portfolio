import type { LocalizedText } from './i18n';

export interface Project {
  id: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  /** Pontos principais do projeto. */
  highlights: LocalizedText[];
  tags: LocalizedText[];
  image: string;
  imageAlt: LocalizedText;
  /** Vídeo curto exibido no modal no lugar da imagem. */
  video?: string;
  githubUrl?: string;
  extraLinks?: { label: LocalizedText; url: string }[];
  liveUrl?: string;
  /** Hospedagem gratuita que adormece: avisa que a primeira abertura demora. */
  slowStart?: boolean;
}
