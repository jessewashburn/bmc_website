'use client'

import Image from 'next/image'

const Hero = () => {
  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/BMC-Background.jpg"
          alt="Baltimore Metal Crafters restored metalwork"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  )
}

export default Hero

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-8 border border-white/20"
          >
            <span className="text-sm font-medium">Serving Baltimore Since 1975</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="heading-1 mb-6"
          >
            Baltimore <span className="metallic-gradient">Metal Crafters</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="body-large mb-8 text-neutral-200 max-w-2xl mx-auto"
          >
            Metal Crafting Shop Located in Waverly, MD. Since 1975 Baltimore Metal Crafters has been providing quality restoration and repair services to the greater Baltimore metropolitan area.
          </motion.p>

          {/* Service Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-10 text-sm font-medium"
          >
            {['Polishing', 'Lacquering', 'Plating', 'Lamp Rewiring & Repair'].map((service, index) => (
              <span key={index} className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                {service}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="#contact"
              className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Get Free Quote</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              href="tel:+14102355706"
              className="btn-outline inline-flex items-center space-x-2 text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-neutral-900"
            >
              <FiPhone className="w-5 h-5" />
              <span>(410) 235-5706</span>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 pt-8 border-t border-white/20"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">1975</div>
                <div className="text-sm text-neutral-300">Established</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">Waverly</div>
                <div className="text-sm text-neutral-300">MD Location</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">Quality</div>
                <div className="text-sm text-neutral-300">Restoration</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">Family</div>
                <div className="text-sm text-neutral-300">Owned</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
