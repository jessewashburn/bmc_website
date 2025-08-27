/**
 * ContactUs Component - Business Contact Information
 * 
 * Features:
 * - Four-column contact information grid
 * - Workshop and pickup location details
 * - Direct phone and email contact methods
 * - Professional presentation with icons
 * - Mobile-responsive design with Google Maps integration
 * 
 * Contact Methods:
 * - Workshop address (2818 Loch Raven Road, Waverly, Baltimore)
 * - Pickup location (Butler, Maryland area)
 * - Direct phone line for estimates (410) 235-5706
 * - Email contact for inquiries
 * 
 * Design:
 * - Clean, professional layout
 * - Brand-colored icons for visual consistency
 * - Grouped information for easy scanning
 * - Responsive grid that stacks on mobile
 * - Interactive Google Maps integration
 */

'use client'

import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiEdit } from 'react-icons/fi'

const ContactUs = () => {
  return (
    <section className="section-padding-no-top bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {/* Contact Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              {/* Our Workshop */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiMapPin size={24} className="text-white" />
                </div>
                <h3 
                  className="text-lg font-medium mb-2"
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    color: '#4d1320'
                  }}
                >
                  OUR WORKSHOP
                </h3>
                <div className="text-neutral-700 text-sm">
                  <div className="font-medium">2818 Loch Raven Road</div>
                  <div>Waverly</div>
                  <div>Baltimore, MD 21218</div>
                </div>
              </motion.div>

              {/* Pickup Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiMapPin size={24} className="text-white" />
                </div>
                <h3 
                  className="text-lg font-medium mb-2"
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    color: '#4d1320'
                  }}
                >
                  PICKUP LOCATION
                </h3>
                <div className="text-neutral-700 text-sm">
                  <div className="font-medium">Butler, Maryland</div>
                  <div>(Call to Make Arrangements)</div>
                </div>
              </motion.div>

              {/* Call Us */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiPhone size={24} className="text-white" />
                </div>
                <h3 
                  className="text-lg font-medium mb-2"
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    color: '#4d1320'
                  }}
                >
                  CALL US
                </h3>
                <div className="text-neutral-700 text-sm">
                  <a 
                    href="tel:+14102355706" 
                    className="font-medium hover:text-primary-600 transition-colors"
                  >
                    (410) 235-5706
                  </a>
                </div>
              </motion.div>

              {/* Email Us */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiEdit size={24} className="text-white" />
                </div>
                <h3 
                  className="text-lg font-medium mb-2"
                  style={{ 
                    fontFamily: 'Playfair Display, Georgia, serif',
                    color: '#4d1320'
                  }}
                >
                  EMAIL US
                </h3>
                <div className="text-neutral-700 text-sm">
                  <a 
                    href="mailto:baltimoremetalcrafters@verizon.net" 
                    className="font-medium hover:text-primary-600 transition-colors break-all"
                  >
                    baltimoremetalcrafters@verizon.net
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Google Maps Integration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="w-full h-96 bg-neutral-200 rounded-lg overflow-hidden shadow-lg"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3086.8524449234447!2d-76.58436998478754!3d39.32776997950707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c8046f4cc74f75%3A0x6e8b7b1e4d4f4f4f!2s2818%20Loch%20Raven%20Rd%2C%20Baltimore%2C%20MD%2021218!5e0!3m2!1sen!2sus!4v1635000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Baltimore Metal Crafters Location"
              />
            </motion.div>
          </div>
        </div>
      </section>
  )
}

export default ContactUs
