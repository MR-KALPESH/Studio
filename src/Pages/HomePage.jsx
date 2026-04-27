import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const carouselImages = [
  'https://cdn.pixabay.com/photo/2016/03/02/12/04/baby-1232243_1280.jpg',     // Born Baby
  'https://cdn.pixabay.com/photo/2016/11/23/18/38/woman-1854284_1280.jpg',    // Model
  'https://cdn.pixabay.com/photo/2021/11/21/11/57/father-6813857_1280.jpg',   // Family
  'https://cdn.pixabay.com/photo/2023/01/25/12/31/couple-7743478_1280.jpg',   // Couple
  'https://cdn.pixabay.com/photo/2017/07/14/10/43/in-love-2503412_1280.jpg',  // Together
  'https://media.istockphoto.com/id/1298969037/photo/young-hindu-woman-in-traditional-indian-costume-lehenga-choli.jpg?s=612x612&w=0&k=20&c=Y9F_WMNDMdTW2EIaFlEDRBpSUJGhrmMaKNl5k9o-Sl8=', // Fashion
]

function HomePage() {
  const [current, setCurrent] = useState(0)
const navigate = useNavigate()


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % carouselImages.length)
  }

  return (
    <section className="pt-16 bg-white min-h-screen">
      {/* 🔄 Carousel with overlay */}
      <div className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[90vh] overflow-hidden">
        {carouselImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img src={img} alt={`slide-${index}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <h2 className="text-white text-2xl sm:text-4xl md:text-5xl font-bold px-4 text-center drop-shadow-lg">
                {[
                  'Newborn Magic Moments',
                  'Elegant Portraits',
                  'Timeless Family Bonds',
                  'Wedding Love Stories',
                  'Together Forever',
                  'Bold Fashion Frames',
                ][index]}
              </h2>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 z-20"
        >
          &#10094;
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 z-20"
        >
          &#10095;
        </button>
      </div>

      {/* ✨ Welcome Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 text-center mt-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-tight tracking-tight">
          Capturing Moments That Last Forever
        </h1>
        <p className="text-md md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Welcome to The PhotoClick Studio — where we transform memories into timeless art. Specializing in weddings,
          portraits, events, and commercial photography.
        </p>

        <Link
          to="/contact"
          className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-purple-700 transition"
        >
          Book a Shoot
        </Link>
      </div>


{/* 🖼️ Services */}
<div className="max-w-7xl mx-auto mt-20 px-6 lg:px-20">
  <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Specialties</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
    {/* Wedding */}
    <div
      onClick={() => navigate('/blog?category=wedding')}
      className="cursor-pointer p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
    >
      <img
        src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
        alt="Weddings"
        className="h-48 w-full object-cover rounded mb-4"
      />
      <h3 className="text-xl font-semibold text-purple-700 mb-2">Wedding Photography</h3>
      <p className="text-gray-600">Captured emotions from your special day, forever cherished.</p>
    </div>

    {/* Portrait */}
    <div
      onClick={() => navigate('/blog?category=portrait')}
      className="cursor-pointer p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
    >
      <img
        src="https://images.unsplash.com/photo-1583337130417-3346a1f9f8f3"
        alt="Portraits"
        className="h-48 w-full object-cover rounded mb-4"
      />
      <h3 className="text-xl font-semibold text-purple-700 mb-2">Portrait Sessions</h3>
      <p className="text-gray-600">Your personality through artistic and elegant portraits.</p>
    </div>

    {/* Events */}
    <div
      onClick={() => navigate('/blog?category=events')}
      className="cursor-pointer p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
    >
      <img
        src="https://images.unsplash.com/photo-1589227365533-67b4fef207e5"
        alt="Events"
        className="h-48 w-full object-cover rounded mb-4"
      />
      <h3 className="text-xl font-semibold text-purple-700 mb-2">Events & Parties</h3>
      <p className="text-gray-600">From birthdays to business events, we cover it all.</p>
    </div>

    {/* Fashion */}
    <div
      onClick={() => navigate('/blog?category=fashion')}
      className="cursor-pointer p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
    >
      <img
        src="https://cdn.pixabay.com/photo/2020/09/30/18/06/model-5617869_1280.jpg"
        alt="Fashion"
        className="h-48 w-full object-cover rounded mb-4"
      />
      <h3 className="text-xl font-semibold text-purple-700 mb-2">Fashion Photography</h3>
      <p className="text-gray-600">Stylish looks and modern frames for personal or commercial use.</p>
    </div>
  </div>
</div>



      {/* 📣 Call to Action */}
      <div className="mt-20 bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-12 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Let's Make Your Story Unforgettable</h2>
        <p className="text-lg mb-6">
          Contact us today and let’s turn your special moments into lifelong memories.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-white text-purple-700 px-6 py-3 rounded-full text-lg font-semibold shadow hover:shadow-lg hover:bg-gray-100 transition"
        >
          Get in Touch
        </Link>
      </div>
    </section>
  )
}

export default HomePage
