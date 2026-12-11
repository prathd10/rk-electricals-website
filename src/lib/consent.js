// Visitor consent for analytics. Stored in the visitor's own browser only.
// 'granted' | 'denied' | null (not chosen yet). Nothing is tracked until 'granted'.

const KEY = 'rk_consent'
const EVENT = 'rk-consent-change'

const hasWindow = () => typeof window !== 'undefined'

export function getConsent() {
  if (!hasWindow()) return null
  try {
    const v = localStorage.getItem(KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function setConsent(value) {
  if (!hasWindow()) return
  try {
    if (value) localStorage.setItem(KEY, value)
    else localStorage.removeItem(KEY)
    // Declining also removes the analytics visitor ID
    if (value !== 'granted') localStorage.removeItem('rk_visitor_id')
  } catch {
    // Storage blocked: the banner shows again next visit, nothing is tracked
  }
  window.dispatchEvent(new Event(EVENT))
}

// Re-open the banner so the visitor can change their choice
export function resetConsent() {
  setConsent(null)
}

export function onConsentChange(fn) {
  if (!hasWindow()) return () => {}
  window.addEventListener(EVENT, fn)
  return () => window.removeEventListener(EVENT, fn)
}
