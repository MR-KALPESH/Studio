import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="page-shell flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-brand-300">404</p>
        <h1 className="mt-4 font-display text-5xl text-white">This page stepped out of frame.</h1>
        <p className="mt-4 text-neutral-400">Let’s get you back to the studio experience.</p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Return Home
        </Link>
      </div>
    </section>
  )
}
