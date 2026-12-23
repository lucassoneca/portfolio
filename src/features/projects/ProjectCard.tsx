import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { Badge } from '../../shared/ui/Badge';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const { t, l } = useI18n();

  return (
    <article className="project-card">
      <button
        type="button"
        className="project-card__main"
        onClick={() => onSelect(project)}
        aria-label={`${t.projects.viewSummary}: ${l(project.title)}`}
      >
        <span className="project-card__media">
          <img src={project.image} alt={l(project.imageAlt)} loading="lazy" />
          {project.liveUrl && (
            <span className="project-slide__badge">
              <Badge variant="live">{t.projects.liveBadge}</Badge>
            </span>
          )}
        </span>
        <span className="project-card__content">
          <span className="project-card__title">{l(project.title)}</span>
          <span className="project-card__tagline">{l(project.tagline)}</span>
          <span className="project-card__tags">
            {project.tags.map((tag) => (
              <Badge key={tag.pt}>{l(tag)}</Badge>
            ))}
          </span>
          <span className="project-card__more">
            {t.projects.viewSummary}
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </span>
      </button>
    </article>
  );
};
