import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { Badge } from '../../shared/ui/Badge';

interface OtherProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export const OtherProjectCard: React.FC<OtherProjectCardProps> = ({ project, index, onSelect }) => {
  const { t, l } = useI18n();

  return (
    <article className="other-project">
      <button
        type="button"
        className="other-project__main"
        onClick={() => onSelect(project)}
        aria-label={`${t.projects.viewSummary}: ${l(project.title)}`}
      >
        <span className="other-project__media">
          <img src={project.image} alt={l(project.imageAlt)} loading="lazy" />
        </span>
        <span className="other-project__content">
          <span className="other-project__number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="other-project__title">{l(project.title)}</span>
          <span className="other-project__tagline">{l(project.tagline)}</span>
          <span className="other-project__tags">
            {project.tags.map((tag) => (
              <Badge key={tag.pt}>{l(tag)}</Badge>
            ))}
          </span>
          <span className="other-project__more">
            {t.projects.viewSummary}
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </span>
      </button>
    </article>
  );
};
