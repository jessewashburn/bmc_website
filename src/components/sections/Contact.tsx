'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheck } from 'react-icons/fi'

// Form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  serviceType: z.string().min(1, 'Please select a service type'),
  projectDescription: z.string().min(10, 'Please provide more details about your project'),
  urgency: z.string(),
})

type ContactFormData = z.infer<typeof contactSchema>

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log('Form submitted:', data)
    setIsSubmitting(false)
    setIsSubmitted(true)
    reset()
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const serviceTypes = [
    'Polishing',
    'Lacquering', 
    'Plating',
    'Lamp Rewiring & Repair',
    'Faux Finishing and Patinas',
    'Dent Removal',
    'Fabrication',
    'Custom Work',
    'Other'
  ]

  const contactInfo = [
    {
      icon: FiPhone,
      title: 'Call Us',
      details: ['(410) 235-5706', 'Call for immediate assistance'],
      action: 'tel:+14102355706'
    },
    {
      icon: FiMail,
      title: 'Email Us',
      details: ['baltimoremetalcrafters@verizon.net', 'We respond within 24 hours'],
      action: 'mailto:baltimoremetalcrafters@verizon.net'
    },
    {
      icon: FiMapPin,
      title: 'Our Workshop',
      details: ['2818 Loch Raven Road (Waverly)', 'Baltimore, MD 21218'],
      action: null
    },
    {
      icon: FiMapPin,
      title: 'Pickup Location',
      details: ['Butler, Maryland', '(Call to Make Arrangements)'],
      action: null
    }
  ]

  return (
    <section id="contact" className="section-padding bg-neutral-900 text-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 font-semibold text-lg">Contact Us</span>
          <h2 className="heading-2 mt-2 mb-6">
            Get In Touch <span className="metallic-gradient">With Us</span>
          </h2>
          <p className="body-large max-w-3xl mx-auto text-neutral-300">
            Feel free to contact us by any methods listed below, or simply fill out the form and we will get back to you as soon as possible. Let's start a project together!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white text-neutral-900 rounded-2xl p-8"
          >
            <h3 className="heading-3 mb-6">Request a Free Quote</h3>
            
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg mb-6 flex items-center"
              >
                <FiCheck className="w-5 h-5 mr-2" />
                <span>Thank you! We'll contact you within 24 hours.</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                      errors.name ? 'border-red-300' : 'border-neutral-300'
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                      errors.email ? 'border-red-300' : 'border-neutral-300'
                    }`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Phone and Service Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    id="phone"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                      errors.phone ? 'border-red-300' : 'border-neutral-300'
                    }`}
                    placeholder="(123) 456-7890"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="serviceType" className="block text-sm font-medium mb-2">
                    Service Needed *
                  </label>
                  <select
                    {...register('serviceType')}
                    id="serviceType"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                      errors.serviceType ? 'border-red-300' : 'border-neutral-300'
                    }`}
                  >
                    <option value="">Select a service</option>
                    {serviceTypes.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1 text-sm text-red-600">{errors.serviceType.message}</p>
                  )}
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label htmlFor="urgency" className="block text-sm font-medium mb-2">
                  Project Timeline
                </label>
                <select
                  {...register('urgency')}
                  id="urgency"
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                >
                  <option value="">Select timeline preference</option>
                  <option value="asap">ASAP / Emergency</option>
                  <option value="within-week">Within a week</option>
                  <option value="within-month">Within a month</option>
                  <option value="flexible">Flexible timing</option>
                </select>
              </div>

              {/* Project Description */}
              <div>
                <label htmlFor="projectDescription" className="block text-sm font-medium mb-2">
                  Project Description *
                </label>
                <textarea
                  {...register('projectDescription')}
                  id="projectDescription"
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-vertical ${
                    errors.projectDescription ? 'border-red-300' : 'border-neutral-300'
                  }`}
                  placeholder="Please describe your metal restoration project, including the type of metal, condition, and any specific requirements..."
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-sm text-red-600">{errors.projectDescription.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-primary-600 text-white py-4 px-6 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="heading-3 mb-6">Contact Information</h3>
              <p className="text-neutral-300 mb-8 leading-relaxed">
                Get in touch with Baltimore's premier metal restoration specialists. We're here to answer 
                your questions and provide expert guidance for your restoration project.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{info.title}</h4>
                    {info.action ? (
                      <a
                        href={info.action}
                        className="text-primary-400 hover:text-primary-300 transition-colors"
                      >
                        <div className="text-primary-400">{info.details[0]}</div>
                        <div className="text-sm text-neutral-400">{info.details[1]}</div>
                      </a>
                    ) : (
                      <div>
                        <div className="text-neutral-200">{info.details[0]}</div>
                        <div className="text-sm text-neutral-400">{info.details[1]}</div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Emergency Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-primary-600/10 border border-primary-600/20 rounded-lg p-6"
            >
              <h4 className="font-semibold text-lg mb-3 text-primary-400">Emergency Restoration</h4>
              <p className="text-neutral-300 mb-4">
                Need urgent restoration services? We offer emergency response for critical restoration projects.
              </p>
              <a
                href="tel:+14102355706"
                className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                <FiPhone className="w-4 h-4" />
                <span>Call (410) 235-5706</span>
              </a>
            </motion.div>

            {/* Service Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="bg-neutral-800 rounded-lg p-6"
            >
              <h4 className="font-semibold text-lg mb-3">Service Area</h4>
              <p className="text-neutral-300 mb-4">
                We proudly serve the entire Baltimore metropolitan area including:
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm text-neutral-400">
                <div>• Baltimore City</div>
                <div>• Baltimore County</div>
                <div>• Anne Arundel County</div>
                <div>• Howard County</div>
                <div>• Harford County</div>
                <div>• Carroll County</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
