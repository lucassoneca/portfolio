import React from 'react';
import { useI18n } from '../../core/i18n';
import { profileData } from '../../data/profileData';
import { SectionHeader } from '../../shared/ui/SectionHeader';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  const { t, l } = useI18n();

  return (
    <section id="sobre" className="section-container">
      <SectionHeader number="01" title={t.about.title} intro={t.about.intro} />

      <div className="about__grid">
        <div className="about__text">
          {profileData.about.map((paragraph) => (
            <p key={paragraph.pt}>{l(paragraph)}</p>
          ))}
        </div>

        <dl className="about__facts">
          {profileData.facts.map((fact) => (
            <div key={fact.label.pt} className="about__fact">
              <dt>{l(fact.label)}</dt>
              <dd>{l(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
