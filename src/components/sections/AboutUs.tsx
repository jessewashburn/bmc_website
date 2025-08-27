/**
 * AboutUs Component - Company Information & Values
 * 
 * Features:
 * - Two-column layout (content + features grid)
 * - Company history and mission statement
 * - Core values presentation with numbered items
 * - Professional imagery showcasing expertise
 * - Responsive design with mobile optimization
 * 
 * Content:
 * - 50-year business history (since 1975)
 * - Quality, Integrity, Experience, Satisfaction principles
 * - Professional restoration expertise
 * - Family business values and customer focus
 * 
 * Design:
 * - Clean, professional layout
 * - Elegant typography and spacing
 * - Brand-consistent color scheme
 * - Subtle animations on scroll
 */

'use client'

import { motion } from 'framer-motion'

const AboutUs = () => {
  /**
   * Core company values and principles
   * Each feature represents a key aspect of Baltimore Metal Crafters' approach
   */
  const features = [
    {
      number: '01.',
      title: 'Quality',
      description: 'All of our materials are of the highest quality to ensure the best possible product.'
    },
    {
      number: '02.',
      title: 'Integrity',
      description: 'Our employees put 100% pride and integrity into everything that leaves our workshop.'
    },
    {
      number: '03.',
      title: 'Experience',
      description: 'Repairing and Restoring Metal since 1975. We know the in and outs of everything regarding metal crafting.'
    },
    {
      number: '04.',
      title: 'Satisfaction',
      description: 'Customers are the lifeblood of a business. We strive to make every customer experience full satisfaction.'
    }
  ]

  return (
    <section className="section-padding-no-top bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight"
              style={{ 
                fontFamily: 'Playfair Display, Georgia, serif',
                color: '#333'
              }}
            >
              Hello! We are Baltimore Metal Crafters
            </h2>
            
            <h3 
              className="text-lg md:text-xl font-medium"
              style={{ 
                fontFamily: 'EB Garamond, Times New Roman, serif',
                color: '#8b1538'
              }}
            >
              Metal Crafting Shop Located in Waverly, MD.
            </h3>

            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Since 1975 Baltimore Metal Crafters has been providing quality restoration and 
                repair services to the greater Baltimore metropolitan area. Working primarily with 
                brass, silver, copper, and iron, Baltimore Metal Crafters prides itself on the ability to 
                perform a wide range of finishing techniques, repair, and custom fabrication.
              </p>
              
              <p>
                With an avid personal interest in antiques and the decorative arts, we can help 
                evaluate and identify our customer's items to inform and assist in choosing an 
                appropriate and honest restoration choice to match your needs. This can include not 
                to disturb the integrity of an existing finish.
              </p>
              
              <p>
                At Baltimore Metal Crafters we enjoy working with a variety of clients and items, 
                from a single door knocker to entire historic renovation projects; from homeowners 
                to top designers and antique dealers. Baltimore Metal Crafters has the tools and 
                skills to fulfill all of your restoration needs.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div 
                  className="text-6xl md:text-7xl font-light"
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    color: '#D4AF37'
                  }}
                >
                  {feature.number}
                </div>
                
                <h4 
                  className="text-xl md:text-2xl font-semibold"
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    color: '#333'
                  }}
                >
                  {feature.title}
                </h4>
                
                <p className="text-neutral-700 leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
