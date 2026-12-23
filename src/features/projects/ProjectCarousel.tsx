import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import type { Project } from '../../core/types/project';
import { ProjectSlide } from './ProjectSlide';

interface ProjectCarouselProps {
  projects: Project[];
  onSelect: (project: Project) => void;
  /** Botão mostrado na mesma linha das setas. */
  action: React.ReactNode;
}

/** Um projeto por vez. A rolagem é do próprio navegador, então arrastar no celular já funciona. */
export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ projects, onSelect, action }) => {
  const { t, l } = useI18n();
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    const slide = track.current?.children[index] as HTMLElement | undefined;
    if (!track.current || !slide) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current.scrollTo({ left: slide.offsetLeft, behavior: reduced ? 'instant' : 'smooth' });
    // Com as animações desligadas no sistema, o projeto surge no lugar, sem deslizar
    if (reduced) slide.animate({ opacity: [0, 1] }, { duration: 500, easing: 'ease-out' });
  };

  const handleScroll = () => {
    const list = track.current;
    if (!list) return;
    const distances = Array.from(list.children, (slide) =>
      Math.abs((slide as HTMLElement).offsetLeft - list.scrollLeft),
    );
    // No fim da lista o último projeto pode não chegar até a borda esquerda
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    setCurrent(atEnd ? projects.length - 1 : distances.indexOf(Math.min(...distances)));
  };

  return (
    <div className="carousel" role="region" aria-roledescription={t.projects.carousel} aria-label={t.projects.title}>
      <div className="carousel__controls">
        <button
          type="button"
          className="carousel__arrow"
          aria-label={t.projects.previous}
          aria-disabled={current === 0}
          onClick={() => goTo(current - 1)}
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <p className="carousel__position" aria-live="polite">
          <span>{current + 1}/{projects.length}</span> {l(projects[current].title)}
        </p>
        <button
          type="button"
          className="carousel__arrow"
          aria-label={t.projects.next}
          aria-disabled={current === projects.length - 1}
          onClick={() => goTo(current + 1)}
        >
          <ArrowRight size={20} aria-hidden="true" />
        </button>
        <div className="carousel__action">{action}</div>
      </div>

      <ul ref={track} className="carousel__track" onScroll={handleScroll}>
        {projects.map((project, index) => (
          <li key={project.id} className="carousel__item" inert={index !== current}>
            <ProjectSlide project={project} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    </div>
  );
};
