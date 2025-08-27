/**
 * Baltimore Metal Crafters - Main Home Page
 * 
 * This is the primary landing page for Baltimore Metal Crafters, a family-owned
 * metal restoration business operating since 1975. The page showcases their
 * services in brass, silver, copper, and iron restoration.
 * 
 * Page Structure:
 * - Header: Fixed navigation with contact info and social links
 * - Hero: Background image with company introduction
 * - About: Company history and core values
 * - Gallery: Before/after showcase of restoration work
 * - Services: Overview of restoration specialties
 * - Contact: Contact form and business information
 * - Footer: Copyright and business details
 */

import Header from '@/components/layout/Header'
import HeroSection from '@/components/sections/Home'
import SectionBanner from '@/components/ui/SectionBanner'
import AboutUs from '@/components/sections/AboutUs'
import OurWork from '@/components/sections/OurWork'
import OurServices from '@/components/sections/OurServices'
import ContactUs from '@/components/sections/ContactUs'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Fixed Navigation Header */}
      <Header />
      
      {/* Hero Section - Company Introduction */}
      <HeroSection />
      
      {/* About Section */}
      <SectionBanner 
        id="about-us"
        title="ABOUT OUR COMPANY"
        subtitle="WHO WE ARE. WHAT WE STAND FOR."
      />
      <AboutUs />
      
      {/* Gallery Section - Showcase Work */}
      <SectionBanner 
        id="our-work"
        title="OUR WORK"
        subtitle="WE LOVE WHAT WE DO."
      />
      <OurWork />
      
      {/* Services Section */}
      <SectionBanner 
        id="our-services"
        title="OUR SERVICES"
        subtitle="WHAT WE SPECIALIZE IN."
      />
      <OurServices />
      
      {/* Contact Section */}
      <SectionBanner 
        id="contact-us"
        title="CONTACT US"
        subtitle="GET IN TOUCH WITH US TODAY."
      />
      <ContactUs />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
