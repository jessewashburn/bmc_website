/**
 * AboutUs Component - Company Information
 * 
 * Showcases company history, mission, and 50 years of expertise
 * in metal restoration with clean, professional layout.
 */

'use client'

import { motion } from 'framer-motion'
import styles from '@/styles/components/AboutUs.module.css'

const AboutUs = () => {
  return (
    <section className="section-padding-no-top bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 
              className={`text-3xl md:text-4xl lg:text-5xl font-normal leading-tight ${styles.mainHeading}`}
            >
              Hello! We are Baltimore Metal Crafters
            </h2>
            
            <h3 
              className={`text-lg md:text-xl font-medium ${styles.subtitle}`}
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
                evaluate and identify our customer&apos;s items to inform and assist in choosing an 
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
        </div>
      </div>
    </section>
  )
}

export default AboutUs
