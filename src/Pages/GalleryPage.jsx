import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/solid'

// 💡 Category-wise images
const categories = {
  wedding: [
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
    'https://cdn.pixabay.com/photo/2016/11/14/04/25/bride-1822587_1280.jpg  ',
    'https://cdn.pixabay.com/photo/2019/04/27/14/00/indian-4160039_1280.jpg',
    'https://cdn.pixabay.com/photo/2017/11/08/12/40/indian-wedding-2930293_1280.jpg',
    'https://cdn.pixabay.com/photo/2016/05/20/07/37/hand-holding-1404623_1280.jpg',
  ],
  portrait: [
    'https://cdn.pixabay.com/photo/2017/08/20/10/39/product-photography-2661250_1280.jpg',
    'https://cdn.pixabay.com/photo/2022/10/25/14/56/filter-7546155_1280.jpg',
    'https://cdn.pixabay.com/photo/2024/02/21/13/15/lipstick-8587707_1280.jpg',
    'https://cdn.pixabay.com/photo/2025/07/17/14/59/girl-9719641_1280.jpg',
  ]
  ,
  "Baby Photos": [
    'https://cdn.pixabay.com/photo/2016/03/02/12/04/baby-1232243_1280.jpg',
    'https://cdn.pixabay.com/photo/2016/11/19/14/28/bed-1839564_1280.jpg',
    'https://cdn.pixabay.com/photo/2024/09/04/18/46/krishna-9022596_1280.jpg',

  ],
}

function GalleryPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentCategory, setCurrentCategory] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  const openModal = (category) => {
    setCurrentCategory(category)
    setCurrentIndex(0)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setCurrentIndex(0)
    setCurrentCategory('')
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % categories[currentCategory].length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + categories[currentCategory].length) % categories[currentCategory].length)
  }

  return (
    <section className="pt-24 pb-16 px-4 lg:px-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-700 text-center mb-12">Gallery Categories</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {Object.entries(categories).map(([category, images]) => (
            <div
              key={category}
              onClick={() => openModal(category)}
              className="relative overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer group"
            >
              {/* 💠 Main Thumbnail */}
              <img
                src={images[0]}
                alt={category}
                className="w-full h-64 object-cover group-hover:brightness-75 transition duration-300"
              />
              {/* 🔤 Overlay Title */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h2 className="text-white text-2xl font-semibold capitalize drop-shadow-md">{category}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔍 Modal with Carousel */}
      <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
        <div className="fixed inset-0 bg-black/70" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="relative w-full max-w-3xl bg-white rounded-lg overflow-hidden shadow-lg">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 z-10"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>

            {currentCategory && (
              <div className="relative">
                <img
                  src={categories[currentCategory][currentIndex]}
                  alt="carousel"
                  className="w-full h-[400px] object-cover"
                />

                {/* Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10"
                >
                  &#10094;
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10"
                >
                  &#10095;
                </button>
              </div>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  )
}

export default GalleryPage
