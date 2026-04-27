import { Link } from 'react-router-dom'
import { navigation } from '../data/siteData'
import { useSiteContent } from '../context/SiteContentContext'

export default function Footer() {
  const { content } = useSiteContent()
  const { siteMeta } = content
  return (
    <footer className="border-t border-white/10 bg-neutral-950">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-12">
        <div>
          <p className="font-display text-2xl tracking-[0.2em] text-brand-300">{siteMeta.shortName}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-neutral-400">
            A premium photography and cinematic film studio for weddings, portraits, brand editorials, and milestone celebrations.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Navigate</p>
          <div className="mt-4 space-y-3">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path} className="block text-sm text-neutral-400 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-neutral-400">
            <p>{siteMeta.address}</p>
            <a className="block transition hover:text-white" href={`tel:${siteMeta.phone}`}>
              {siteMeta.phone}
            </a>
            <a className="block transition hover:text-white" href={`mailto:${siteMeta.email}`}>
              {siteMeta.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs uppercase tracking-[0.28em] text-neutral-500">
        © 2026 THE PHOTOCLICK STUDIO. Crafted for premium storytelling.
      </div>
    </footer>
  )
}
