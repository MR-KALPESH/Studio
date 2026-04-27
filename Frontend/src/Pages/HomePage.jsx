import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import Reveal from '../components/Reveal'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import TestimonialSlider from '../components/TestimonialSlider'
import {
  blogPosts,
  faqs,
  pricingHighlights,
  testimonials,
} from '../data/siteData'
import { useSiteContent } from '../context/SiteContentContext'

export default function HomePage() {
  const { content } = useSiteContent()
  const { categories, galleryItems, heroSlides, siteMeta } = content
  return (
    <>
      <SEO
        title="THE PHOTOCLICK STUDIO | Premium Photography and Cinematic Films"
        description="Premium photography website for THE PHOTOCLICK STUDIO featuring luxury wedding coverage, portraits, cinematic films, and bookings."
      />

      <HeroSlider slides={heroSlides} />

      <section className="bg-neutral-950 pb-24">
        <div className="mx-auto max-w-7xl px-6 pt-20 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Categories"
              title="A modern studio built for weddings, portraits, and milestone storytelling."
              description="Every category is approached with polished art direction, premium retouching, and a client experience that feels as refined as the final work."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.title} delay={index * 70}>
                <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
                  <div className="overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-white">{category.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-300">{category.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <Reveal className="self-center">
            <SectionHeading
              eyebrow="About the Studio"
              title="We create photographs that feel composed, intimate, and beautifully alive."
              description="THE PHOTOCLICK STUDIO combines luxury event sensibility with a calm, people-first process. That means better energy on set, better images, and a stronger memory of the experience itself."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary">
                Learn About Us
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Studio
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-4 sm:grid-cols-2">
              {pricingHighlights.map((item) => (
                <div key={item.label} className="glass-panel p-6">
                  <p className="font-display text-4xl text-white">{item.value}</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.24em] text-neutral-400">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Gallery"
              title="A curated preview of recent frames across our signature categories."
              description="Tap into the full portfolio to browse category-based filtering, modal viewing, and a backend-ready gallery structure."
              align="center"
            />
          </Reveal>

          <div className="masonry-grid mt-10">
            {galleryItems.slice(0, 8).map((item, index) => (
              <Reveal key={item.id} delay={index * 50} className="masonry-item">
                <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10">
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-brand-300">{item.category}</p>
                    <h3 className="mt-2 text-lg text-white">{item.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/portfolio" className="btn-secondary">
              Explore Full Portfolio
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="Clients return for the work, and for how the process feels."
            />
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
                <p className="text-sm uppercase tracking-[0.32em] text-brand-300">Experience promise</p>
                <h3 className="mt-4 font-display text-3xl text-white">Clear direction, calm energy, premium delivery.</h3>
                <p className="mt-4 leading-8 text-neutral-300">
                  We build each shoot around timing, light, and comfort, so the final gallery feels effortless instead of overworked.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <TestimonialSlider items={testimonials} />
            </Reveal>
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing Highlights"
              title="Packages designed to book well and scale cleanly."
              description="These highlights make the offer clear while leaving plenty of room for custom proposals and backend pricing later."
              align="center"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              ['Essentials', 'Rs. 16,000+', 'Portraits, baby sessions, and intimate milestone shoots with curated edits.'],
              ['Signature', 'Rs. 35,000+', 'Pre-wedding and brand stories with direction, location planning, and reel delivery.'],
              ['Legacy', 'Rs. 85,000+', 'Wedding coverage with albums, films, and full-day storytelling support.'],
            ].map(([title, price, text], index) => (
              <Reveal key={title} delay={index * 70}>
                <div className="glass-panel h-full p-8">
                  <p className="text-sm uppercase tracking-[0.32em] text-brand-300">{title}</p>
                  <h3 className="mt-4 font-display text-4xl text-white">{price}</h3>
                  <p className="mt-4 leading-8 text-neutral-300">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Journal"
              title="Helpful planning notes, styling guidance, and studio thinking."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {blogPosts.slice(0, 3).map((post, index) => (
              <Reveal key={post.slug} delay={index * 70}>
                <article className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
                  <img src={post.image} alt={post.title} loading="lazy" className="h-64 w-full object-cover" />
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.28em] text-brand-300">{post.category}</p>
                    <h3 className="mt-3 font-display text-2xl text-white">{post.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-300">{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="mt-5 inline-flex text-sm uppercase tracking-[0.28em] text-white">
                      Read article
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers for the questions clients usually ask right before they enquire."
              align="center"
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-4xl space-y-4">
            {faqs.map((faq) => (
              <Reveal key={faq.question}>
                <details className="glass-panel p-6">
                  <summary className="cursor-pointer list-none font-medium text-white">{faq.question}</summary>
                  <p className="mt-4 text-sm leading-7 text-neutral-300">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-7xl px-6 pb-8 sm:px-8 lg:px-12">
          <Reveal>
            <div className="rounded-[2rem] border border-brand-400/20 bg-gradient-to-r from-brand-500/10 via-white/5 to-brand-500/10 px-8 py-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-brand-300">Contact + Social</p>
                  <h2 className="mt-4 font-display text-4xl text-white">Let’s build something unforgettable.</h2>
                  <p className="mt-4 max-w-2xl leading-8 text-neutral-300">
                    Reach out for bookings, follow recent work on Instagram, or continue the conversation on WhatsApp for quick planning.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-5 text-sm text-neutral-300">
                    <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
                    <a href={`tel:${siteMeta.phone}`}>{siteMeta.phone}</a>
                    <a href={siteMeta.instagram} target="_blank" rel="noreferrer">
                      Instagram
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-secondary">
                    Visit Contact Page
                  </Link>
                  <a href={`https://wa.me/${siteMeta.whatsapp}`} target="_blank" rel="noreferrer" className="btn-primary">
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
