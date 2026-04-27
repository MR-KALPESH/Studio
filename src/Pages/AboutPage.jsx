import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Studio | THE PHOTOCLICK STUDIO"
        description="Learn about THE PHOTOCLICK STUDIO, a premium photography and cinematic storytelling team."
      />

      <section className="page-shell">
        <div className="page-hero">
          <p className="page-eyebrow">About the Studio</p>
          <h1 className="page-title">A premium studio built around story, light, and calm direction.</h1>
          <p className="page-copy">
            We believe polished imagery should still feel human. That balance is what makes our work elegant without becoming distant.
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1300&q=80"
              alt="THE PHOTOCLICK STUDIO team at work"
              className="h-full min-h-[460px] w-full rounded-[2rem] object-cover"
            />
          </Reveal>

          <Reveal delay={90}>
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Luxury does not have to feel cold."
              description="We bring structure, tasteful direction, and post-production polish while protecting the warmth that makes a memory worth keeping."
            />
            <div className="mt-8 grid gap-4">
              {[
                ['Precision', 'From call sheets to retouching, every detail is designed to feel thoughtful and organized.'],
                ['Empathy', 'We guide people in front of the camera without draining the moment out of it.'],
                ['Consistency', 'A premium business needs images that look strong across albums, websites, reels, and print.'],
              ].map(([title, text]) => (
                <div key={title} className="glass-panel p-6">
                  <h3 className="font-display text-2xl text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-300">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
