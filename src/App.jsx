import Navbar from "./components/layouts/Navbar"
import Footer from "./components/layouts/Footer"
import Hero from "./components/sections/Hero"
import StorySection from "./components/sections/StorySections"
import ProgressSection from "./components/sections/ProgressSection"
import ServicesSection from "./components/sections/ServicesSection"
import TestimonialsSection from "./components/sections/TestimonalSection"

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />

     <main>
      <Hero/>
      <StorySection />
      <ProgressSection />
      <ServicesSection/>
      <TestimonialsSection/>
     </main>

      <Footer />
    </div>
  )
}

export default App