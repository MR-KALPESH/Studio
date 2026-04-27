import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { RouteScroll, ScrollToTopButton } from './components/ScrollToTop'
import WhatsAppFloat from './components/WhatsAppFloat'
import AboutPage from './Pages/AboutPage'
import AdminPage from './Pages/AdminPage'
import BlogDetailPage from './Pages/BlogDetailPage'
import BlogPage from './Pages/BlogPage'
import BookingPage from './Pages/BookingPage'
import ContactPage from './Pages/ContactPage'
import GalleryPage from './Pages/GalleryPage'
import HomePage from './Pages/HomePage'
import NotFoundPage from './Pages/NotFoundPage'
import ServicesPage from './Pages/ServicesPage'

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-neutral-950">
      <div className="text-center">
        <p className="font-display text-3xl tracking-[0.24em] text-brand-300">PHOTOCLICK</p>
        <div className="mx-auto mt-5 h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full origin-left animate-loader bg-brand-400" />
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1300)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {loading ? <LoadingScreen /> : null}
      <RouteScroll />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTopButton />
      <WhatsAppFloat />
    </div>
  )
}
