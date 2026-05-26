import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import GallerySection from "./components/GallerySection"
import AboutSection from "./components/AboutSection"
import ContactSection from "./components/ContactSection"
import Footer from "./components/Footer"
import useActiveSection from "./hooks/useActiveSection"

function App() {
  const activeSection = useActiveSection([
    "hero",
    "gallery",
    "about",
    "contact",
  ])

  return (
    <main>
      <Navbar activeSection={activeSection} />
      <HeroSection />
      <GallerySection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

export default App
