import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import { useTheme } from '../../core/theme/ThemeContext';
import type { Language } from '../../core/types/i18n';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { t, language, setLanguage } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#sobre', label: t.nav.about },
    { href: '#projetos', label: t.nav.projects },
    { href: '#experiencia', label: t.nav.experience },
    { href: '#habilidades', label: t.nav.skills },
    { href: '#contato', label: t.nav.contact },
  ];

  const languageButton = (lang: Language, label: string) => (
    <button
      type="button"
      className={`navbar__lang-btn${language === lang ? ' is-active' : ''}`}
      onClick={() => setLanguage(lang)}
      aria-pressed={language === lang}
    >
      {label}
    </button>
  );

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#inicio" className="navbar__brand" aria-label="Lucas Bezerra">
          <span className="navbar__brand-mark" aria-hidden="true">LB</span>
          <span className="navbar__brand-name">Lucas Bezerra</span>
        </a>

        <nav className={`navbar__links${menuOpen ? ' is-open' : ''}`} aria-label="Principal">
          {links.map((link, index) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              <span className="navbar__link-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__lang" role="group" aria-label={t.nav.languageLabel}>
            {languageButton('pt', 'PT')}
            {languageButton('en', 'EN')}
          </div>

          <button
            type="button"
            className="navbar__icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t.nav.themeToDark : t.nav.themeToLight}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="navbar__icon-btn navbar__menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};
