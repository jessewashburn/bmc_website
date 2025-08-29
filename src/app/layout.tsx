/**
 * Root Layout - Application Configuration & SEO
 * 
 * This file configures the entire Next.js application including:
 * - SEO metadata for search engine optimization
 * - Social media open graph tags
 * - Global styles and fonts
 * - HTML document structure
 * 
 * SEO Strategy:
 * - Optimized for local Baltimore metal restoration searches
 * - Comprehensive keyword targeting
 * - Professional business presentation
 * - Contact information in title for local SEO
 * 
 * Performance:
 * - Modern font loading with Tailwind CSS
 * - Optimized viewport settings
 * - Proper meta tags for all devices
 */

import type { Metadata, Viewport } from 'next'
import { Playfair_Display, EB_Garamond } from 'next/font/google'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-eb-garamond',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

/**
 * SEO Metadata Configuration
 * Optimized for local search and metal restoration keywords
 */

export const metadata: Metadata = {
  metadataBase: new URL('https://baltimoremetalcrafters.com'),
  title: 'Baltimore Metal Crafters | Metal Polishing, Restoration & Custom Fabrication | Waverly, MD | (410) 235-5706',
  description: 'Expert metal polishing, restoration & custom fabrication services in Baltimore since 1975. Specializing in brass polishing, silver polishing, copper polishing, custom metalwork & antique restoration. Family-owned with 50+ years experience.',
  keywords: [
    // Primary polishing services (high-value keywords)
    'metal polishing Baltimore', 'brass polishing Maryland', 'silver polishing Baltimore', 'copper polishing MD',
    'professional metal polishing', 'antique polishing services', 'chandelier polishing Baltimore',
    'lamp polishing Maryland', 'candelabra polishing Baltimore', 'silver flatware polishing',
    
    // Metal fabrication services
    'metal fabrication Baltimore', 'custom metal fabrication Maryland', 'brass fabrication Baltimore',
    'architectural metal fabrication', 'custom metalwork Baltimore', 'metal fabrication services MD',
    'decorative metal fabrication', 'restoration fabrication Baltimore', 'custom brass fabrication',
    'iron fabrication Maryland', 'copper fabrication Baltimore', 'metal repair fabrication',
    
    // Specific polishing techniques
    'brass polishing and lacquering', 'silver polishing and restoration', 'copper polishing services',
    'fireplace equipment polishing', 'architectural hardware polishing', 'church equipment polishing',
    
    // General restoration services
    'metal restoration Baltimore', 'brass restoration Maryland', 'silver restoration Baltimore', 'copper restoration MD',
    'iron restoration Waverly', 'lacquering services Maryland', 'metal plating Baltimore',
    
    // Local SEO
    'Baltimore Metal Crafters', 'Waverly MD metal restoration', 'Baltimore County metal repair',
    'local metal restoration', 'antique restoration Baltimore', 'lamp rewiring Maryland',
    
    // Long-tail polishing keywords
    'professional brass polishing near me', 'silver polishing services Baltimore',
    'antique chandelier polishing Maryland', 'candlestick polishing Baltimore',
    'metal polishing and lacquering services', 'brass polishing experts Baltimore',
    
    // Fabrication long-tail keywords
    'custom metal fabrication near me', 'architectural hardware fabrication Baltimore',
    'restoration parts fabrication Maryland', 'custom brass hardware fabrication',
    'metal fabrication and restoration Baltimore', 'antique reproduction fabrication',
    
    // Service combinations
    'polishing lacquering plating Baltimore', 'metal polishing restoration Maryland',
    'brass silver copper polishing', 'antique metal polishing Baltimore',
    'fabrication restoration polishing Baltimore', 'custom metalwork and restoration',
    
    // Legacy & expertise keywords
    'family owned metal restoration', 'metal restoration since 1975', 'experienced metal polishing',
    'professional antique restoration Baltimore', '50 years metal restoration experience',
    'custom metal fabrication since 1975', 'experienced metal fabrication Baltimore'
  ],
  authors: [{ name: 'Baltimore Metal Crafters' }],
  robots: 'index, follow',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Baltimore Metal Crafters - Metal Polishing, Restoration & Custom Fabrication Since 1975',
    description: 'Expert metal polishing, restoration & custom fabrication services in Baltimore since 1975. Specializing in brass polishing, silver polishing, custom metalwork & antique restoration with 50+ years expertise.',
    url: 'https://baltimoremetalcrafters.com',
    siteName: 'Baltimore Metal Crafters',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Baltimore Metal Crafters - Professional Metal Restoration Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Baltimore Metal Crafters - Metal Polishing, Restoration & Custom Fabrication Since 1975',
    description: 'Expert metal polishing, restoration & custom fabrication services in Baltimore since 1975. Specializing in brass polishing, silver polishing, custom metalwork & antique restoration.',
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Baltimore Metal Crafters",
    "description": "Professional metal restoration, polishing, and custom fabrication services specializing in brass, silver, copper, and iron restoration since 1975.",
    "url": "https://baltimoremetalcrafters.com",
    "telephone": "+1-410-235-5706",
    "email": "baltimoremetalcrafters@verizon.net",
    "foundingDate": "1975",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2818 Loch Raven Road",
      "addressLocality": "Waverly",
      "addressRegion": "MD",
      "postalCode": "21218",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "39.3219",
      "longitude": "-76.5934"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Baltimore",
        "sameAs": "https://en.wikipedia.org/wiki/Baltimore"
      },
      {
        "@type": "State",
        "name": "Maryland",
        "sameAs": "https://en.wikipedia.org/wiki/Maryland"
      }
    ],
    "serviceType": [
      "Metal Restoration",
      "Metal Polishing",
      "Custom Metal Fabrication",
      "Brass Polishing", 
      "Silver Polishing",
      "Copper Polishing",
      "Brass Restoration", 
      "Silver Restoration",
      "Copper Restoration",
      "Iron Restoration",
      "Metal Lacquering",
      "Metal Plating",
      "Custom Metalwork",
      "Architectural Metal Fabrication",
      "Restoration Fabrication",
      "Custom Brass Fabrication",
      "Decorative Metal Fabrication",
      "Chandelier Polishing",
      "Lamp Polishing",
      "Antique Polishing",
      "Candelabra Polishing",
      "Silver Flatware Polishing",
      "Fireplace Equipment Polishing",
      "Lamp Rewiring",
      "Dent Removal",
      "Metal Repair Fabrication"
    ],
    "priceRange": "$$",
    "paymentAccepted": ["Cash", "Check", "Credit Card"],
    "openingHours": ["Mo-Fr 09:00-16:00", "Sa 10:00-14:00"],
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61576202851390",
      "https://www.instagram.com/baltimoremetalcrafters/"
    ]
  }

  return (
    <html lang="en" className={`${playfairDisplay.variable} ${ebGaramond.variable}`}>
      <head>
        <link rel="canonical" href="https://baltimoremetalcrafters.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-eb-garamond">
        {children}
      </body>
    </html>
  )
}
