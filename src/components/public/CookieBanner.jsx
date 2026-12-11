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
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-[70] bg-forest-900 text-white rounded-2xl shadow-2xl border border-white/10 p-5"
    >
      <p className="text-sm leading-relaxed text-white/85">
        We would like to count page visits and clicks on our call and WhatsApp buttons to see which pages help our customers. This uses a random ID stored in your browser. We do not use advertising trackers or sell your data.{' '}
        <Link to="/privacy-policy" className="underline underline-offset-2 text-white hover:text-pastelBrown-300">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setConsent('granted')}
          className="flex-1 bg-white text-forest-900 font-bold uppercase tracking-[0.15em] text-[10px] py-3 rounded-xl hover:bg-white/90 transition-colors"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => setConsent('denied')}
          className="flex-1 bg-white/10 border border-white/20 text-white font-bold uppercase tracking-[0.15em] text-[10px] py-3 rounded-xl hover:bg-white/20 transition-colors"
        >
          Decline
        </button>
      </div>
    </div>
  )
}
