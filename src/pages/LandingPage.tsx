import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Products from "../components/Products"
import HowItWorks from "../components/HowItWorks"
import CTA from "../components/CTA"
import Footer from "../components/Footer"

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#062B2B]">
      <Navbar />
      <Hero />
      <Products />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  )
}

export default LandingPage