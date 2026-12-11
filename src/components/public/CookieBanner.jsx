import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, setConsent, onConsentChange } from '../../lib/consent'

// Asks before any analytics run. Shown until the visitor chooses;
// "Cookie settings" in the footer brings it back.
export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const update = () => setShow(getConsent() === null)
    update()
    return onConsentChange(update)
  }, [])

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-[70] bg-forest-900 text-white rounded-2xl shadow-2xl border border-white/10 p-4"
    >
      <p className="text-xs leading-relaxed text-white/85">
        This website uses cookies and similar technologies to enhance your browsing experience. You can accept or decline their use.{' '}
        <Link to="/privacy-policy" className="underline underline-offset-2 text-white hover:text-pastelBrown-300">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setConsent('granted')}
          className="flex-1 bg-white text-forest-900 font-bold uppercase tracking-[0.15em] text-[10px] py-2.5 rounded-xl hover:bg-white/90 transition-colors"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => setConsent('denied')}
          className="flex-1 bg-white/10 border border-white/20 text-white font-bold uppercase tracking-[0.15em] text-[10px] py-2.5 rounded-xl hover:bg-white/20 transition-colors"
        >
          Decline
        </button>
      </div>
    </div>
  )
}
