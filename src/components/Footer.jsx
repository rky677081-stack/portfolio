import { personalData } from '../data/portfolioData'
import { QRCodeSVG } from 'qrcode.react'

const resumeUrl = `${window.location.origin}${import.meta.env.BASE_URL}Ravi_Yadav_Resume_OnePage.pdf`

const qrThemes = {
  orange: { bg: '#fff5eb', fg: '#120d0a' },
  blue: { bg: '#e6f1ff', fg: '#0a192f' },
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
