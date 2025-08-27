/**
 * OurWork Component - Showcase of Restoration Work
 * 
 * Features:
 * - Responsive grid layout (1-6 columns based on screen size)
 * - Modal carousel for full-size image viewing
 * - Hover effects with overlay information
 * - Keyboard navigation support (arrow keys, escape)
 * - Contact Us button with smooth scroll integration
 * 
 * Gallery Items:
 * - 12 carefully curated restoration pieces
 * - Each with title and description
 * - High-quality before/after showcase
 * - Professional church, antique, and decorative metal work
 * 
 * Design:
 * - Card-based layout with subtle shadows
 * - Smooth animations and transitions
 * - Professional presentation suitable for business website
 */

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

interface GalleryItem {
  id: number
  title: string
  description: string
  image: string
}

const OurWork = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  /**
   * Gallery items showcasing Baltimore Metal Crafters' restoration work
   * Each item represents a completed project with professional photography
   * Covers various specialties: church items, antiques, decorative pieces
   */
  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'Church Cross Restoration',
      description: 'Beautiful church cross restored to its original glory.',
      image: '/images/gallery/cross.jpg'
    },
    {
      id: 2,
      title: 'Antique Lamps Collection',
      description: 'Multiple antique lamps restored with complete rewiring.',
      image: '/images/gallery/lamps1.jpg'
    },
    {
      id: 3,
      title: 'Copper Group Restoration',
      description: 'Various copper items professionally restored.',
      image: '/images/gallery/coppergroupbm.jpg'
    },
    {
      id: 4,
      title: 'Silver Collection',
      description: 'Fine silver pieces restored to perfection.',
      image: '/images/gallery/SilverBMC.jpg'
    },
    {
      id: 5,
      title: 'Silver Platter Grouping',
      description: 'Large collection of silver platters and serving pieces.',
      image: '/images/gallery/silverplatterlargegrouping.jpg'
    },
    {
      id: 6,
      title: 'Brass Restoration Work',
      description: 'Various brass items showcasing our restoration expertise.',
      image: '/images/gallery/026.jpg'
    },
    {
      id: 7,
      title: 'Faux Finishes',
      description: 'Decorative faux finish restoration work.',
      image: '/images/gallery/fauxfinishes1-900x840.jpg'
    },
    {
      id: 8,
      title: 'Frog and Friends',
      description: 'Whimsical bronze restoration featuring decorative frogs.',
      image: '/images/gallery/frogandfriendsBMC-960x1280.jpg'
    },
    {
      id: 9,
      title: 'Church Pulpit Restoration',
      description: 'Ornate church pulpit restored to beautiful condition.',
      image: '/images/gallery/pulpit-700x932.jpg'
    },
    {
      id: 10,
      title: 'Silverware Collection',
      description: 'Fine silverware set professionally polished and restored.',
      image: '/images/gallery/silverware-960x719.jpg'
    },
    {
      id: 11,
      title: 'Brass Group Collection',
      description: 'Extensive brass restoration showcasing various pieces.',
      image: '/images/gallery/brassgroup10x61.jpg'
    },
    {
      id: 12,
      title: 'Lawn Sculpture',
      description: 'Outdoor metal sculpture restoration and refinishing.',
      image: '/images/gallery/lawn-sculpture-600x904.jpg'
    }
  ]

  // Navigation functions for modal carousel
  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryItems.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryItems.length - 1 : selectedImage - 1)
    }
  }

  // Keyboard navigation support for accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setSelectedImage(null)
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
  }

  return (
    <section className="section-padding-no-top bg-neutral-50">
      <div className="container-custom">
        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                
                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white font-medium text-sm mb-1">{item.title}</h3>
                  <p className="text-white/80 text-xs">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call-to-Action Section */}
        <div className="text-center mt-12 space-y-4">
          <p className="text-neutral-700 text-sm max-w-2xl mx-auto leading-relaxed">
            Thank you for taking the time to view our past projects. If you are pleased with our work, feel free to contact us today and let us make something amazing for you!
          </p>
          <button 
            className="px-6 py-3 text-white font-medium text-sm rounded transition-colors"
            style={{ backgroundColor: '#4d1320' }}
            onClick={() => {
              const contactSection = document.getElementById('contact-us');
              if (contactSection) {
                // Wait to ensure any animations are complete
                setTimeout(() => {
                  const elementPosition = contactSection.getBoundingClientRect().top + window.pageYOffset;
                  const header = document.querySelector('header');
                  const headerHeight = header ? header.getBoundingClientRect().height : 70;
                  const offsetPosition = elementPosition - headerHeight;
                  
                  // Custom smooth scroll function (matching Header.tsx)
                  const smoothScrollTo = (targetPosition: number, duration: number = 800) => {
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    let startTime: number | null = null;

                    const animation = (currentTime: number) => {
                      if (startTime === null) startTime = currentTime;
                      const timeElapsed = currentTime - startTime;
                      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
                      window.scrollTo(0, run);
                      if (timeElapsed < duration) requestAnimationFrame(animation);
                    };

                    // Easing function for smooth animation
                    const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
                      t /= d / 2;
                      if (t < 1) return (c / 2) * t * t + b;
                      t--;
                      return (-c / 2) * (t * (t - 2) - 1) + b;
                    };

                    requestAnimationFrame(animation);
                  };
                  
                  smoothScrollTo(offsetPosition);
                }, 50);
              }
            }}
          >
            Contact Us
          </button>
        </div>

        {/* Full-Screen Modal Carousel */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
              onKeyDown={handleKeyDown}
              tabIndex={0}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-60 p-2 text-white hover:text-gold transition-colors"
              >
                <FiX size={24} />
              </button>

              {/* Previous Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  prevImage()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-60 p-2 text-white hover:text-gold transition-colors"
              >
                <FiChevronLeft size={32} />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  nextImage()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-60 p-2 text-white hover:text-gold transition-colors"
              >
                <FiChevronRight size={32} />
              </button>

              {/* Image Container */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[80vh] w-full h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={galleryItems[selectedImage].image}
                  alt={galleryItems[selectedImage].title}
                  fill
                  className="object-contain"
                  sizes="80vw"
                />
              </motion.div>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-white text-xl font-medium mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {galleryItems[selectedImage].title}
                </h3>
                <p className="text-white/80 text-sm">
                  {galleryItems[selectedImage].description}
                </p>
                <p className="text-white/60 text-xs mt-2">
                  {selectedImage + 1} of {galleryItems.length}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default OurWork