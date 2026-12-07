import { personalData } from '../data/portfolioData'
import { QRCodeSVG } from 'qrcode.react'

const resumeUrl = `${window.location.origin}${import.meta.env.BASE_URL}Ravi_Yadav_Resume_OnePage.pdf`

function Footer() {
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
              bgColor="#e6f1ff"
              fgColor="#0a192f"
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
