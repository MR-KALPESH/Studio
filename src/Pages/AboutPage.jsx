// src/Pages/AboutPage.jsx

function AboutPage() {
  return (
    <section className="pt-24 pb-16 px-6 lg:px-20 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-purple-700 mb-4">About Kalpesh Photo Studio</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Welcome to <span className="font-semibold text-purple-600">Kalpesh Photo Studio</span>, where we believe in capturing
          life’s most beautiful moments with creativity and passion.
          Our professional team of photographers specializes in weddings, events, portraits, and commercial shoots.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-semibold text-purple-700 mb-2">🎯 Our Mission</h2>
            <p className="text-gray-600">
              To capture memories that last a lifetime, delivering high-quality images that tell stories through every frame.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-semibold text-purple-700 mb-2">👨‍👩‍👧 Our Team</h2>
            <p className="text-gray-600">
              We’re a team of passionate artists with years of experience in photography, editing, and visual storytelling.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
            alt="Studio team"
            className="w-full rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}

export default AboutPage
