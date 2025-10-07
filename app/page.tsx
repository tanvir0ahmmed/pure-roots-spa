"use client"
import Navbar from "@/components/navbar"
import HeroCarousel from "@/components/hero-carousel"
import ProductSection from "@/components/product-section"
import StorySection from "@/components/story-section"
import AboutSection from "@/components/about-section"
import ProjectSection from "@/components/project-section"
import BlogSection from "@/components/blog-section"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroCarousel />
      <ProductSection />
      <StorySection />
      <AboutSection />
      <ProjectSection />
      <BlogSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
