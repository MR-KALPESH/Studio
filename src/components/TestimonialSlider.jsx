import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

export default function TestimonialSlider({ items }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % items.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [items.length])

  return (
    <div className="glass-panel overflow-hidden p-8 sm:p-10">
      <div className="min-h-[220px]">
        <p className="font-display text-3xl text-white">“</p>
        <p className="mt-4 text-lg leading-8 text-neutral-100">{items[active].quote}</p>
        <div className="mt-8">
          <p className="font-semibold text-white">{items[active].name}</p>
          <p className="text-sm text-neutral-400">{items[active].role}</p>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2 rounded-full transition-all ${index === active ? 'w-10 bg-brand-400' : 'w-4 bg-white/20'}`}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

TestimonialSlider.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      role: PropTypes.string.isRequired,
      quote: PropTypes.string.isRequired,
    })
  ).isRequired,
}
