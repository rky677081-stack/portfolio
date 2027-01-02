import { personalData } from '../data/portfolioData'
import { QRCodeSVG } from 'qrcode.react'

const resumeUrl = `${window.location.origin}${import.meta.env.BASE_URL}Ravi_Yadav_Resume_OnePage.pdf`

const qrThemes = {
  orange: { bg: '#fff5eb', fg: '#120d0a' },
  cyan: { bg: '#e6f7ff', fg: '#050510' },
  purple: { bg: '#f5ebff', fg: '#070412' },
  emerald: { bg: '#e6fff5', fg: '#040b0d' },
  netflix: { bg: '#fff0f1', fg: '#0a0203' },
}

function Footer({ theme = 'orange' }) {
  const qrPalette = qrThemes[theme] ?? qrThemes.orange

  return (
    <footer className="footer">
      <div className="container">
        <div className="resume-card">
          <div className="resume-text">
            <p className="resume-kicker">// resume</p>
            <h3 className="resume-title">Scan to download my resume</h3>
            <p className="resume-hint">
              Point your phone camera at the code, or grab the PDF here.
            </p>
            <a
              className="btn btn-outline resume-link"
              href={resumeUrl}
              download="Ravi_Yadav_Resume_OnePage.pdf"
            >
              Download PDF
            </a>
          </div>
          <a
            className="resume-qr"
            href={resumeUrl}
            download="Ravi_Yadav_Resume_OnePage.pdf"
            aria-label="Download Ravi Yadav's resume as a PDF"
          >
            <QRCodeSVG
              value={resumeUrl}
              size={132}
              level="M"
              bgColor={qrPalette.bg}
              fgColor={qrPalette.fg}
              includeMargin={false}
            />
          </a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} {personalData.name}. Built with React & Vite.
        </p>
      </div>
    </footer>
  )
}

export default Footer
