import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Baltimore Metal Crafters | Waverly, MD | 410-235-5706',
  description: 'Metal Crafting Shop Located in Waverly, MD. Since 1975 providing quality restoration and repair services. Specializing in brass, silver, copper, and iron restoration.',
  keywords: ['metal restoration', 'Baltimore', 'brass restoration', 'silver restoration', 'copper restoration', 'iron restoration', 'metal crafters', 'Waverly MD', 'polishing', 'lacquering', 'plating', 'lamp rewiring'],
  authors: [{ name: 'Baltimore Metal Crafters' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Baltimore Metal Crafters - Metal Restoration Since 1975',
    description: 'Metal Crafting Shop Located in Waverly, MD. Since 1975 providing quality restoration and repair services.',
    url: 'https://baltimoremetalcrafters.com',
    siteName: 'Baltimore Metal Crafters',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Baltimore Metal Crafters - Professional Metal Restoration',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Baltimore Metal Crafters - Metal Restoration Since 1975',
    description: 'Metal Crafting Shop Located in Waverly, MD. Since 1975 providing quality restoration and repair services.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
