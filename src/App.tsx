import { useState, useEffect, useCallback } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import './App.css'

const VCARD = `BEGIN:VCARD
VERSION:3.0
FN:Chris Nelson
N:Nelson;Chris;;;
TITLE:Chief Technology Officer
ORG:Navatar Health
EMAIL;TYPE=WORK:chris@navatarhealth.com
URL:https://www.linkedin.com/in/chris-nelson-mpls/
URL:https://github.com/biotic-labor
NOTE:Every 1% Counts
END:VCARD`

const downloadVCard = () => {
  const blob = new Blob([VCARD], { type: 'text/vcard' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'chris-nelson.vcf'
  link.click()
  URL.revokeObjectURL(url)
}

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
  </svg>
)

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const SoundCloudIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.084-.1zm-.899 1.756c-.073 0-.134.06-.134.12l-.2 1.475.2 1.418c0 .073.061.133.134.133.074 0 .134-.06.134-.133l.226-1.418-.226-1.475c0-.073-.06-.12-.134-.12zm1.788-.875c-.073 0-.134.06-.134.133l-.218 2.029.218 1.969c0 .074.061.134.134.134.073 0 .134-.06.134-.134l.255-1.969-.255-2.029c0-.074-.061-.133-.134-.133zm.899-.434c-.088 0-.159.067-.159.16l-.208 2.303.208 2.182c0 .087.071.16.159.16.087 0 .159-.073.159-.16l.233-2.182-.233-2.303c0-.093-.072-.16-.159-.16zm.908-.18c-.1 0-.181.08-.181.18l-.2 2.482.2 2.34c0 .1.081.18.181.18s.18-.08.18-.18l.226-2.34-.226-2.482c0-.1-.08-.18-.18-.18zm.899-.174c-.113 0-.206.093-.206.206l-.191 2.656.191 2.465c0 .114.093.207.206.207.114 0 .207-.093.207-.207l.218-2.465-.218-2.656c0-.113-.093-.206-.207-.206zm.899-.166c-.127 0-.229.1-.229.229l-.183 2.822.183 2.542c0 .127.102.229.229.229.126 0 .229-.102.229-.229l.209-2.542-.209-2.822c0-.129-.103-.229-.229-.229zm.899-.089c-.14 0-.254.114-.254.254l-.175 2.911.175 2.57c0 .14.114.254.254.254.14 0 .254-.114.254-.254l.2-2.57-.2-2.911c0-.14-.114-.254-.254-.254zm.908-.073c-.153 0-.28.127-.28.28l-.167 2.984.167 2.596c0 .153.127.28.28.28.153 0 .28-.127.28-.28l.192-2.596-.192-2.984c0-.153-.127-.28-.28-.28zm.908-.047c-.167 0-.307.14-.307.307l-.159 3.031.159 2.618c0 .167.14.307.307.307.166 0 .306-.14.306-.307l.182-2.618-.182-3.031c0-.167-.14-.307-.306-.307zm.908-.04c-.18 0-.334.154-.334.334l-.151 3.071.151 2.636c0 .18.154.334.334.334.18 0 .333-.154.333-.334l.175-2.636-.175-3.071c0-.18-.153-.334-.333-.334zm3.917 1.027c-.194 0-.35.158-.35.35l-.093 2.09.093 2.018c0 .194.156.35.35.35.193 0 .35-.156.35-.35l.106-2.018-.106-2.09c0-.192-.157-.35-.35-.35zm-.908-.053c-.207 0-.374.167-.374.374l-.118 2.143.118 2.057c0 .207.167.374.374.374.206 0 .373-.167.373-.374l.134-2.057-.134-2.143c0-.207-.167-.374-.373-.374zm-.916-.046c-.22 0-.4.18-.4.4l-.126 2.189.126 2.083c0 .22.18.4.4.4.22 0 .4-.18.4-.4l.142-2.083-.142-2.189c0-.22-.18-.4-.4-.4zm-.908-.04c-.233 0-.424.19-.424.424l-.134 2.229.134 2.11c0 .233.191.424.424.424.233 0 .424-.191.424-.424l.15-2.11-.15-2.229c0-.234-.191-.424-.424-.424zm3.632-.013c-.247 0-.45.203-.45.45l-.1 2.242.1 2.123c0 .247.203.45.45.45.246 0 .45-.203.45-.45l.109-2.123-.109-2.242c0-.247-.204-.45-.45-.45zm.9-.013c-.26 0-.475.214-.475.475l-.093 2.255.093 2.135c0 .26.215.475.475.475.26 0 .475-.215.475-.475l.1-2.135-.1-2.255c0-.261-.215-.475-.475-.475zm.899-.014c-.274 0-.5.226-.5.5l-.085 2.269.085 2.147c0 .274.226.5.5.5.273 0 .5-.226.5-.5l.092-2.147-.092-2.269c0-.274-.227-.5-.5-.5zm2.583 1.167c-.3 0-.542.242-.542.542v4.284c0 .3.242.542.542.542h5.708c1.566 0 2.837-1.271 2.837-2.837 0-1.567-1.271-2.838-2.837-2.838-.427 0-.832.095-1.195.263-.316-1.82-1.892-3.207-3.804-3.207-1.11 0-2.121.472-2.826 1.227-.192.166-.273.383-.273.616v.001l.09 4.407z"/>
  </svg>
)

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
)

