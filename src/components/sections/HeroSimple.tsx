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
