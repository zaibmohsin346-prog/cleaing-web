import { whatsappLink } from '../lib/whatsapp'

export default function WhatsAppButton({ message, label = 'Chat on WhatsApp', className = '' }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`glow-frame inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-[#0f7a40] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${className}`}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" /></svg>
      {label}
    </a>
  )
}
