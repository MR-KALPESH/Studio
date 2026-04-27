// src/Component/Footerpage/Footerpage.jsx

import { Link } from 'react-router-dom'
import { FaInstagram, FaGoogle } from 'react-icons/fa'


function Footerpage() {
  return (
    <footer className="bg-slate-800 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <h2 className="text-xl font-bold mb-3">Kalpesh Studio</h2>
          <p className="text-gray-300">
            Capturing your beautiful moments with creativity and passion. Wedding, baby, family & model shoots.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-purple-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-purple-400">About</Link></li>
            <li><Link to="/gallery" className="hover:text-purple-400">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-purple-400">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Services</h3>
          <ul className="space-y-2">
            <li>Wedding Photography</li>
            <li>Baby Shoots</li>
            <li>Family Portraits</li>
            <li>Model Portfolios</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
          <p className="text-gray-300">📞 +91 98765 43210</p>
          <p className="text-gray-300">📧 contact@kalpeshstudio.com</p>
          <p className="text-gray-300">📍 Surat, Gujarat, India</p>
        </div>
      </div>

      {/* Bottom Bar */}
        <div className="mt-10 px-6 max-w-7xl mx-auto flex justify-between items-center text-sm text-gray-400 font-bold">
        <p>© {new Date().getFullYear()} THE PHOTOCLICK STUDIO ALL RIGHTS RESERVED.</p>
        <div className="flex gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="mailto:contact@kalpeshstudio.com"
            className="hover:text-red-500"
          >
            <FaGoogle size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footerpage
