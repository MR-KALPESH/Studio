import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import { blogPosts } from '../data/siteData'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <section className="page-shell">
        <div className="mx-auto max-w-3xl px-6 py-40 text-center text-white">
          <h1 className="font-display text-4xl">Article not found.</h1>
          <Link to="/blog" className="btn-primary mt-8 inline-flex">
            Back to Blog
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <SEO title={`${post.title} | THE PHOTOCLICK STUDIO`} description={post.excerpt} />
      <article className="page-shell">
        <div className="mx-auto max-w-5xl px-6 pt-32 sm:px-8 lg:px-12">
          <p className="text-xs uppercase tracking-[0.35em] text-brand-300">{post.category}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-white sm:text-5xl">{post.title}</h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-neutral-400">
            <span>{post.date}</span>
            <span>{post.author}</span>
          </div>
          <img src={post.image} alt={post.title} className="mt-10 h-[420px] w-full rounded-[2rem] object-cover" />
        </div>

        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
          {post.content.map((paragraph) => (
            <p key={paragraph} className="mb-6 text-base leading-8 text-neutral-300">
              {paragraph}
            </p>
          ))}
          <Link to="/blog" className="mt-8 inline-flex text-sm uppercase tracking-[0.28em] text-brand-300">
            Back to Journal
          </Link>
        </div>
      </article>
    </>
  )
}
