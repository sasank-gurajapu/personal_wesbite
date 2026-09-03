import Clarity from '@microsoft/clarity'

const CLARITY_PROJECT_ID = import.meta.env.VITE_CLARITY_PROJECT_ID || 'ycm4egj78k'

let isInitialized = false

/**
 * Initialize Microsoft Clarity with consent configuration.
 * Safe to invoke multiple times (no-op if already initialized).
 *
 * @param {string} [projectId] - Optional override for the project ID.
 */
export function initClarity(projectId = CLARITY_PROJECT_ID) {
  if (isInitialized) return

  if (!projectId) {
    if (import.meta.env.DEV) {
      console.info(
        '[Microsoft Clarity] Project ID not configured. Set VITE_CLARITY_PROJECT_ID in your .env file or pass a project ID to initClarity().',
      )
    }
    return
  }

  try {
    Clarity.init(projectId)
    // Basic tracking consent: analytics granted, ad storage denied
    Clarity.consentV2({
      ad_Storage: 'denied',
      analytics_Storage: 'granted',
    })
    isInitialized = true
  } catch (error) {
    console.error('[Microsoft Clarity] Initialization failed:', error)
  }
}

/**
 * Signal denial of consent to Clarity.
 */
export function denyClarityConsent() {
  if (typeof window !== 'undefined' && window.clarity) {
    try {
      Clarity.consentV2({
        ad_Storage: 'denied',
        analytics_Storage: 'denied',
      })
    } catch {
      // Ignore if Clarity isn't running
    }
  }
}

export function isClarityInitialized() {
  return isInitialized
}
