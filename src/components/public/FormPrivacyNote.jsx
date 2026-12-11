import { Link } from 'react-router-dom'

// Notice shown at the point where a visitor gives us their details
export default function FormPrivacyNote({ className = '' }) {
  return (
    <p className={`text-[11px] leading-relaxed text-forest-800/55 mt-3 ${className}`}>
      We use your name, phone number and any other details you enter only to respond to this enquiry and provide our services. We do not sell or share them for marketing. See our{' '}
      <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-forest-800">Privacy Policy</Link>.
    </p>
  )
}
