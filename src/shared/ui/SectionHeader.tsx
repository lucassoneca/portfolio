import React from 'react';
import './SectionHeader.css';

interface SectionHeaderProps {
  /** Número da seção, ex.: "01". */
  number: string;
  title: string;
  intro?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ number, title, intro }) => (
  <header className="section-header">
    <p className="section-header__number" aria-hidden="true">
      {number}
    </p>
    <div>
      <h2 className="section-header__title">{title}</h2>
      {intro && <p className="section-header__intro">{intro}</p>}
    </div>
  </header>
);
