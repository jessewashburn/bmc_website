/**
 * Home Component - Homepage Hero Section
 * 
 * Full-screen background image showcase with responsive display
 * and optimized loading for professional first impression.
 */

'use client'

import Image from 'next/image'

const Home = () => {
  return (
    <section id="home" className="relative h-screen overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/BMCBackground.jpg"
          alt="Baltimore Metal Crafters workshop showcasing professional brass, silver, and copper restoration services since 1975"
          fill
          className="object-cover md:object-contain"
          priority
        />
      </div>
    </section>
  )
}

export default Home
