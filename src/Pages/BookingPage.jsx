import { useState } from 'react'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { bookingOccasions, services } from '../data/siteData'
import { useSiteContent } from '../context/SiteContentContext'

const initialState = {
  name: '',
  phone: '',
  email: '',
  occasion: bookingOccasions[0],
  date: '',
  guests: '',
  notes: '',
}

export default function BookingPage() {
  const { content } = useSiteContent()
  const { siteMeta } = content
  const [form, setForm] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(initialState)
  }

  return (
    <>
      <SEO
        title="Book a Session | THE PHOTOCLICK STUDIO"
        description="Reserve your wedding, portrait, fashion, or event session with THE PHOTOCLICK STUDIO."
      />

      <section className="page-shell">
        <div className="page-hero">
          <p className="page-eyebrow">Booking</p>
          <h1 className="page-title">Reserve your date and let us shape the experience around your story.</h1>
          <p className="page-copy">
            Share your occasion, preferred date, and a few details. This structure is ready for backend wiring when you want live booking storage.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-10 px-6 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <Reveal>
            <form onSubmit={handleSubmit} className="glass-panel space-y-6 p-8">
              <SectionHeading
                eyebrow="Appointment Form"
                title="Tell us what you are planning."
                description="We reply with availability, package options, and next steps."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">
                  <span>Name</span>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Mobile number" />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email address" />
                </label>
                <label className="field">
                  <span>Occasion</span>
                  <select name="occasion" value={form.occasion} onChange={handleChange}>
                    {bookingOccasions.map((occasion) => (
                      <option key={occasion}>{occasion}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Preferred date</span>
                  <input name="date" type="date" value={form.date} onChange={handleChange} />
                </label>
                <label className="field">
                  <span>Guest count</span>
                  <input name="guests" value={form.guests} onChange={handleChange} placeholder="Approximate guests" />
                </label>
              </div>

              <label className="field">
                <span>Project notes</span>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Venue, locations, mood, deliverables, or anything else that matters to you."
                />
              </label>

              <button type="submit" className="btn-primary w-full justify-center">
                Request Availability
              </button>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                  Thanks. Your request has been captured in the frontend flow and is ready to be connected to a live backend.
                </div>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={80} className="space-y-6">
            <div className="glass-panel p-8">
              <p className="text-sm uppercase tracking-[0.32em] text-brand-300">Direct line</p>
              <a href={`tel:${siteMeta.phone}`} className="mt-4 block font-display text-3xl text-white">
                {siteMeta.phone}
              </a>
              <a href={`https://wa.me/${siteMeta.whatsapp}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex text-sm text-brand-300">
                Continue on WhatsApp
              </a>
            </div>

            {services.map((service) => (
              <div key={service.title} className="glass-panel p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl text-white">{service.title}</h3>
                  <span className="text-sm text-brand-300">{service.price}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-neutral-300">{service.summary}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
