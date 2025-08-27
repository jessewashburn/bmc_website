'use client'

import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'

const ItemsWeRestore = () => {
  const items = [
    'Fireplace Equipment - Andirons, fireplace tools, screens, and other hearth accessories',
    'Church & Ceremonial Equipment - Sacred vessels, crosses, candlesticks, and ceremonial pieces',
    'Architectural Hardware - Door handles, hinges, locks, and other architectural elements',
    'Silver Flatware - Complete sets of silverware, serving pieces, and dining accessories',
    'Lamps - Antique and vintage lamps including complete electrical restoration and rewiring',
    'Candlesticks & Candelabras - Elegant lighting pieces that create ambiance',
    'Chandeliers - Large and small chandeliers requiring specialized restoration techniques',
    'Brass Items - Decorative and functional brass pieces of all sizes',
    'Copper Work - Cookware, decorative pieces, and architectural copper elements',
    'Iron & Steel - Wrought iron, cast iron, and steel restoration projects'
  ]

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-lg">Items We Restore</span>
          <h2 className="heading-2 mt-2 mb-6">
            The main <span className="metallic-gradient">items</span> that we work on
          </h2>
          <p className="body-large max-w-3xl mx-auto">
            Listed below are the main items that come to our workshop. Items can range from Silver Flatware all the way to Chandeliers. No matter the size, big to small, light to heavy, we can restore it.
          </p>
        </motion.div>

        {/* Items List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mt-1">
                  <FiCheck className="w-4 h-4 text-white" />
                </div>
                <p className="text-neutral-700 leading-relaxed font-semibold">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-white rounded-2xl p-8 lg:p-12 shadow-sm"
        >
          <h3 className="heading-3 mb-4">Don't See Your Item Listed?</h3>
          <p className="body-large mb-8 max-w-2xl mx-auto">
            We work on a wide variety of metal items beyond what's listed here. Contact us to discuss your specific restoration needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn-primary">
              Contact Us Today
            </a>
            <a href="tel:+14102355706" className="btn-outline">
              Call (410) 235-5706
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ItemsWeRestore
