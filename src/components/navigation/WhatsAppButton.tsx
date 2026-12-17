import { MessageCircle } from 'lucide-react'
import { CONTACT } from '../../data/site'

/** Floating WhatsApp link. Opens the public wa.me demo number in a new tab. */
export default function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SOLÉRA on WhatsApp (demonstration number)"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 items-center justify-center gap-2 border border-ivory/20 bg-forest px-3.5 text-ivory shadow-[0_16px_40px_-16px_rgba(18,21,19,0.7)] transition-colors duration-300 hover:bg-charcoal md:right-8 md:px-4"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span className="hidden text-[0.64rem] font-medium uppercase tracking-[0.2em] sm:inline">
        WhatsApp <span className="text-ivory/55">· demo</span>
      </span>
    </a>
  )
}
