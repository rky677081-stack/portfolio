import { useEffect, useState } from 'react'
import { certificationsData } from '../data/portfolioData'

function Certifications() {
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    if (!preview) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setPreview(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [preview])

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
              className="certification-card glass-card reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="cert-top">
                <span className="cert-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </span>
                <span className="certification-year">{item.year}</span>
              </div>
              <h3 className="certification-title">{item.title}</h3>
              <p className="certification-issuer">{item.issuer}</p>
              <div className="cert-actions">
                <button
                  type="button"
                  className="cert-preview-btn"
                  onClick={() => setPreview(item)}
                >
                  Preview
                </button>
                <a
                  className="certification-link"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Verify ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div className="modal-backdrop" role="presentation" onClick={() => setPreview(null)}>
          <div
            className="modal-card modal-cert"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setPreview(null)}
              aria-label="Close certificate preview"
            >
              ×
            </button>
            <p className="modal-kicker">// {preview.issuer} · {preview.year}</p>
            <h3 id="cert-modal-title" className="modal-title">
              {preview.title}
            </h3>
            {preview.previewUrl && (
              <div className="cert-frame-wrap">
                <iframe
                  src={preview.previewUrl}
                  title={preview.title}
                  className="cert-frame"
                  allow="autoplay"
                  loading="lazy"
                />
              </div>
            )}
            <div className="modal-actions">
              <a href={preview.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-magnetic">
                Open on Google Drive ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Certifications
