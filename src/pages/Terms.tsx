import { usePageMeta } from '../hooks/usePageMeta'
import LegalPage, { type LegalSection } from '../components/ui/LegalPage'

const sections: LegalSection[] = [
  {
    title: 'A fictional resort concept',
    body: [
      'SOLÉRA is a fictional private island resort created as a design and engineering demonstration. It is not a real resort, and nothing on this website constitutes a real offer, booking, quotation, reservation, endorsement or statement of availability. All names, villas, restaurants, menus, hours, rates, treatments, programmes, experiences, transfer times, maps, awards-free descriptions and team references are illustrative inventions.',
      'References to the Maldives, its atolls, Velana International Airport and general travel practices are provided for context and inspiration only. They are simplified, may change, and are not travel, visa, health or safety advice.',
    ],
  },
  {
    title: 'No real bookings or payments',
    body: [
      'Reservation and enquiry forms on this site are demonstrations. They check your entries in the browser and display a local summary, but they do not transmit or store data and do not create a reservation, hold a villa, reserve a table or book an experience. Sample estimates are arithmetic illustrations only — not quotations — and exclude taxes, service charges, transfers and extras unless stated otherwise.',
      'SOLÉRA does not accept payments through this website. Never send payment details, card numbers or sensitive personal information through any form on this site.',
    ],
  },
  {
    title: 'Rates & information',
    body: [
      'Nightly rates, treatment prices and experience prices are shown in US dollars for illustration. They are starting prices for the fictional concept, are not guaranteed, and would depend on season, availability, villa category, party size and inclusions at a real property. Opening hours, menus, dress codes, duration, group sizes, transfer times and seasonal notes are equally illustrative and may be changed without notice.',
    ],
  },
  {
    title: 'Imagery & intellectual property',
    body: [
      'Photographs on this site are licensed stock images sourced from Pexels and stored locally for the demonstration, used under the Pexels License (pexels.com/license). They are illustrative of tropical settings and do not show an actual SOLÉRA property; Pexels and the photographers do not endorse or sponsor this concept. Many images depict real locations and people that are unrelated to the fictional resort.',
      'The SOLÉRA name, wordmark, written copy, layout and code in this concept are provided for demonstration and portfolio purposes. You may not present this concept as a real resort or misrepresent its forms as live booking channels.',
    ],
  },
  {
    title: 'External links',
    body: [
      'Links to WhatsApp, social platforms and Pexels open third-party websites. They are included for convenience and demonstration; we do not control those services and their own terms and privacy policies apply. Any placeholder phone number or WhatsApp destination shown is a demonstration number and is not monitored.',
    ],
  },
  {
    title: 'Accessibility & motion',
    body: [
      'This concept aims to meet WCAG 2.2 AA where practical, with semantic headings, keyboard-operable controls, visible focus styles and reduced-motion support. If you enable “reduce motion” in your operating system, the preloader, background drift, scroll reveals and 2.5D tilt are disabled or minimised while all content and interactions remain available.',
    ],
  },
  {
    title: 'Limitation & changes',
    body: [
      'This website is provided “as is” for demonstration purposes. To the fullest extent permitted by law, no warranty is given and no liability is accepted for any loss or reliance arising from use of this fictional concept. These terms may be updated on this page with a revised “last updated” date.',
    ],
  },
]

export default function Terms() {
  usePageMeta({
    title: 'Terms of Use',
    description:
      'Terms of use for SOLÉRA, a fictional private island resort concept. No real bookings or payments, illustrative pricing, Pexels-licensed imagery and demonstration-only forms.',
    image: '/images/hero-destination.jpg',
    path: '/terms',
  })

  return (
    <LegalPage
      kicker="Terms"
      title="Terms of Use"
      subtitle="The ground rules for a fictional island: what is imagined, what is illustrative and what never happens with your data."
      updated="16 December 2026"
      image="hero-destination"
      sections={sections}
    />
  )
}
