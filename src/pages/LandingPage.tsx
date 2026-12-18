import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Products from "../components/Products"
import HowItWorks from "../components/HowItWorks"

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#062B2B]">
      <Navbar />
      <Hero />
      <Products />
      <HowItWorks />
    </div>
  )
}

export default LandingPage