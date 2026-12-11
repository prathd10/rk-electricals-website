import SEOHead from '../components/common/SEOHead'
import { resetConsent } from '../lib/consent'

const LAST_UPDATED = 'December 11, 2026'
const EMAIL = 'support.rkelectricals@gmail.com'

const SECTIONS = [
  {
    heading: '1. Who We Are',
    body: [
      'This website, rkelectricals.online, is run by R K Electricals, Shop No. 3, Surya Kiran Society, Jairaj Nagar, Baburao Paranjape Marg, Vazira, Borivali West, Mumbai 400091, India ("we", "us"). We are responsible for the personal data described in this policy.',
      `For any question or request about your personal data, email us at ${EMAIL} or call +91 87799 79519.`,
    ],
  },
  {
    heading: '2. What We Collect and Why',
    list: [
      'Enquiry forms: your name, phone number, the service you need, your message and, if you give it, your email address. We use these only to reply to your enquiry, arrange a visit and provide the work you ask for.',
      'Calls, WhatsApp and email: when you contact us directly, we receive your phone number or email address and what you tell us, and use it for the same purpose.',
      'Analytics, only if you click "Accept": a random visitor ID stored in your browser, the pages you visit on this site, and whether you click our call or WhatsApp buttons or submit an enquiry form. We use this to see which pages help customers reach us. It does not include your name or phone number, and we do not use it to identify you.',
      'Spam prevention: when you submit a form, your browser stores the time of submission so the same form cannot be sent repeatedly within a minute.',
    ],
  },
  {
    heading: '3. Your Consent',
    body: [
      'We collect the details in an enquiry form because you give them to us to receive a reply. We only run analytics after you accept them in the banner shown on your first visit. If you decline, no analytics are recorded.',
      'You can change your choice at any time using "Cookie Settings" at the bottom of every page, or the button below. Withdrawing consent does not affect anything recorded before you withdrew it.',
    ],
    consentButton: true,
  },
  {
    heading: '4. Cookies and Browser Storage',
    body: [
      'This site does not use advertising cookies or third-party tracking cookies. It stores a few small items in your browser\'s local storage:',
    ],
    list: [
      'rk_consent: remembers whether you accepted or declined analytics. Needed for the site to respect your choice.',
      'rk_visitor_id: the random analytics ID. Created only if you accept analytics, and deleted if you decline.',
      'rk_last_lead: the time of your last form submission, used to prevent spam.',
    ],
    after: [
      'Our Contact page shows an embedded Google Map, and the site loads its fonts from Google Fonts. When these load, Google receives your IP address and may set its own cookies under the Google Privacy Policy (policies.google.com/privacy).',
    ],
  },
  {
    heading: '5. Who We Share It With',
    body: [
      'We do not sell your personal data or share it for marketing. We use these service providers to run the website, and they process data only on our behalf:',
    ],
    list: [
      'Vercel: hosts the website.',
      'Supabase: stores enquiries and analytics in a secure database.',
      'Resend: delivers enquiry notifications to our email inbox.',
      'Google: our email inbox, the map on our Contact page and website fonts.',
    ],
    after: [
      'Some of these providers may store data on servers outside India. We may also disclose information when the law requires it.',
    ],
  },
  {
    heading: '6. How Long We Keep It',
    list: [
      'Enquiries: up to 3 years after our last contact with you, so we can follow up on work, warranties and service history. After that, we delete them.',
      'Analytics: up to 24 months, after which they are deleted.',
      'If you ask us to delete your data, we will do so unless we need to keep it to meet a legal obligation.',
    ],
  },
  {
    heading: '7. Your Rights',
    body: [
      'Under the Digital Personal Data Protection Act, 2023, you can ask us to:',
    ],
    list: [
      'tell you what personal data we hold about you and how we use it;',
      'correct, complete or update it;',
      'delete it;',
      'withdraw your consent;',
      'nominate another person to exercise these rights if you die or become unable to;',
      'address a grievance about how we handle your data.',
    ],
    after: [
      `Email ${EMAIL} with your request. We will reply as soon as possible and in any case within the time the law requires. If you are not satisfied with our response, you can complain to the Data Protection Board of India.`,
    ],
  },
  {
    heading: '8. Security',
    body: [
      'We use secure connections (HTTPS) and access-controlled databases, and only authorised staff can see enquiries. No method of transmission or storage is completely secure, but we take reasonable steps to protect your data and will act promptly if a breach occurs.',
    ],
  },
  {
    heading: '9. Children',
    body: [
      'Our services are meant for adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us their details, contact us and we will delete them.',
    ],
  },
  {
    heading: '10. Changes to This Policy',
    body: [
      'We may update this policy when our website or the law changes. The date at the top shows when it was last updated.',
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <div className="pt-28 bg-tan-50 min-h-screen">
      <SEOHead
        title="Privacy Policy | R K Electricals"
        description="How R K Electricals collects, uses and protects personal data from enquiries and website analytics, and how to exercise your rights."
        keywords="R K Electricals privacy policy, cookie policy"
        canonicalUrl="https://rkelectricals.online/privacy-policy"
      />

      <article className="max-w-3xl mx-auto px-6 py-12 pb-24">
        <h1 className="font-serif text-4xl md:text-5xl text-forest-800 mb-4">Privacy Policy</h1>
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-forest-800/50 mb-12">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="space-y-10 text-forest-800/80 leading-relaxed">
          {SECTIONS.map(s => (
            <section key={s.heading} className="space-y-4">
              <h2 className="font-serif text-2xl text-forest-800">{s.heading}</h2>
              {s.body?.map((p, i) => <p key={i}>{p}</p>)}
              {s.list && (
                <ul className="list-disc pl-6 space-y-2">
                  {s.list.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}
              {s.after?.map((p, i) => <p key={i}>{p}</p>)}
              {s.consentButton && (
                <button
                  type="button"
                  onClick={resetConsent}
                  className="inline-flex items-center bg-forest-800 text-white font-bold uppercase tracking-[0.15em] text-[11px] px-6 py-3 rounded-xl hover:bg-pastelBrown-500 transition-colors"
                >
                  Change Analytics Choice
                </button>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  )
}
