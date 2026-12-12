export type ThemeMode = 'light' | 'dark';

export interface ThemeConfig {
  id: ThemeMode;
  /** Cor de fundo principal, espelhada em variables.css (meta theme-color). */
  background: string;
  isDark: boolean;
}
