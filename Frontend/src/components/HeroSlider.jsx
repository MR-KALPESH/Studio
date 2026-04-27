import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

export default function HeroSlider({ slides }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 5500)

    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative min-h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <article
          key={slide.title}
          className={`absolute inset-0 transition-all duration-[1400ms] ${index === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,6,9,0.85),rgba(6,6,9,0.48),rgba(6,6,9,0.75))]" />
        </article>
      ))}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-6 pb-20 pt-32 sm:px-8 lg:items-center lg:px-12">
        <div className="grid w-full gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-brand-300">
              {slides[active].eyebrow}
            </p>
            <h1 className="font-display text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              {slides[active].title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-200 sm:text-lg">
              {slides[active].text}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/booking" className="btn-primary">
                Reserve Your Date
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                View Portfolio
              </Link>
            </div>
          </div>

          <div className="glass-panel max-w-md justify-self-end p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-300">Why clients book us</p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-white">
              <div>
                <p className="font-display text-3xl">500+</p>
                <p className="mt-2 text-sm text-neutral-300">Luxury sessions delivered</p>
              </div>
              <div>
                <p className="font-display text-3xl">14 Days</p>
                <p className="mt-2 text-sm text-neutral-300">Average final gallery turnaround</p>
              </div>
              <div>
                <p className="font-display text-3xl">4K</p>
                <p className="mt-2 text-sm text-neutral-300">Cinematic teaser and reel options</p>
              </div>
              <div>
                <p className="font-display text-3xl">4.9/5</p>
                <p className="mt-2 text-sm text-neutral-300">Client satisfaction across services</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActive(index)}
            className={`h-1.5 rounded-full transition-all ${index === active ? 'w-12 bg-brand-400' : 'w-6 bg-white/35'}`}
            aria-label={`Show slide ${index + 1}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setActive((active - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/20 bg-black/20 p-3 text-white backdrop-blur md:block"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => setActive((active + 1) % slides.length)}
        className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/20 bg-black/20 p-3 text-white backdrop-blur md:block"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>
    </section>
  )
}

HeroSlider.propTypes = {
  slides: PropTypes.arrayOf(
    PropTypes.shape({
      eyebrow: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
    })
  ).isRequired,
}
