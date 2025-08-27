'use client'

import Image from 'next/image'

const Hero = () => {
  return (
    <section id="home" className="relative h-screen overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/BMCBackground.jpg"
          alt="Baltimore Metal Crafters restored metalwork"
          fill
          className="object-cover md:object-contain"
          priority
        />
      </div>
    </section>
  )
}

export default Hero
