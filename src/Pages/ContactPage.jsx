// src/Pages/ContactPage.jsx

function ContactPage() {
  return (
    <section className="pt-24 pb-16 px-6 lg:px-20 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-700 text-center mb-6">Contact Us</h1>
        <p className="text-center text-gray-600 mb-12">
          We'd love to hear from you! Please fill out the form below and we’ll get back to you shortly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <form className="bg-white p-6 rounded-lg shadow space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows="5"
                placeholder="How can we help you?"
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition"
            >
              Send Message
            </button>
          </form>

          {/* Studio Info */}
          <div className="flex flex-col justify-center">
            <div className="bg-purple-100 p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-purple-800 mb-2">📍 Our Studio</h2>
              <p className="text-gray-700 mb-2">123, Wedding Lane, Surat, Gujarat, India</p>

              <h2 className="text-xl font-semibold text-purple-800 mt-6 mb-2">📞 Contact</h2>
              <p className="text-gray-700 mb-1">Phone: +91 98765 43210</p>
              <p className="text-gray-700">Email: contact@kalpeshstudio.com</p>

              <h2 className="text-xl font-semibold text-purple-800 mt-6 mb-2">🕒 Hours</h2>
              <p className="text-gray-700">Mon - Sat: 10:00 AM – 8:00 PM</p>
              <p className="text-gray-700">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
