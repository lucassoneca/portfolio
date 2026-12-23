import React, { useCallback, useState } from 'react';
import { GalleryHorizontal, LayoutGrid } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { projectsData } from '../../data/projectsData';
import { Button } from '../../shared/ui/Button';
import { SectionHeader } from '../../shared/ui/SectionHeader';
import { ProjectCard } from './ProjectCard';
import { ProjectCarousel } from './ProjectCarousel';
import { ProjectSummaryModal } from './ProjectSummaryModal';
import './Projects.css';

export const ProjectsSection: React.FC = () => {
  const { t } = useI18n();
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const toggle = (
    <Button variant="secondary" onClick={() => setShowAll(!showAll)}>
      {showAll ? <GalleryHorizontal size={18} aria-hidden="true" /> : <LayoutGrid size={18} aria-hidden="true" />}
      {showAll ? t.projects.showCarousel : `${t.projects.showAll} (${projectsData.length})`}
    </Button>
  );

  return (
    <section id="projetos" className="section-container section-container--alt">
      <div className="section-inner">
        <SectionHeader number="02" title={t.projects.title} intro={t.projects.intro} />

        {showAll ? (
          <>
            <div className="projects__view">{toggle}</div>
            <div className="projects__grid">
              {projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={setSelected} />
              ))}
            </div>
          </>
        ) : (
          <ProjectCarousel projects={projectsData} onSelect={setSelected} action={toggle} />
        )}
      </div>

      <ProjectSummaryModal project={selected} onClose={closeModal} />
    </section>
  );
};
