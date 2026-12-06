import { skillsData } from '../data/portfolioData'

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">04.</span> Skills
        </h2>
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-level">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
