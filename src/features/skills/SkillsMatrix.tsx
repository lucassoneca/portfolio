import React from 'react';
import { useI18n } from '../../core/i18n';
import { skillsData } from '../../data/skillsData';
import { Badge } from '../../shared/ui/Badge';
import { Card } from '../../shared/ui/Card';
import { SectionHeader } from '../../shared/ui/SectionHeader';
import './SkillsMatrix.css';

export const SkillsMatrix: React.FC = () => {
  const { t, l } = useI18n();

  return (
    <section id="habilidades" className="section-container section-container--alt">
      <div className="section-inner">
        <SectionHeader number="04" title={t.skills.title} intro={t.skills.intro} />

        <div className="skills__grid">
          {skillsData.map((group) => (
            <Card key={group.id} className="skills__card">
              <h3>{l(group.title)}</h3>
              <p className="skills__description">{l(group.description)}</p>

              <ul className="skills__list">
                {group.skills.map((skill) => (
                  <li key={skill.name.pt} className="skills__item">
                    <span className="skills__name">{l(skill.name)}</span>
                    <span className="skills__meta">
                      <Badge variant="level">{t.skills.levels[skill.level]}</Badge>
                      {skill.years !== undefined && (
                        <span className="skills__years">
                          {skill.years} {skill.years === 1 ? t.skills.year : t.skills.years}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
