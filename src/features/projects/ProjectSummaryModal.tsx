import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { Badge } from '../../shared/ui/Badge';
import { Button } from '../../shared/ui/Button';
import { GithubIcon } from '../../shared/ui/Icons';
import { Modal } from '../../shared/ui/Modal';

interface ProjectSummaryModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectSummaryModal: React.FC<ProjectSummaryModalProps> = ({ project, onClose }) => {
  const { t, l } = useI18n();

  return (
    <Modal
      isOpen={project !== null}
      onClose={onClose}
      title={project ? l(project.title) : undefined}
      subtitle={project ? l(project.tagline) : undefined}
      closeLabel={t.projects.close}
    >
      {project && (
        <div className="project-modal">
          {project.video ? (
            <video
              className="project-modal__image"
              src={project.video}
              poster={project.image}
              aria-label={`${t.projects.videoLabel}: ${l(project.title)}`}
              controls
              muted
              loop
              playsInline
            />
          ) : (
            <img className="project-modal__image" src={project.image} alt={l(project.imageAlt)} />
          )}
          <p className="project-modal__description">{l(project.description)}</p>

          <h4>{t.projects.modalHighlights}</h4>
          <ul className="project-modal__highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight.pt}>{l(highlight)}</li>
            ))}
          </ul>

          <div className="project-modal__tags">
            {project.tags.map((tag) => (
              <Badge key={tag.pt}>{l(tag)}</Badge>
            ))}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="project-modal__actions">
              {project.githubUrl && (
                <Button href={project.githubUrl} target="_blank" rel="noreferrer">
                  <GithubIcon size={18} />
                  {t.projects.viewCode}
                </Button>
              )}
              {project.extraLinks?.map((link) => (
                <Button key={link.url} variant="secondary" href={link.url} target="_blank" rel="noreferrer">
                  <GithubIcon size={18} />
                  {l(link.label)}
                </Button>
              ))}
              {project.liveUrl && (
                <Button variant="secondary" href={project.liveUrl} target="_blank" rel="noreferrer">
                  {t.projects.visitSite}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Button>
              )}
            </div>
          )}
          {project.slowStart && <p className="project-slide__note">{t.projects.slowStart}</p>}
        </div>
      )}
    </Modal>
  );
};
