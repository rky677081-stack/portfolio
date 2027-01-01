import { useMemo } from 'react'
import { skillsData } from '../data/portfolioData'

const categoryOrder = [
  'Frontend',
  'Backend & APIs',
  'Databases',
  'Odoo & Testing',
  'AI & Automation',
  'Developer Tools',
]

function CategoryIcon({ category }) {
  switch (category) {
    case 'Frontend':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'Backend & APIs':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
          <line x1="7" y1="17" x2="7.01" y2="17" />
        </svg>
      )
    case 'Databases':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      )
    case 'Odoo & Testing':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      )
    case 'AI & Automation':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      )
  }
}

function Skills() {
  const grouped = useMemo(() => {
    const map = {}
    skillsData.forEach((skill) => {
      const cat = skill.category || 'Developer Tools'
      if (!map[cat]) map[cat] = []
      map[cat].push(skill)
    })
    return categoryOrder.filter((cat) => map[cat]).map((cat) => ({ name: cat, items: map[cat] }))
  }, [])

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">04.</span> Skills
        </h2>
        <div className="skill-categories-grid">
          {grouped.map((group, gIdx) => (
            <div
              key={group.name}
              className="skill-category-card glass-card reveal"
              style={{ transitionDelay: `${gIdx * 80}ms` }}
            >
              <div className="skill-category-header">
                <span className="skill-category-icon">
                  <CategoryIcon category={group.name} />
                </span>
                <h3 className="skill-category-title">{group.name}</h3>
              </div>
              <div className="skill-bars">
                {group.items.map((skill) => (
                  <div key={skill.name} className="skill-bar-row">
                    <div className="skill-bar-meta">
                      <span className="skill-bar-name">{skill.name}</span>
                      <span className="skill-bar-level">
                        {skill.level} · {skill.percent}%
                      </span>
                    </div>
                    <div className="skill-bar-track" aria-hidden="true">
                      <div
                        className="skill-bar-fill"
                        style={{ '--skill-pct': `${skill.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
