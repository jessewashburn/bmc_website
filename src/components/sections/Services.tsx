'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiArrowRight } from 'react-icons/fi'

const Services = () => {
  const services = [
    {
      title: 'Polishing',
      description: 'Professional metal polishing services to restore the original shine and luster to your brass, silver, copper, and other metal pieces.',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Brass Polishing', 'Silver Polishing', 'Copper Polishing', 'Protective Coating']
    },
    {
      title: 'Lacquering',
      description: 'Application of protective lacquer coatings to preserve the finish and prevent tarnishing on your restored metal pieces.',
      image: 'https://images.unsplash.com/photo-1608571605393-c7b5ed2c0019?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Clear Lacquer', 'Protective Coating', 'Tarnish Prevention', 'Long-lasting Finish']
    },
    {
      title: 'Plating',
      description: 'Expert metal plating services including gold, silver, and nickel plating to restore or enhance your metal items.',
      image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Gold Plating', 'Silver Plating', 'Nickel Plating', 'Re-plating Services']
    },
    {
      title: 'Lamp Rewiring & Repair',
      description: 'Complete lamp restoration including rewiring, socket replacement, and electrical safety updates for antique and vintage lamps.',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Electrical Rewiring', 'Socket Replacement', 'Safety Updates', 'Restoration']
    },
    {
      title: 'Faux Finishing and Patinas',
      description: 'Custom patina application and faux finishing techniques to achieve authentic aged looks or unique decorative effects.',
      image: 'https://images.unsplash.com/photo-1609205264109-4fa3e7c38c40?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Custom Patina', 'Aged Effects', 'Color Matching', 'Artistic Finishes']
    },
    {
      title: 'Dent Removal',
      description: 'Skilled dent removal and metalworking to restore the original shape and form of damaged metal pieces.',
      image: 'https://images.unsplash.com/photo-1581092795442-8cf6d3894c3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Dent Repair', 'Shape Restoration', 'Metalworking', 'Damage Repair']
    },
    {
      title: 'Fabrication',
      description: 'Custom metal fabrication services for creating new pieces or replacing missing components of existing items.',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Custom Fabrication', 'Component Replacement', 'New Pieces', 'Restoration Parts']
    },
    {
      title: 'Custom Work',
      description: 'Specialized custom metalwork projects tailored to your specific needs and requirements.',
      image: 'https://images.unsplash.com/photo-1609205264109-4fa3e7c38c40?ixlib=rb-4.0.3&auto=format&fit=crop&w=869&q=80',
      features: ['Custom Projects', 'Unique Designs', 'Specialized Work', 'Consultation']
    }
  ]

  const processSteps = [
    {
      number: '01',
      title: 'Consultation & Assessment',
      description: 'We examine your piece and provide a detailed assessment of the restoration needed and timeline.'
    },
    {
      number: '02',
      title: 'Professional Restoration',
      description: 'Our skilled craftsmen use proven techniques and quality materials to restore your metal items.'
    },
    {
      number: '03',
      title: 'Quality Inspection',
      description: 'Every piece undergoes thorough quality control to ensure it meets our high standards.'
    },
    {
      number: '04',
      title: 'Protective Finishing',
      description: 'We apply appropriate protective coatings to help preserve your restored pieces for years to come.'
    }
  ]

  return (
    <section id="services" className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-lg">Our Services</span>
          <h2 className="heading-2 mt-2 mb-6">
            What We <span className="metallic-gradient">Specialize</span> In
          </h2>
          <p className="body-large max-w-3xl mx-auto">
            The main metal crafting services we specialize in. Listed below are the main services we offer to our customers. Our metal crafting services range from plating metals such as gold, silver, and nickel, all the way to rewiring lamps and restoring your antiques.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent" />
              </div>
              
              <div className="p-6">
                <h3 className="font-serif font-semibold text-xl mb-3 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-neutral-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-neutral-700">
                      <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="#contact" 
                  className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors group"
                >
                  Learn More
                  <FiArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
        >
          <div className="text-center mb-12">
            <h3 className="heading-3 mb-4">Our Restoration Process</h3>
            <p className="body-large max-w-2xl mx-auto">
              Every restoration project follows our proven four-step process to ensure exceptional results and your complete satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                {/* Step Number */}
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.number}
                </div>
                
                {/* Connector Line (except for last item) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-200 transform translate-x-8" />
                )}
                
                <h4 className="font-semibold text-lg mb-3">{step.title}</h4>
                <p className="text-neutral-600 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#contact" className="btn-primary">
              Start Your Restoration Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
