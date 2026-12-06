import { certificationsData } from '../data/portfolioData'

function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="section-number">05.</span> Certifications
        </h2>
        <div className="certifications-grid">
          {certificationsData.map((item, index) => (
            <article
              key={item.url}
              className="certification-card reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <h3 className="certification-title">{item.title}</h3>
              <p className="certification-issuer">{item.issuer}</p>
              <p className="certification-year">{item.year}</p>
              <a
                className="certification-link"
                href={item.url}
                target="_blank"
                rel="noreferrer"
              >
                View certificate
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
