import { useState } from 'react'
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
  CameraIcon,
  PhotoIcon,
  UserGroupIcon,
  EnvelopeIcon,
  HomeIcon,
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { ChevronDownIcon } from '@heroicons/react/20/solid'

const services = [
  { name: 'Wedding Shoots', href: '/services', icon: CameraIcon },
  { name: 'Portfolio', href: '/services', icon: PhotoIcon },
  { name: 'Events', href: '/services', icon: UserGroupIcon },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white fixed top-0 left-0 w-full z-50 shadow">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link to="/" className="flex items-center gap-2 font-bold text-purple-700 text-xl">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
              alt="Logo"
              className="h-8 w-8"
            />
            The PhotoClick Studio
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>

        {/* Desktop Nav */}
        <PopoverGroup className="hidden lg:flex lg:gap-x-8">
          <Link to="/" className="text-sm font-semibold text-gray-700 hover:text-purple-600 flex items-center gap-1">
            <HomeIcon className="h-4 w-4" />
            Home
          </Link>
          <Link to="/about" className="text-sm font-semibold text-gray-700 hover:text-purple-600">
            About
          </Link>

          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-sm font-semibold text-gray-700 hover:text-purple-600">
              Services
              <ChevronDownIcon className="h-4 w-4 text-gray-500" />
            </PopoverButton>
            <PopoverPanel className="absolute z-10 mt-2 w-56 bg-white shadow-lg rounded-lg p-2">
              {services.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex items-center gap-2 p-2 rounded-md text-sm text-gray-700 hover:bg-purple-50"
                >
                  <item.icon className="h-5 w-5 text-purple-500" />
                  {item.name}
                </Link>
              ))}
            </PopoverPanel>
          </Popover>

          <Link to="/gallery" className="text-sm font-semibold text-gray-700 hover:text-purple-600">
            Gallery
          </Link>
          <Link to="/contact" className="text-sm font-semibold text-gray-700 hover:text-purple-600">
            Contact
          </Link>
        </PopoverGroup>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-purple-600">
            Login <span aria-hidden="true">→</span>
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-purple-700 text-xl">
              <img
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                alt="Logo"
                className="h-8 w-8"
              />
              The PhotoClick Studio
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md p-2 text-gray-700"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="space-y-4">
            <Link to="/" className="block text-base font-medium text-gray-700 hover:text-purple-600">
              Home
            </Link>
            <Link to="/about" className="block text-base font-medium text-gray-700 hover:text-purple-600">
              About
            </Link>
            <Disclosure>
              <DisclosureButton className="flex w-full justify-between text-base font-medium text-gray-700 hover:text-purple-600">
                Services
                <ChevronDownIcon className="h-5 w-5" />
              </DisclosureButton>
              <DisclosurePanel className="pl-4 mt-2 space-y-2">
                {services.map((item) => (
                  <Link key={item.name} to={item.href} className="block text-sm text-gray-600 hover:text-purple-600">
                    {item.name}
                  </Link>
                ))}
              </DisclosurePanel>
            </Disclosure>
            <Link to="/gallery" className="block text-base font-medium text-gray-700 hover:text-purple-600">
              Gallery
            </Link>
            <Link to="/contact" className="block text-base font-medium text-gray-700 hover:text-purple-600">
              Contact
            </Link>
            <Link to="/login" className="block text-base font-medium text-gray-700 hover:text-purple-600">
              Login →
            </Link>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
