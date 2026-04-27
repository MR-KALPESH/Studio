import PropTypes from 'prop-types'

function BlogPost({ title, content, images }) {
  return (
    <article className="mb-20">
      <h2 className="text-3xl font-bold text-purple-700 mb-10 text-center">{title}</h2>

      {/* Section 1 - Image Left */}
      <section className="flex flex-col md:flex-row gap-6 mb-12">
        <img src={images[0]} alt={title} className="w-full md:w-1/2 rounded-lg shadow" />
        <p className="text-gray-700 text-lg md:w-1/2">{content[0]}</p>
      </section>

      {/* Section 2 - Image Right */}
      <section className="flex flex-col md:flex-row-reverse gap-6 mb-12">
        <img src={images[1]} alt={title} className="w-full md:w-1/2 rounded-lg shadow" />
        <p className="text-gray-700 text-lg md:w-1/2">{content[1]}</p>
      </section>

      {/* Bottom 2 Images */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <img src={images[2]} alt="Photography 1" className="w-full rounded-lg shadow" />
        <img src={images[3]} alt="Photography 2" className="w-full rounded-lg shadow" />
      </section>
    </article>
  )
}

BlogPost.propTypes = {
  title: PropTypes.string,
  content: PropTypes.arrayOf(PropTypes.string),
  images: PropTypes.arrayOf(PropTypes.string),
}

export default BlogPost
