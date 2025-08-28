/**
 * OurServices Component - Service Offerings Overview
 * 
 * Features:
 * - Two-column layout showcasing services and items restored
 * - Professional service list with check icons
 * - Clear categorization of expertise areas
 * - Responsive grid design for all screen sizes
 * - Smooth scroll animations on content reveal
 * 
 * Content:
 * - 8 core services: polishing, lacquering, plating, etc.
 * - 7 item categories: fireplace equipment, silver, chandeliers, etc.
 * - Professional presentation of 50 years of expertise
 * - Comprehensive restoration capabilities
 * 
 * Design:
 * - Clean, professional layout
 * - Consistent typography and spacing
 * - Check icons for easy scanning
 * - Subtle animations for engagement
 */

'use client'

import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'

const OurServices = () => {
  // Core restoration services offered by Baltimore Metal Crafters
  const services = [
    'Polishing',
    'Lacquering', 
    'Plating',
    'Lamp Rewiring & Repair',
    'Faux Finishing and Patinas',
    'Dent Removal',
    'Fabrication',
    'Custom Work'
  ]

  // Categories of items specializing in restoration
  const itemsWeRestore = [
    'Fireplace Equipment',
    'Silver Flatware',
    'Chandeliers',
    'Church & Ceremonial Equipment',
    'Lamps',
    'Architectural Hardware',
    'Candlesticks & Candelabras'
  ]

  return (
    <section className="section-padding-no-top bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Services Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 
              className="text-2xl md:text-3xl font-normal mb-4"
              style={{ 
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#333'
              }}
            >
              Some of the services we offer
            </h2>
            <h3 
              className="text-lg font-medium mb-6"
              style={{ 
                fontFamily: 'EB Garamond, Times New Roman, serif',
                color: '#8b1538'
              }}
            >
              The main metal crafting services we specialize in.
            </h3>
            <p className="text-neutral-700 text-sm leading-relaxed mb-8">
              Listed below are the main services we offer to our customers. Our metal crafting services range from plating metals such as gold, silver, and nickel, all the way to rewiring lamps and restoring your antiques.
            </p>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <FiCheck className="w-5 h-5 text-primary-700 flex-shrink-0 font-bold" style={{ strokeWidth: 3 }} />
                  <span className="text-neutral-800 text-sm font-bold">{service}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Items We Restore Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-2xl md:text-3xl font-normal mb-4"
              style={{ 
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#333'
              }}
            >
              Some of the items we restore
            </h2>
            <h3 
              className="text-lg font-medium mb-6"
              style={{ 
                fontFamily: 'EB Garamond, Times New Roman, serif',
                color: '#8b1538'
              }}
            >
              The main items that we work on.
            </h3>
            <p className="text-neutral-700 text-sm leading-relaxed mb-8">
              Listed below are the main items that come to our workshop. Items can range from Silver Flatware all the way to Chandeliers. No matter the size, big to small, light to heavy, we can restore it.
            </p>

            {/* Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {itemsWeRestore.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <FiCheck className="w-5 h-5 text-primary-700 flex-shrink-0 font-bold" style={{ strokeWidth: 3 }} />
                  <span className="text-neutral-800 text-sm font-bold">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call-to-Action Section */}
          <div className="text-center mt-12 space-y-4">
            <p className="text-neutral-700 text-sm max-w-2xl mx-auto leading-relaxed">
              Don&apos;t see what you&apos;re looking for? Contact us for a custom job!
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
        </div>
      </div>
    </section>
  )
}

export default OurServices