interface EasterEggModalProps {
  onClose: () => void
}

const EasterEggModal = ({ onClose }: EasterEggModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="easter-egg-overlay" onClick={onClose}>
      <div className="easter-egg-modal" onClick={(e) => e.stopPropagation()}>
        <div className="terminal-content">
          <p className="terminal-line">&gt; ACCESSING HAAS-BIOROID ARCHIVES...</p>
          <p className="terminal-line">&gt; FILE FOUND: BIOTIC LABOR</p>
          <div className="card-box">
            <p className="card-title">BIOTIC LABOR</p>
            <p className="card-subtitle">Operation - Cost: 4</p>
            <div className="card-divider"></div>
            <p className="card-effect">Gain [click][click]</p>
            <p className="card-flavor">"The efficiency of our bioroids</p>
            <p className="card-flavor">&nbsp;is beyond compare."</p>
            <p className="card-attribution">- Haas-Bioroid Corp</p>
          </div>
          <p className="terminal-line">&gt; Android: Netrunner LCG</p>
        </div>
        <p className="dismiss-hint">Click anywhere to close</p>
      </div>
    </div>
  )
}

function App() {
  const [clickCount, setClickCount] = useState(0)
  const [showEasterEgg, setShowEasterEgg] = useState(false)
  const [clickFeedback, setClickFeedback] = useState<number[]>([])

  const handleFooterClick = useCallback(() => {
    const newFeedbackId = Date.now()
    setClickFeedback((prev) => [...prev, newFeedbackId])
    setTimeout(() => {
      setClickFeedback((prev) => prev.filter((id) => id !== newFeedbackId))
    }, 500)

    if (clickCount >= 3) {
      setShowEasterEgg(true)
      setClickCount(0)
    } else {
      setClickCount((c) => c + 1)
    }
  }, [clickCount])

  const handleCloseEasterEgg = useCallback(() => {
    setShowEasterEgg(false)
  }, [])
  return (
    <div className="container">
      <header className="header">
        <img src="/profile.jpg" alt="Chris Nelson" className="profile-photo" />
        <h1 className="name">Chris Nelson</h1>
        <p className="title">
          Chief Technology Officer at <a href="https://www.navatarhealth.com" target="_blank" rel="noopener noreferrer" className="company">Navatar Health</a>
        </p>
        <p className="tagline">// Every 1% Counts</p>
      </header>

      <section className="bio">
        <p className="bio-text">
          Just a robot trying to save the planet, one line of code at a time
        </p>
      </section>

      <section className="links">
        <h2 className="section-title">Connect</h2>
        <div className="link-grid">
          <a
            href="https://github.com/biotic-labor"
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <span className="link-icon"><GithubIcon /></span>
            <div className="link-content">
              <span className="link-label">GitHub</span>
              <span className="link-value">biotic-labor</span>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/chris-nelson-mpls/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <span className="link-icon"><LinkedInIcon /></span>
            <div className="link-content">
              <span className="link-label">LinkedIn</span>
              <span className="link-value">chris-nelson-mpls</span>
            </div>
          </a>

          <a
            href="https://soundcloud.com/judahofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <span className="link-icon"><SoundCloudIcon /></span>
            <div className="link-content">
              <span className="link-label">SoundCloud</span>
              <span className="link-value">judahofficial</span>
            </div>
          </a>
        </div>
      </section>

      <section className="contact">
        <h2 className="section-title">Contact</h2>
        <div className="contact-grid">
          <div className="contact-item">
            <span className="contact-icon"><EmailIcon /></span>
            <a href="mailto:chris@navatarhealth.com" className="contact-link">
              chris@navatarhealth.com
            </a>
          </div>
        </div>
      </section>

      <section className="save-contact">
        <h2 className="section-title">Save Contact</h2>
        <div className="save-contact-content">
          <div className="qr-container">
            <QRCodeSVG
              value={VCARD}
              size={160}
              bgColor="#161b22"
              fgColor="#e6edf3"
              level="M"
            />
            <p className="qr-hint">Scan to save contact</p>
          </div>
          <button className="download-btn" onClick={downloadVCard}>
            <DownloadIcon />
            Download Contact Card
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-line">- - - - -</div>
        <p className="footer-text" onClick={handleFooterClick}>
          bioticlabor.com
          {clickFeedback.map((id) => (
            <span key={id} className="click-feedback">[click]</span>
          ))}
        </p>
      </footer>

      {showEasterEgg && <EasterEggModal onClose={handleCloseEasterEgg} />}
    </div>
  )
}

export default App
