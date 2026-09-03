import { useState, useEffect } from 'react'
import { initClarity, denyClarityConsent } from '../lib/clarity.js'

const STORAGE_KEY = 'cookie_consent'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    try {
      const consent = localStorage.getItem(STORAGE_KEY)
      if (consent === 'granted') {
        initClarity()
      } else if (consent === null) {
        setIsVisible(true)
      }
    } catch {
      // In case localStorage is blocked or disabled
    }

    // Allow opening cookie preferences from anywhere (e.g. footer link)
    const handleOpen = () => setIsVisible(true)
    window.addEventListener('open-cookie-banner', handleOpen)
    return () => window.removeEventListener('open-cookie-banner', handleOpen)
  }, [])

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'granted')
    } catch {}
    initClarity()
    setIsVisible(false)
  }

  const handleDecline = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'denied')
    } catch {}
    denyClarityConsent()
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <aside className="cookie-banner" role="region" aria-label="Cookie consent">
      <p className="cookie-banner-text">
        This site uses cookies to analyze basic visitor traffic via Microsoft Clarity.
      </p>
      <div className="cookie-banner-actions">
        <button
          type="button"
          className="cookie-banner-btn-decline"
          onClick={handleDecline}
        >
          Decline
        </button>
        <button
          type="button"
          className="cookie-banner-btn-accept"
          onClick={handleAccept}
        >
          Accept
        </button>
      </div>
    </aside>
  )
}
