'use client'

import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'

const ServicesSimple = () => {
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
        </div>
      </div>
    </section>
  )
}

export default ServicesSimple
