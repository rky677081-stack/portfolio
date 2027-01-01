import { useState } from 'react'
import { experienceData } from '../data/portfolioData'

function Experience() {
  const [expanded, setExpanded] = useState(0)

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">02.</span> Experience
        </h2>
        <div className="experience-timeline">
          {experienceData.map((job, index) => {
            const isOpen = expanded === index
            return (
              <article
                key={job.company}
                className={`experience-card glass-card reveal${isOpen ? ' is-expanded' : ''}`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className={`timeline-node${job.isCurrent ? ' is-current' : ''}`} aria-hidden="true" />
                <div className="experience-header">
                  <div className="experience-title-row">
                    <h3 className="experience-role">
                      {job.role} <span className="experience-accent">@ {job.company}</span>
                    </h3>
                    <button
                      type="button"
                      className="experience-toggle"
                      onClick={() => setExpanded(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? 'Hide details' : 'Show details'}
                    </button>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-period">{job.period}</span>
                    <span className="experience-location">{job.location}</span>
                    {job.isCurrent && (
                      <span className="experience-badge">
                        <span className="badge-pulse" aria-hidden="true" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="experience-summary">{job.summary}</p>
                  <ul className="project-tech experience-tech">
                    {job.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                {isOpen && (
                  <ul className="experience-points">
                    {job.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
