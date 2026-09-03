import { SOCIAL_LINKS } from '../data.js'

export default function Footer() {
  const handleOpenCookies = () => {
    window.dispatchEvent(new CustomEvent('open-cookie-banner'))
  }

  return (
    <footer className="footer">
      {SOCIAL_LINKS.map((link) => (
        <span key={link.label}>
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
          <span className="dot"> · </span>
        </span>
      ))}
      <button
        type="button"
        className="footer-cookie-btn"
        onClick={handleOpenCookies}
      >
        Cookies
      </button>
    </footer>
  )
}
