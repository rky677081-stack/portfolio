import { aboutData, educationData, heroStats } from '../data/portfolioData'
import AnimatedStat from './AnimatedStat'

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">01.</span> About Me
        </h2>
        <div className="about-grid">
          <div className="about-text glass-card reveal">
            {aboutData.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <div className="about-stats">
              {heroStats.map((stat) => (
                <AnimatedStat key={stat.label} {...stat} />
              ))}
            </div>
          </div>

          <div className="about-side reveal">
            <div className="about-panel glass-card">
              <h3 className="about-subtitle">Career Highlights</h3>
              <ul className="about-highlights">
                {aboutData.highlights.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="about-panel glass-card">
              <h3 className="about-subtitle">Education</h3>
              <div className="edu-timeline">
                {educationData.map((edu) => (
                  <div key={edu.degree} className="edu-item">
                    <span className="edu-dot" aria-hidden="true" />
                    <p className="edu-period">{edu.period}</p>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-institution">{edu.institution}</p>
                    <p className="edu-details">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
