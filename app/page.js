import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Specialists from '@/components/Specialists'
import Gallery from '@/components/Gallery'
import Booking from '@/components/Booking'
import Contact from '@/components/Contact'
import { business } from '@/lib/content'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: business.name,
  telephone: business.phone,
  email: business.email,
  address: { '@type': 'PostalAddress', addressLocality: 'თბილისი', addressCountry: 'GE' },
  openingHours: ['Mo-Sa 10:00-21:00', 'Su 11:00-18:00'],
  priceRange: '₾₾',
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
        მთავარ შიგთავსზე გადასვლა
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Specialists />
        <Gallery />
        <Booking />
      </main>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
