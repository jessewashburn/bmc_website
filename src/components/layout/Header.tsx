'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiPhone, FiFacebook, FiInstagram } from 'react-icons/fi'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const navigationItems = [
    { href: '#home', label: 'Home', id: 'home' },
    { href: '#about', label: 'About Us', id: 'about' },
    { href: '#gallery', label: 'Our Work', id: 'gallery' },
    { href: '#services', label: 'Our Services', id: 'services' },
    { href: '#contact', label: 'Contact Us', id: 'contact' },
  ]

  // Custom smooth scroll function
  const smoothScrollTo = (targetPosition: number, duration: number = 800) => {
    const startPosition = window.pageYOffset
    const distance = targetPosition - startPosition
    let startTime: number | null = null

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime
      const timeElapsed = currentTime - startTime
      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration)
      window.scrollTo(0, run)
      if (timeElapsed < duration) requestAnimationFrame(animation)
    }

    // Easing function for smooth animation
    const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
      t /= d / 2
      if (t < 1) return (c / 2) * t * t + b
      t--
      return (-c / 2) * (t * (t - 2) - 1) + b
    }

    requestAnimationFrame(animation)
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    
    // Close mobile menu if open
    setIsMenuOpen(false)
    
    // Add a small delay to ensure menu closes before scrolling
    setTimeout(() => {
      if (targetId === 'home') {
        // For home, scroll to top
        smoothScrollTo(0)
      } else {
        // For other sections, scroll directly to the element
        const element = document.getElementById(targetId)
        if (element) {
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
          const offsetPosition = elementPosition - 80 // Account for fixed header
          smoothScrollTo(offsetPosition)
        }
      }
    }, 150)
  }

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -80% 0px', // Trigger when section is 20% visible
      threshold: 0
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // Observe all sections
    navigationItems.forEach((item) => {
      const element = document.querySelector(item.href)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary-600 shadow-lg">
      <div className="container-custom">
        <div className="flex items-center justify-between py-3">
          {/* Company Name */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl md:text-3xl text-white tracking-wide" style={{ fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 400 }}>
              Baltimore Metal Crafters
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-white hover:text-white/80 transition-all duration-200 text-base relative"
                style={{ fontFamily: 'EB Garamond, Times New Roman, serif', fontWeight: 400 }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact Phone & Facebook & Menu Button */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link
              href="tel:+14102355706"
              className="flex items-center text-white hover:text-white/80 text-base"
              style={{ fontFamily: 'EB Garamond, Times New Roman, serif', fontWeight: 400 }}
            >
              (410) 235-5706
            </Link>
            
            <Link
              href="https://www.facebook.com/profile.php?id=61576202851390"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-white/80 transition-colors"
            >
              <FiFacebook className="w-5 h-5" />
            </Link>
            
            <Link
              href="https://www.instagram.com/baltimoremetalcrafters/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-white/80 transition-colors"
            >
              <FiInstagram className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-white hover:text-white/80 transition-colors"
          >
            {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary-700 border-t border-primary-500"
          >
            <nav className="container-custom py-4">
              <div className="flex flex-col space-y-4">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-white hover:text-white/80 py-2 transition-all duration-200"
                    style={{ fontFamily: 'EB Garamond, Times New Roman, serif', fontWeight: 400 }}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="tel:+14102355706"
                  className="text-white hover:text-white/80 py-2"
                  style={{ fontFamily: 'EB Garamond, Times New Roman, serif', fontWeight: 400 }}
                >
                  (410) 235-5706
                </Link>
                <Link
                  href="https://www.facebook.com/baltimoremetalcrafters"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-white hover:text-white/80 py-2"
                  style={{ fontFamily: 'EB Garamond, Times New Roman, serif', fontWeight: 400 }}
                >
                  <FiFacebook className="w-4 h-4" />
                  <span>Facebook</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
