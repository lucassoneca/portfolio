import type { ThemeConfig, ThemeMode } from '../types/theme';

/**
 * Dois temas apenas: claro (off-white quente) e escuro.
 * Os tokens de cor de verdade ficam em src/styles/variables.css,
 * chaveados por [data-theme='light' | 'dark'].
 */
export const THEMES: Record<ThemeMode, ThemeConfig> = {
  light: { id: 'light', background: '#faf6f0', isDark: false },
  dark: { id: 'dark', background: '#171210', isDark: true },
};

export const THEME_STORAGE_KEY = 'portfolio_theme';
