import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { AboutSection } from "@/components/about-section"
import { PortfolioGallery } from "@/components/portfolio-gallery"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <FeaturedProjects />
      <TestimonialsSection />
        <PortfolioGallery />
      <AboutSection />          
      <ContactSection />
      <Footer />
    </main>
  )
}
