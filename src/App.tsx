import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Experience } from "./components/Experience"
import { Certificates } from "./components/Certificates"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"
import { Toaster } from "./components/ui/toaster"
import { GlobalAnimations } from "./components/GlobalAnimations"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black/30 selection:text-black font-sans relative">
      <GlobalAnimations />
      <main>
        <Hero />
        <hr className="w-full border-t-2 border-dashed border-red-600 relative z-10" />
        <Experience />
        <hr className="w-full border-t-2 border-dashed border-red-600 relative z-10" />
        <About />
        <hr className="w-full border-t-2 border-dashed border-red-600 relative z-10" />
        <Certificates />
        <hr className="w-full border-t-2 border-dashed border-red-600 relative z-10" />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}
