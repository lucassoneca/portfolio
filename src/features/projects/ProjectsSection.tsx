import React, { useCallback, useState } from 'react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { featuredProjects, otherProjects } from '../../data/projectsData';
import { SectionHeader } from '../../shared/ui/SectionHeader';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { OtherProjectCard } from './OtherProjectCard';
import { ProjectSummaryModal } from './ProjectSummaryModal';
import './Projects.css';

export const ProjectsSection: React.FC = () => {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projetos" className="section-container section-container--alt">
      <div className="section-inner">
        <SectionHeader number="02" title={t.projects.title} intro={t.projects.intro} />

        <div className="projects__featured">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>

        <div className="projects__other-header">
          <h3>{t.projects.otherTitle}</h3>
          <p>{t.projects.otherIntro}</p>
        </div>

        <div className="projects__grid">
          {otherProjects.map((project, index) => (
            <OtherProjectCard key={project.id} project={project} index={index} onSelect={setSelected} />
          ))}
        </div>
      </div>

      <ProjectSummaryModal project={selected} onClose={closeModal} />
    </section>
  );
};
