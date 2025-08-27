'use client'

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
          className="text-4xl md:text-5xl lg:text-6xl font-normal mb-4"
          style={{ 
            fontFamily: 'Playfair Display, Georgia, serif',
            color: '#D4AF37' // Gold color
          }}
        >
          {title}
        </h2>
        <p 
          className="text-lg md:text-xl font-medium tracking-wider"
          style={{ 
            fontFamily: 'EB Garamond, Times New Roman, serif',
            color: '#D4AF37' // Gold color
          }}
        >
          {subtitle}
        </p>
      </div>
      
      {/* Bottom Triangle */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
        <div 
          className="w-0 h-0"
          style={{
            borderLeft: '20px solid transparent',
            borderRight: '20px solid transparent',
            borderTop: '20px solid #4d1320' // Same as primary-600
          }}
        />
      </div>
    </div>
  )
}

export default SectionBanner
