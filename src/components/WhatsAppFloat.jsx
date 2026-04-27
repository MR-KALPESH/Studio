import { useSiteContent } from '../context/SiteContentContext'

export default function WhatsAppFloat() {
  const { content } = useSiteContent()
  const { siteMeta } = content
  return (
    <a
      href={`https://wa.me/${siteMeta.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-5 z-40 inline-flex items-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-medium text-white shadow-soft transition hover:-translate-y-1 sm:right-8"
    >
      WhatsApp
    </a>
  )
}
