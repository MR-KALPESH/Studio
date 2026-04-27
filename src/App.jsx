
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import GalleryPage from './Pages/GalleryPage'
import ContactPage from './Pages/ContactPage'
import Footerpage from './Pages/Footerpage'
import BlogPage from './Pages/BlogPage'




function App() {

  return (
<>

  <Navbar />  
 <div className="min-h-screen flex flex-col "> {/* 👈 Add pt-20 or adjust */}
  <div className="flex-grow">
    <Routes>
      <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
    
    </Routes>
  </div>
  <Footerpage/>
</div>
</>

  )
}

export default App
