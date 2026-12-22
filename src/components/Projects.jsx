import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Images,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROJECTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Projects.css';

export default function Projects() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) => ({
          ...prev,
          index: (prev.index + 1) % prev.screenshots.length,
        }));
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) => ({
          ...prev,
          index: (prev.index - 1 + prev.screenshots.length) % prev.screenshots.length,
        }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected engineering &amp; AI work"
          subtitle="Full-stack web applications, RAG-powered AI systems, and applied machine learning research with live project previews."
        />

        <div className="projects__grid">
          {PROJECTS.map((project, idx) => {
            const hasShots = project.screenshots && project.screenshots.length > 0;
            return (
              <motion.article
                key={project.id}
                className="project-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="project-card__top">
                  <span className="badge badge--accent">{project.badge}</span>
                  <span className="project-card__index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                </div>

                {hasShots && (
                  <button
                    type="button"
                    className="project-card__preview"
                    onClick={() =>
                      setLightbox({
                        title: project.title,
                        screenshots: project.screenshots,
                        index: 0,
                      })
                    }
                    aria-label={`View ${project.title} screenshots`}
                  >
                    <img
                      src={project.screenshots[0].src}
                      alt={`${project.title} — ${project.screenshots[0].label}`}
                      className="project-card__preview-img"
                      loading="lazy"
                    />
                    <span className="project-card__preview-overlay">
                      <Images size={15} aria-hidden="true" />
                      <span>
                        View {project.screenshots.length} Screenshot
                        {project.screenshots.length > 1 ? 's' : ''}
                      </span>
                    </span>
                  </button>
                )}

                <div className="project-card__heading">
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__subtitle">{project.subtitle}</p>
                </div>

                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__features" aria-label={`${project.title} key features`}>
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className="project-card__feature">
                      <CheckCircle2
                        size={15}
                        className="project-card__feature-icon"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__footer">
                  <ul className="project-card__tech" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="badge">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__actions">
                    {hasShots && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          setLightbox({
                            title: project.title,
                            screenshots: project.screenshots,
                            index: 0,
                          })
                        }
                      >
                        <Images size={15} aria-hidden="true" />
                        <span>Screenshots ({project.screenshots.length})</span>
                      </button>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm project-card__github"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GitHubIcon size={15} />
                      <span>View on GitHub</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} screenshots`}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox__dialog glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__header">
              <div>
                <h3 className="lightbox__title">{lightbox.title}</h3>
                <p className="lightbox__caption">
                  {lightbox.screenshots[lightbox.index].label} ({lightbox.index + 1} /{' '}
                  {lightbox.screenshots.length})
                </p>
              </div>
              <button
                type="button"
                className="lightbox__close"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox__stage">
              <img
                src={lightbox.screenshots[lightbox.index].src}
                alt={`${lightbox.title} — ${lightbox.screenshots[lightbox.index].label}`}
                className="lightbox__img"
              />
            </div>

            {lightbox.screenshots.length > 1 && (
              <div className="lightbox__controls">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index - 1 + prev.screenshots.length) % prev.screenshots.length,
                    }))
                  }
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="lightbox__dots">
                  {lightbox.screenshots.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      className={`lightbox__dot ${sIdx === lightbox.index ? 'lightbox__dot--active' : ''}`}
                      onClick={() => setLightbox((prev) => ({ ...prev, index: sIdx }))}
                      aria-label={`View screenshot ${sIdx + 1}: ${shot.label}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.screenshots.length,
                    }))
                  }
                >
                  <span>Next</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
