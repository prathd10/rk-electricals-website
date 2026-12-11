import { Link } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'

const LAST_UPDATED = 'December 11, 2026'

const SECTIONS = [
  {
    heading: '1. About These Terms',
    body: [
      'This website, rkelectricals.online, is run by R K Electricals, Shop No. 3, Surya Kiran Society, Jairaj Nagar, Baburao Paranjape Marg, Vazira, Borivali West, Mumbai 400091. By using this website, you agree to these terms. If you do not agree, please do not use the site.',
    ],
  },
  {
    heading: '2. Guides and Information on This Site',
    body: [
      'Our articles and guides give general information about electrical safety, wiring and maintenance. They are not a substitute for an inspection by a licensed electrician, because every installation is different.',
      'Electrical work can cause serious injury, fire or death if it is done incorrectly. Do not attempt electrical work yourself based on this website. Always switch off the supply and use a qualified, licensed electrician. Figures such as wire sizes, loads and ratings are typical examples only. Always follow the manufacturer\'s instructions and the advice of the electrician who inspects your installation.',
      'We try to keep the information accurate and up to date, but we do not guarantee that it is complete, current or suitable for your situation. Rules, standards and utility procedures can change.',
    ],
  },
  {
    heading: '3. Enquiries, Quotes and Services',
    body: [
      'Submitting an enquiry, calling us or messaging us on WhatsApp does not create a contract. Any estimate or price we give is based on the information available at the time and may change after a site visit. The scope, price, timeline and warranty for any work are agreed separately before the work starts.',
      'Product availability and prices at our shop may change without notice.',
    ],
  },
  {
    heading: '4. Acceptable Use',
    body: [
      'Please do not misuse this website. This includes submitting false or spam enquiries, trying to gain unauthorised access to the site or its admin area, or interfering with how it works.',
    ],
  },
  {
    heading: '5. Content and Trademarks',
    body: [
      'The text, photographs, logo and design of this website belong to R K Electricals unless stated otherwise. You may share links to our pages, but you may not copy or republish our content without written permission. Brand names of the products we stock belong to their respective owners.',
    ],
  },
  {
    heading: '6. Links to Other Websites',
    body: [
      'This site links to other services such as Google Maps and WhatsApp. We are not responsible for the content or privacy practices of those services.',
    ],
  },
  {
    heading: '7. Limitation of Liability',
    body: [
      'To the extent permitted by law, R K Electricals is not liable for any loss or damage arising from the use of this website or from relying on the information in it. This does not limit any liability that cannot be excluded by law, or our responsibilities for work we carry out under a separate agreement with you.',
    ],
  },
  {
    heading: '8. Privacy',
    body: [
      'How we handle personal data is explained in our Privacy Policy.',
    ],
    privacyLink: true,
  },
  {
    heading: '9. Governing Law',
    body: [
      'These terms are governed by the laws of India. Any dispute relating to this website is subject to the jurisdiction of the courts in Mumbai.',
    ],
  },
  {
    heading: '10. Changes and Contact',
    body: [
      'We may update these terms from time to time. The date at the top shows when they were last updated. For any question, email support.rkelectricals@gmail.com or call +91 87799 79519.',
    ],
  },
]

export default function TermsOfUse() {
  return (
    <div className="pt-28 bg-tan-50 min-h-screen">
      <SEOHead
        title="Terms of Use | R K Electricals"
        description="Terms for using the R K Electricals website, including the disclaimer for our electrical guides and how enquiries and quotes work."
        keywords="R K Electricals terms of use, disclaimer"
        canonicalUrl="https://rkelectricals.online/terms"
      />

      <article className="max-w-3xl mx-auto px-6 py-12 pb-24">
        <h1 className="font-serif text-4xl md:text-5xl text-forest-800 mb-4">Terms of Use</h1>
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-forest-800/50 mb-12">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="space-y-10 text-forest-800/80 leading-relaxed">
          {SECTIONS.map(s => (
            <section key={s.heading} className="space-y-4">
              <h2 className="font-serif text-2xl text-forest-800">{s.heading}</h2>
              {s.body.map((p, i) => <p key={i}>{p}</p>)}
              {s.privacyLink && (
                <Link to="/privacy-policy" className="inline-block underline underline-offset-2 text-forest-800 hover:text-pastelBrown-600">
                  Read the Privacy Policy
                </Link>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  )
}
