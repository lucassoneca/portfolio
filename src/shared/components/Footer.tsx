import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import { profileData } from '../../data/profileData';
import './Footer.css';

export const Footer: React.FC = () => {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>
          © {year} {profileData.fullName}. {t.footer.note}
        </p>
        <a href="#inicio" className="footer__top">
          {t.footer.backToTop}
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
