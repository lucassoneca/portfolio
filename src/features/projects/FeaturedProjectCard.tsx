import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { Badge } from '../../shared/ui/Badge';
import { Button } from '../../shared/ui/Button';
import { GithubIcon } from '../../shared/ui/Icons';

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

        <div className="featured-project__cta">
          {project.liveUrl && (
            <Button href={project.liveUrl} target="_blank" rel="noreferrer">
              {t.projects.visitSite}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Button>
          )}
          {project.githubUrl && (
            <Button variant="secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
              <GithubIcon size={18} />
              {t.projects.viewCode}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};
