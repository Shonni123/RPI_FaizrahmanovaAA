import { useEffect, useState } from 'react';
import { SECTION_CONTENT } from '../../constants/navigation.js';

export default function SectionStub({ sectionId, onBackHome, onOpenContact }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const content = SECTION_CONTENT[sectionId];

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  if (!content) {
    return null;
  }

  if (sectionId === 'projects' && Array.isArray(content.items)) {
    return (
      <section className="projects-section" aria-labelledby="projects-title">
        <div className="projects-header">
          <div className="projects-header-text">
            <p className="hero-eyebrow">{content.eyebrow}</p>
            <h1 id="projects-title" className="projects-title">
              {content.title}
            </h1>
            <p className="projects-description">{content.description}</p>
          </div>
          <div className="projects-actions">
            <button type="button" className="btn-primary projects-contact-btn" onClick={onOpenContact}>
              Связаться
            </button>
            <button type="button" className="projects-back-btn" onClick={onBackHome}>
              Вернуться на главную
            </button>
          </div>
        </div>

        <div className="projects-grid">
          {content.items.map((project) => (
            <button
              key={project.id}
              type="button"
              className={`project-card${selectedProject?.id === project.id ? ' active' : ''}`}
              onClick={() => setSelectedProject(project)}
            >
              <span className="project-direction">{project.direction}</span>
              <h2 className="project-card-title">{project.title}</h2>
              <p className="project-card-description">{project.description}</p>
              <ul className="project-tags" aria-label="Теги проекта">
                {project.tags.map((tag) => (
                  <li key={tag} className="project-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        {selectedProject && (
          <div
            className="modal-overlay"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProject(null);
              }
            }}
          >
            <div
              className="modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Закрыть окно"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
              <p className="modal-eyebrow">{selectedProject.direction}</p>
              <h2 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h2>
              <p className="modal-lead">{selectedProject.description}</p>
              <p className="modal-text">{selectedProject.details}</p>
              {selectedProject.result && (
                <p className="project-modal-result">{selectedProject.result}</p>
              )}
              <ul className="project-tags project-modal-tags" aria-label="Теги проекта">
                {selectedProject.tags.map((tag) => (
                  <li key={tag} className="project-tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="modal-actions project-modal-actions">
                <button
                  type="button"
                  className="projects-back-btn"
                  onClick={() => setSelectedProject(null)}
                >
                  Закрыть
                </button>
                <button
                  type="button"
                  className="btn-primary modal-action-btn"
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenContact();
                  }}
                >
                  Связаться
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="section-stub" aria-labelledby="stub-title">
      <div className="stub-card">
        <p className="hero-eyebrow">{content.eyebrow}</p>
        <h1 id="stub-title" className="stub-title">
          {content.title}
        </h1>
        <p className="stub-description">{content.description}</p>
        <button type="button" className="btn btn-primary" onClick={onBackHome}>
          Вернуться на главную
        </button>
      </div>
    </section>
  );
}
