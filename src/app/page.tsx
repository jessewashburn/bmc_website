import Header from '@/components/layout/Header'
import HeroSimple from '@/components/sections/HeroSimple'
import SectionBanner from '@/components/ui/SectionBanner'
import About from '@/components/sections/About'
import Gallery from '@/components/sections/Gallery'
import ServicesSimple from '@/components/sections/ServicesSimple'
import ContactSimple from '@/components/sections/ContactSimple'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSimple />
      <SectionBanner 
        id="about"
        title="ABOUT OUR COMPANY"
        subtitle="WHO WE ARE. WHAT WE STAND FOR."
      />
      <About />
      <SectionBanner 
        id="gallery"
        title="OUR WORK"
        subtitle="WE LOVE WHAT WE DO."
      />
      <Gallery />
      <SectionBanner 
        id="services"
        title="OUR SERVICES"
        subtitle="WHAT WE SPECIALIZE IN."
      />
      <ServicesSimple />
      <SectionBanner 
        id="contact"
        title="CONTACT US"
        subtitle="GET IN TOUCH WITH US TODAY."
      />
      <ContactSimple />
      <Footer />
    </main>
  )
}
