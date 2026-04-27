import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { blogCategories, blogPosts } from '../data/siteData'

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredPosts = useMemo(
    () => (activeCategory === 'All' ? blogPosts : blogPosts.filter((post) => post.category === activeCategory)),
    [activeCategory]
  )

  return (
    <>
      <SEO
        title="Blog | THE PHOTOCLICK STUDIO"
        description="Read photography planning guides, styling tips, and studio insights from THE PHOTOCLICK STUDIO."
      />

      <section className="page-shell">
        <div className="page-hero">
          <p className="page-eyebrow">Studio Journal</p>
          <h1 className="page-title">SEO-friendly articles for planning, styling, and better shoot outcomes.</h1>
          <p className="page-copy">
            The structure is ready for dynamic fetching later, while already presenting a polished editorial layout with category filters.
          </p>
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading eyebrow="Categories" title="Browse by topic" align="center" />
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {blogCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-sm transition ${
                  activeCategory === category ? 'bg-brand-500 text-white' : 'border border-white/10 bg-white/5 text-neutral-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-14 space-y-12">
            {filteredPosts.map((post, index) => (
              <Reveal key={post.slug}>
                <article className="grid gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 lg:grid-cols-2 lg:p-8">
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <img src={post.image} alt={post.title} loading="lazy" className="h-full min-h-[280px] w-full rounded-[1.5rem] object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-[0.32em] text-brand-300">{post.category}</p>
                    <h2 className="mt-4 font-display text-3xl text-white">{post.title}</h2>
                    <p className="mt-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
                      {post.date} • {post.author}
                    </p>
                    <p className="mt-5 max-w-xl text-base leading-8 text-neutral-300">{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm uppercase tracking-[0.28em] text-white">
                      Read full article
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
