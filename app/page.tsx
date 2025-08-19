import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ProductCategories from "@/components/product-categories"
import ProductShowcase from "@/components/product-showcase"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ProductCategories />
      {/* <ProductShowcase /> */}
      <Footer />
    </div>
  )
}
