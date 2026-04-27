import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUpIcon } from '@heroicons/react/24/outline'

export function RouteScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 right-5 z-40 rounded-full border border-white/20 bg-neutral-950 p-3 text-white shadow-soft transition hover:-translate-y-1 hover:bg-brand-500 sm:right-8"
      aria-label="Scroll to top"
    >
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  )
}
