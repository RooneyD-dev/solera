import { usePageMeta } from '../hooks/usePageMeta'
import LegalPage, { type LegalSection } from '../components/ui/LegalPage'

const sections: LegalSection[] = [
  {
    title: 'A fictional concept',
    body: [
      'SOLÉRA is a fictional private island resort created as a design and engineering demonstration. It is not a real resort, does not accept bookings and has no connection to any real property, company or operator in the Maldives or elsewhere. All villas, restaurants, experiences, team members, locations and contact details described on this site are imagined.',
      'Any resemblance to an actual resort is coincidental. Nothing on this site should be relied upon as a real offer, quotation, travel advice or statement of availability.',
    ],
  },
  {
    title: 'Information we do not collect',
    body: [
      'All forms on this site — the reservation enquiry, quick enquiry forms, contact form and newsletter sign-up — are demonstrations. They validate entries in your browser only. When you submit a form, no network request is made, no data is transmitted or stored, and no message, booking or subscription is created.',
      'We do not ask for payment details, and you should not enter sensitive personal, financial or health information into any form on this concept site. If you choose to share information from this site with someone else, that is outside our control.',
    ],
  },
  {
    title: 'Local browser storage',
    body: [
      'This site does not use analytics, advertising pixels, tracking cookies or third-party session recording. The only browser storage used is a single sessionStorage entry (solera-preloader-seen) that remembers, for the current browser tab session, that the opening animation has already played. It contains no personal information and is cleared when you close the tab.',
      'Fonts and photographs are served from this website itself rather than from third-party servers, so simply browsing the site does not send your IP address or device details to font or image providers.',
    ],
  },
  {
    title: 'Photography & external links',
    body: [
      'All photographs are licensed stock images sourced from Pexels and stored locally for this demonstration. They are illustrative of tropical island settings and do not depict an actual SOLÉRA property. Images are used under the Pexels License; Pexels and the photographers do not endorse this concept.',
      'The WhatsApp button and social media links open external platforms (such as WhatsApp, Instagram, Pinterest and LinkedIn) and are provided for demonstration. Once you follow an external link, the privacy policy and terms of that platform apply. The WhatsApp number shown is a placeholder and is not monitored by a SOLÉRA team.',
    ],
  },
  {
    title: 'Demonstration contact details',
    body: [
      'Email addresses shown on this site use the reserved .example domain, and the phone and WhatsApp details are placeholders. They are not monitored and should not be used to send personal information or expect a response. A live resort would publish genuine, monitored contact channels and a formal privacy notice here.',
    ],
  },
  {
    title: 'Changes to this notice',
    body: [
      'Because this is a demonstration project, this notice may be updated as the concept evolves. Any changes will be posted on this page with a revised “last updated” date. If this concept were ever developed into a real service, this notice would be replaced by a full privacy policy before any personal data was collected.',
    ],
  },
]

export default function Privacy() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Privacy notice for SOLÉRA, a fictional private island resort concept: no accounts, no analytics, no transmitted form data and only a single sessionStorage flag for the opening animation.',
    image: '/images/hero-wellness.jpg',
    path: '/privacy',
  })

  return (
    <LegalPage
      kicker="Privacy"
      title="Privacy Policy"
      subtitle="SOLÉRA is a fictional concept that collects nothing about you. This notice explains exactly what that means in practice."
      updated="16 December 2026"
      image="hero-wellness"
      sections={sections}
    />
  )
}
