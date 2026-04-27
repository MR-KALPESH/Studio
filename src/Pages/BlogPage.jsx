import { useState } from 'react'
import BlogPost from './BlogPost'

function BlogPage() {
  const blogs = [
    {
      id: 1,
      category: 'wedding',
      title: 'Wedding Wonders with THE PHOTOCLICK STUDIO',
      content: [
        'At THE PHOTOCLICK STUDIO, we specialize in capturing unforgettable wedding moments. From candid smiles to emotional vows, we ensure every detail is immortalized beautifully.',
        'With creative direction and state-of-the-art equipment, our team brings elegance and storytelling to every wedding shoot. We understand that your big day deserves nothing less than perfect.',
      ],
      images: [
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
    'https://cdn.pixabay.com/photo/2016/11/14/04/25/bride-1822587_1280.jpg  ',
    'https://cdn.pixabay.com/photo/2019/04/27/14/00/indian-4160039_1280.jpg',
     'https://cdn.pixabay.com/photo/2016/11/19/14/28/bed-1839564_1280.jpg',

      ],
    },
    {
      id: 2,
      category: 'family',
      title: 'Family Portrait Magic at THE PHOTOCLICK STUDIO',
      content: [
        'Family is everything. At THE PHOTOCLICK STUDIO, our family photo sessions are relaxed, genuine, and filled with warmth to bring out true connection.',
        'From multi-generational portraits to casual home-style shoots, our expert photographers make every click count. Your memories deserve to be printed and preserved.',
      ],
      images: [
     'https://cdn.pixabay.com/photo/2016/11/19/14/28/bed-1839564_1280.jpg',
    'https://cdn.pixabay.com/photo/2024/09/04/18/46/krishna-9022596_1280.jpg',
    'https://cdn.pixabay.com/photo/2016/11/19/14/28/bed-1839564_1280.jpg',
    'https://cdn.pixabay.com/photo/2024/09/04/18/46/krishna-9022596_1280.jpg'
      ],
    },
  ]

  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', ...new Set(blogs.map((b) => b.category))]

  const filteredBlogs =
    selectedCategory === 'all'
      ? blogs
      : blogs.filter((b) => b.category === selectedCategory)

  return (
    <div className="pt-24 max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
        Photography Blogs
      </h1>

      {/* 🔘 Category Filters */}
      <div className="flex justify-center flex-wrap gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full border capitalize ${
              selectedCategory === cat
                ? 'bg-purple-700 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-purple-100'
            } transition`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 📸 Blog Posts */}
      {filteredBlogs.length > 0 ? (
        filteredBlogs.map((blog) => (
          <BlogPost key={blog.id} {...blog} />
        ))
      ) : (
        <p className="text-center text-gray-500">No blogs in this category.</p>
      )}
    </div>
  )
}

export default BlogPage
