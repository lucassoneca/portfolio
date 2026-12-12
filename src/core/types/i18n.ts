export type Language = 'pt' | 'en';

/** Texto de conteúdo (camada de dados) traduzido nos dois idiomas. */
export interface LocalizedText {
  pt: string;
  en: string;
}

/** Strings de interface (rótulos, botões, títulos de seção). */
export interface I18nDictionary {
  nav: {
    about: string;
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    themeToDark: string;
    themeToLight: string;
  };
  hero: {
    greeting: string;
    viewProjects: string;
    downloadCv: string;
    downloadingCv: string;
    photoAlt: string;
    stackLabel: string;
  };
  about: {
    title: string;
    intro: string;
  };
  projects: {
    title: string;
    intro: string;
    featuredLabel: string;
    liveBadge: string;
    visitSite: string;
    otherTitle: string;
    otherIntro: string;
    viewSummary: string;
    viewCode: string;
    modalHighlights: string;
    close: string;
  };
  experience: {
    title: string;
    intro: string;
    educationTitle: string;
    present: string;
  };
  skills: {
    title: string;
    intro: string;
    levels: {
      advanced: string;
      intermediate: string;
    };
    years: string;
    year: string;
  };
  contact: {
    title: string;
    intro: string;
    emailLabel: string;
    copyEmail: string;
    emailCopied: string;
    sendEmail: string;
    downloadCv: string;
  };
  footer: {
    note: string;
    backToTop: string;
  };
}
