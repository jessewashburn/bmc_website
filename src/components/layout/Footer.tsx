/**
 * Footer Component - Site Footer with Business Information
 * 
 * Features:
 * - Simple, professional design
 * - Copyright notice with business span (1975-2025)
 * - Consistent brand colors and typography
 * - Centered layout for balanced appearance
 * 
 * Content:
 * - 50-year business heritage display
 * - Legal copyright information
 * - Professional presentation
 * 
 * Design:
 * - Burgundy background matching header
 * - Gold text for brand consistency
 * - EB Garamond font for elegance
 * - Minimal, clean layout
 */

'use client'

const Footer = () => {
  return (
    <footer className="py-8 text-center text-white" style={{ backgroundColor: '#4d1320' }}>
      <div className="container-custom">
        <p 
          className="text-sm"
          style={{ 
            fontFamily: 'EB Garamond, Times New Roman, serif',
            color: '#D4AF37'
          }}
        >
          © 1975-2025 Baltimore Metal Crafters
        </p>
      </div>
    </footer>
  )
}

export default Footer
