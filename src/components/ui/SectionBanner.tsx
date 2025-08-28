/**
 * SectionBanner Component - Page Section Headers
 * 
 * Consistent branding with elegant typography, burgundy background,
 * gold text, and decorative triangle element for visual separation.
 */

'use client'

import styles from '@/styles/components/SectionBanner.module.css'

const SectionBanner = ({ 
  id,
  title, 
  subtitle 
}: { 
  id?: string
  title: string
  subtitle: string 
}) => {
  return (
    <div 
      id={id}
      className="relative bg-primary-600 py-10 text-center" 
    >
      {/* Banner Content */}
      <div className="container-custom">
        <h2 
          className={`text-4xl md:text-5xl lg:text-6xl font-normal mb-4 ${styles.bannerTitle}`}
        >
          {title}
        </h2>
        <p 
          className={`text-lg md:text-xl font-medium tracking-wider ${styles.bannerSubtitle}`}
        >
          {subtitle}
        </p>
      </div>
      
      {/* Bottom Triangle */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
        <div 
          className={`w-0 h-0 ${styles.bottomTriangle}`}
        />
      </div>
    </div>
  )
}

export default SectionBanner
