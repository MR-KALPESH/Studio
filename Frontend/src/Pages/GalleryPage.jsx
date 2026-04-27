import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useMemo, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useSiteContent } from '../context/SiteContentContext'

export default function GalleryPage() {
  const { content } = useSiteContent()
  const { galleryItems } = content
  const filters = ['All', ...new Set(galleryItems.map((item) => item.category))]
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems = useMemo(
    () => (activeFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeFilter)),
    [activeFilter, galleryItems]
  )

  const categoryItems = selectedItem
    ? galleryItems.filter((item) => item.category === selectedItem.category)
    : []

  const selectedIndex = selectedItem
    ? categoryItems.findIndex((item) => item.id === selectedItem.id)
    : -1

  const openItem = (item) => setSelectedItem(item)

  const navigateModal = (direction) => {
    if (!selectedItem) return
    const nextIndex = (selectedIndex + direction + categoryItems.length) % categoryItems.length
    setSelectedItem(categoryItems[nextIndex])
  }

  return (
    <>
      <SEO
        title="Portfolio | THE PHOTOCLICK STUDIO"
        description="Browse a premium portfolio gallery with category filtering for wedding, fashion, baby, event, and cinematic work."
      />

      <section className="page-shell">
        <div className="page-hero">
          <p className="page-eyebrow">Portfolio</p>
          <h1 className="page-title">A category-led gallery built to showcase range without losing polish.</h1>
          <p className="page-copy">
            Browse by category, open any frame in a modal carousel, and keep the structure ready for live CMS or API data later.
          </p>
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Filter by category"
              title="Wedding stories, portraits, films, and celebrations in one clean browsing flow."
              align="center"
            />
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-3 text-sm transition ${
                  activeFilter === filter ? 'bg-brand-500 text-white' : 'border border-white/10 bg-white/5 text-neutral-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="masonry-grid mt-10">
            {filteredItems.map((item, index) => (
              <Reveal key={item.id} delay={index * 35} className="masonry-item">
                <button
                  type="button"
                  onClick={() => openItem(item)}
                  className="group relative block w-full overflow-hidden rounded-[1.5rem] border border-white/10 text-left"
                >
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-brand-300">{item.category}</p>
                    <h2 className="mt-2 text-lg text-white">{item.title}</h2>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        <Transition appear show={Boolean(selectedItem)} as={Fragment}>
          <Dialog as="div" className="relative z-[70]" onClose={() => setSelectedItem(null)}>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" />
            </Transition.Child>

            <div className="fixed inset-0 overflow-y-auto p-4 sm:p-8">
              <div className="flex min-h-full items-center justify-center">
                <Transition.Child
                  as={Fragment}
                  enter="ease-out duration-200"
                  enterFrom="opacity-0 scale-95"
                  enterTo="opacity-100 scale-100"
                  leave="ease-in duration-150"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                  <Dialog.Panel className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(null)}
                      className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 p-2 text-white"
                      aria-label="Close gallery"
                    >
                      <XMarkIcon className="h-5 w-5" />
                    </button>

                    {selectedItem ? (
                      <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                        <div className="relative">
                          <img src={selectedItem.image} alt={selectedItem.title} className="h-[70vh] w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => navigateModal(-1)}
                            className="absolute left-4 top-1/2 rounded-full border border-white/15 bg-black/35 p-3 text-white"
                            aria-label="Previous image"
                          >
                            <ChevronLeftIcon className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateModal(1)}
                            className="absolute right-4 top-1/2 rounded-full border border-white/15 bg-black/35 p-3 text-white"
                            aria-label="Next image"
                          >
                            <ChevronRightIcon className="h-5 w-5" />
                          </button>
                        </div>

                        <div className="p-8">
                          <p className="text-xs uppercase tracking-[0.32em] text-brand-300">{selectedItem.category}</p>
                          <h3 className="mt-4 font-display text-3xl text-white">{selectedItem.title}</h3>
                          {selectedItem.location ? (
                            <p className="mt-3 text-sm uppercase tracking-[0.22em] text-neutral-500">
                              {selectedItem.location}
                            </p>
                          ) : null}
                          <p className="mt-4 text-sm leading-7 text-neutral-300">
                            {selectedItem.description ||
                              'This modal is wired to show all images from the same category in a carousel-style flow, keeping the portfolio experience immersive and easy to expand.'}
                          </p>

                          <div className="mt-8 grid grid-cols-3 gap-3">
                            {categoryItems.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedItem(item)}
                                className={`overflow-hidden rounded-2xl border ${selectedItem.id === item.id ? 'border-brand-400' : 'border-white/10'}`}
                              >
                                <img src={item.image} alt={item.title} className="h-24 w-full object-cover" loading="lazy" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </Dialog>
        </Transition>
      </section>
    </>
  )
}
