import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { Badge } from '../../shared/ui/Badge';
import { Button } from '../../shared/ui/Button';
import { GithubIcon } from '../../shared/ui/Icons';

interface ProjectSlideProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectSlide: React.FC<ProjectSlideProps> = ({ project, onSelect }) => {
  const { t, l } = useI18n();

  return (
    <article className="project-slide">
      {project.liveUrl ? (
        <a
          className="project-slide__media"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.projects.visitSite}: ${l(project.title)}`}
        >
          <img src={project.image} alt={l(project.imageAlt)} loading="lazy" />
          <span className="project-slide__badge">
            <Badge variant="live">{t.projects.liveBadge}</Badge>
          </span>
        </a>
      ) : (
        <div className="project-slide__media">
          <img src={project.image} alt={l(project.imageAlt)} loading="lazy" />
        </div>
      )}

      <div className="project-slide__body">
        <h3>{l(project.title)}</h3>
        <p className="project-slide__tagline">{l(project.tagline)}</p>
        <p className="project-slide__description">{l(project.description)}</p>

        <ul className="project-slide__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight.pt}>{l(highlight)}</li>
          ))}
        </ul>

        <div className="project-slide__tags">
          {project.tags.map((tag) => (
            <Badge key={tag.pt}>{l(tag)}</Badge>
          ))}
        </div>

        <div className="project-slide__cta">
          {project.liveUrl && (
            <Button href={project.liveUrl} target="_blank" rel="noreferrer">
              {t.projects.visitSite}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Button>
          )}
          {project.video && (
            <Button onClick={() => onSelect(project)}>
              <Play size={18} aria-hidden="true" />
              {t.projects.watchVideo}
            </Button>
          )}
          {project.githubUrl && (
            <Button variant="secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
              <GithubIcon size={18} />
              {t.projects.viewCode}
            </Button>
          )}
        </div>
        {project.slowStart && <p className="project-slide__note">{t.projects.slowStart}</p>}
      </div>
    </article>
  );
};
