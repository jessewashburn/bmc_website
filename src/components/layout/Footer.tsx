/**
 * Footer Component - Site Footer
 * 
 * Simple footer with business copyright information and brand styling.
 */

'use client'

import styles from '@/styles/components/Footer.module.css'

const Footer = () => {
  return (
    <footer className={`py-8 text-center text-white ${styles.footerBackground}`}>
      <div className="container-custom">
        <p 
          className={`text-sm ${styles.footerText}`}
        >
          © 1975-2025 Baltimore Metal Crafters
        </p>
      </div>
    </footer>
  )
}

export default Footer
