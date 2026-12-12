import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { Badge } from '../../shared/ui/Badge';
import { Button } from '../../shared/ui/Button';

interface FeaturedProjectCardProps {
  project: Project;
  reversed?: boolean;
}

export const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({ project, reversed = false }) => {
  const { t, l } = useI18n();

  return (
    <article className={`featured-project${reversed ? ' is-reversed' : ''}`}>
      <a
        className="featured-project__media"
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t.projects.visitSite}: ${l(project.title)}`}
      >
        <img src={project.image} alt={l(project.imageAlt)} loading="lazy" />
        <span className="featured-project__badge">
          <Badge variant="live">{t.projects.liveBadge}</Badge>
        </span>
      </a>

      <div className="featured-project__body">
        <p className="featured-project__label">{t.projects.featuredLabel}</p>
        <h3>{l(project.title)}</h3>
        <p className="featured-project__tagline">{l(project.tagline)}</p>
        <p className="featured-project__description">{l(project.description)}</p>

        <ul className="featured-project__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight.pt}>{l(highlight)}</li>
          ))}
        </ul>

        <div className="featured-project__tags">
          {project.tags.map((tag) => (
            <Badge key={tag.pt}>{l(tag)}</Badge>
          ))}
        </div>

        {project.liveUrl && (
          <Button href={project.liveUrl} target="_blank" rel="noreferrer" className="featured-project__cta">
            {t.projects.visitSite}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Button>
        )}
      </div>
    </article>
  );
};
