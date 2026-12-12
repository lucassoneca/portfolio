import React from 'react';
import { useI18n } from '../../core/i18n';
import { educationData, experienceData } from '../../data/experienceData';
import { Badge } from '../../shared/ui/Badge';
import { SectionHeader } from '../../shared/ui/SectionHeader';
import './ExperienceTimeline.css';

export const ExperienceTimeline: React.FC = () => {
  const { t, l } = useI18n();

  return (
    <section id="experiencia" className="section-container">
      <SectionHeader number="03" title={t.experience.title} intro={t.experience.intro} />

      <ol className="experience__list">
        {experienceData.map((item) => (
          <li key={item.id} className="experience__item">
            <div className="experience__meta">
              <p className="experience__period">{l(item.period)}</p>
              <p className="experience__company">{item.company}</p>
            </div>

            <div className="experience__body">
              <h3>{l(item.role)}</h3>
              {item.employmentNote && (
                <p className="experience__note">{l(item.employmentNote)}</p>
              )}
              <p className="experience__summary">{l(item.summary)}</p>

              <ul className="experience__highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight.pt}>{l(highlight)}</li>
                ))}
              </ul>

              <div className="experience__tags">
                {item.technologies.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="experience__education-title">{t.experience.educationTitle}</h3>
      <ul className="education__list">
        {educationData.map((item) => (
          <li key={item.id} className="education__item">
            <div>
              <p className="education__title">{l(item.title)}</p>
              <p className="education__institution">{l(item.institution)}</p>
              {item.note && <p className="education__note">{l(item.note)}</p>}
            </div>
            <p className="education__period">{l(item.period)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
