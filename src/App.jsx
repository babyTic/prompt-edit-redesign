import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Divider from './components/Divider'
import GrocerySection from './components/GrocerySection'
import BeforeAfter from './components/BeforeAfter'
import ToolLogos from './components/ToolLogos'
import ToolCategories from './components/ToolCategories'
import Gallery from './components/Gallery'
import Tutorials from './components/Tutorials'
import Pricing from './components/Pricing'
import TemplatesLibrary from './components/TemplatesLibrary'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import PaymentBadges from './components/PaymentBadges'
import FooterCTA from './components/FooterCTA'

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    /* Orbes supprimés — fond crème suffit */
    <div className="relative min-h-screen bg-cream-100">
      <Navbar />
      <Hero />
      <Divider />
      <GrocerySection />
      <Divider />
      <BeforeAfter />
      <Divider />
      <ToolLogos />
      <Divider />
      <ToolCategories />
      <Divider />
      <Gallery />
      <Divider />
      <Tutorials />
      <Divider />
      <Pricing />
      <Divider />
      <TemplatesLibrary />
      <Divider />
      <Testimonials />
      <Divider />
      <FAQ />
      <Divider />
      <PaymentBadges />
      <Divider />
      <FooterCTA />
    </div>
  )
}