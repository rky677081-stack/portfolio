import { useEffect, useMemo, useState } from 'react'
import { projectsData } from '../data/portfolioData'

const categories = ['All', ...new Set(projectsData.map((p) => p.category))]

function ProjectPreview({ project }) {
  const accent = project.accent || 'var(--accent)'
  return (
    <div className="project-preview" aria-hidden="true">
      <div
        className="project-preview-glow"
        style={{ background: `radial-gradient(circle at 28% 35%, ${accent}44, transparent 62%)` }}
      />
      <div className="project-preview-chrome">
        <span />
        <span />
        <span />
        <small>{project.category}</small>
      </div>
      <div className="project-preview-body">
        <p className="project-preview-code">&lt;{project.title.replace(/\s+/g, '')} /&gt;</p>
        <div className="project-preview-tags">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [selected, setSelected] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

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

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projectsData.filter((project) => {
      const matchCat = activeCategory === 'All' || project.category === activeCategory
      const matchQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q))
      return matchCat && matchQuery
    })
  }, [activeCategory, query])

  const handleCardKeyDown = (event, project) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setSelected(project)
    }
  }

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">03.</span> Projects
        </h2>

        <div className="projects-toolbar reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-tab${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <label className="search-box">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
            />
          </label>
        </div>

        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <article
                key={project.title}
                className="project-card glass-card reveal reveal-visible"
                style={{ transitionDelay: `${index * 60}ms` }}
                role="button"
                tabIndex={0}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
                aria-label={`View case study for ${project.title}`}
              >
                <ProjectPreview project={project} />
                <div className="project-card-body">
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
                  <span className="project-modal-hint">Open case study →</span>
                </div>
              </article>
            ))
          ) : (
            <p className="empty-state">No projects matched &ldquo;{query}&rdquo;. Try clearing your search.</p>
          )}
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
            <p className="modal-kicker">// {selected.category} case study</p>
            <h3 id="project-modal-title" className="modal-title">
              {selected.title}
            </h3>
            <p className="modal-description">{selected.description}</p>

            {selected.challenges && (
              <div className="modal-grid">
                <div className="modal-info-box">
                  <h4 className="modal-subtitle">Challenge</h4>
                  <p>{selected.challenges}</p>
                </div>
                <div className="modal-info-box">
                  <h4 className="modal-subtitle">Solution</h4>
                  <p>{selected.solutions}</p>
                </div>
              </div>
            )}

            <div className="modal-section">
              <h4 className="modal-subtitle">Tech Stack</h4>
              <ul className="project-tech">
                {selected.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
            <div className="modal-actions">
              <a href={selected.github} target="_blank" rel="noreferrer" className="btn btn-primary btn-magnetic">
                View on GitHub
              </a>
              {selected.demo && (
                <a href={selected.demo} target="_blank" rel="noreferrer" className="btn btn-outline btn-magnetic">
                  Live Demo
                </a>
              )}
              {selected.download && (
                <a
                  href={selected.download}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-magnetic"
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
