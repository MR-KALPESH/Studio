import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { faqs, services } from '../data/siteData'

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services | THE PHOTOCLICK STUDIO"
        description="Explore wedding, portrait, fashion, baby shoot, and event photography services from THE PHOTOCLICK STUDIO."
      />

      <section className="page-shell">
        <div className="page-hero">
          <p className="page-eyebrow">Services</p>
          <h1 className="page-title">Photography and films built around emotion, polish, and delivery.</h1>
          <p className="page-copy">
            Every package is designed to feel premium from planning through final handoff, with room for custom coverage.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 80} className="glass-panel p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-3xl text-white">{service.title}</h2>
                    <p className="mt-4 max-w-xl text-neutral-300">{service.summary}</p>
                  </div>
                  <span className="rounded-full border border-brand-400/40 bg-brand-400/10 px-4 py-2 text-sm text-brand-300">
                    {service.price}
                  </span>
                </div>
                <div className="mt-6 grid gap-3 text-sm text-neutral-300">
                  {service.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3">
                      <span className="h-2 w-2 rounded-full bg-brand-400" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-24">
            <SectionHeading
              eyebrow="Process"
              title="A production flow that keeps the experience calm and beautifully organized."
              description="We align on visual references, map the day, guide posing without stiffness, and deliver a curated final gallery with optional albums and films."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {['Discovery and moodboards', 'Shoot-day direction and coverage', 'Curated edits and delivery'].map((step, index) => (
                <div key={step} className="glass-panel p-6">
                  <p className="text-sm uppercase tracking-[0.32em] text-brand-300">0{index + 1}</p>
                  <h3 className="mt-4 font-display text-2xl text-white">{step}</h3>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-24">
            <SectionHeading
              eyebrow="FAQ"
              title="A few practical details before you book."
              align="center"
            />
            <div className="mx-auto mt-10 max-w-4xl space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="glass-panel p-6">
                  <summary className="cursor-pointer list-none font-medium text-white">{faq.question}</summary>
                  <p className="mt-4 text-sm leading-7 text-neutral-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-24 pb-20">
            <div className="rounded-[2rem] border border-brand-400/20 bg-gradient-to-r from-brand-500/10 to-white/5 px-8 py-10 text-center">
              <h2 className="font-display text-3xl text-white">Ready for a proposal tailored to your shoot?</h2>
              <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
                We can shape coverage around timelines, multiple locations, custom albums, and content deliverables.
              </p>
              <Link to="/booking" className="btn-primary mt-8 inline-flex">
                Start Booking
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
