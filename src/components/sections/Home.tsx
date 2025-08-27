/**
 * Home Component - Homepage Hero Section
 * 
 * Features:
 * - Full-screen background image showcase
 * - Responsive image display (cover on mobile, contain on desktop)
 * - High-quality background showcasing company work
 * - Black background for letterboxing effect on desktop
 * - Optimized loading with Next.js Image component
 * 
 * Design Strategy:
 * - Mobile: Image covers full screen for impact
 * - Desktop: Image maintains aspect ratio with black borders
 * - Priority loading for optimal performance
 * - Clean, minimal approach letting work speak for itself
 * 
 * Purpose:
 * - First impression for visitors
 * - Showcases quality of restoration work
 * - Professional, elegant presentation
 * - Sets tone for luxury craftsmanship brand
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
          alt="Baltimore Metal Crafters restored metalwork"
          fill
          className="object-cover md:object-contain"
          priority
        />
      </div>
    </section>
  )
}

export default Home
