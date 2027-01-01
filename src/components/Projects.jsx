import { useEffect, useState } from 'react'
import { projectsData } from '../data/portfolioData'

function Projects() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [selected])

  const openModal = (project) => setSelected(project)

  const handleCardKeyDown = (event, project) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openModal(project)
    }
  }

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">03.</span> Projects
        </h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <article
              key={project.title}
              className="project-card reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
              role="button"
              tabIndex={0}
              onClick={() => openModal(project)}
              onKeyDown={(e) => handleCardKeyDown(e, project)}
              aria-label={`View case study for ${project.title}`}
            >
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-tech">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-links" onClick={(e) => e.stopPropagation()}>
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                )}
                {project.download && (
                  <a
                    href={project.download}
                    download
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download App
                  </a>
                )}
              </div>
              <span className="project-modal-hint">Click card for details →</span>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
            >
              ×
            </button>
            <p className="modal-kicker">// project overview</p>
            <h3 id="project-modal-title" className="modal-title">
              {selected.title}
            </h3>
            <p className="modal-description">{selected.description}</p>
            <div className="modal-section">
              <h4 className="modal-subtitle">Tech Stack</h4>
              <ul className="project-tech">
                {selected.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
            <div className="modal-actions">
              <a href={selected.github} target="_blank" rel="noreferrer" className="btn btn-primary">
                View on GitHub
              </a>
              {selected.demo && (
                <a href={selected.demo} target="_blank" rel="noreferrer" className="btn btn-outline">
                  Live Demo
                </a>
              )}
              {selected.download && (
                <a
                  href={selected.download}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Download App
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
