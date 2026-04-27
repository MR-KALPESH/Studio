import { useState } from 'react'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useSiteContent } from '../context/SiteContentContext'

const initialForm = { name: '', email: '', phone: '', message: '' }

export default function ContactPage() {
  const { content } = useSiteContent()
  const { siteMeta } = content
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <>
      <SEO
        title="Contact | THE PHOTOCLICK STUDIO"
        description="Contact THE PHOTOCLICK STUDIO for photography bookings, WhatsApp support, and studio appointments."
      />

      <section className="page-shell">
        <div className="page-hero">
          <p className="page-eyebrow">Contact</p>
          <h1 className="page-title">Get in touch, check availability, or walk into the studio with a clear plan.</h1>
          <p className="page-copy">
            This page includes contact form structure, WhatsApp action, social links, and a live map embed for easy discovery.
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <Reveal className="space-y-6">
            <div className="glass-panel p-8">
              <SectionHeading eyebrow="Studio details" title="Reach us directly." />
              <div className="mt-6 space-y-4 text-neutral-300">
                <p>{siteMeta.address}</p>
                <a className="block" href={`tel:${siteMeta.phone}`}>
                  {siteMeta.phone}
                </a>
                <a className="block" href={`mailto:${siteMeta.email}`}>
                  {siteMeta.email}
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={`https://wa.me/${siteMeta.whatsapp}`} target="_blank" rel="noreferrer" className="btn-primary">
                  WhatsApp
                </a>
                <a href={siteMeta.instagram} target="_blank" rel="noreferrer" className="btn-secondary">
                  Instagram
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <iframe
                title="Studio location map"
                src={siteMeta.mapsEmbed}
                className="h-[340px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <form onSubmit={handleSubmit} className="glass-panel space-y-5 p-8">
              <SectionHeading eyebrow="Contact Form" title="Tell us what you are planning." />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">
                  <span>Name</span>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email address" />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" />
                </label>
                <label className="field">
                  <span>Preferred response</span>
                  <input value="Email or WhatsApp" readOnly />
                </label>
              </div>
              <label className="field">
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Share your event type, date, location, or anything else that helps us prepare."
                />
              </label>
              <button type="submit" className="btn-primary w-full justify-center">
                Send Message
              </button>
              {submitted ? (
                <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                  Message captured. This frontend flow is ready to be connected to your preferred form backend.
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
