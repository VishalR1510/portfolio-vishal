import './App.css'
import { Navbar } from './components/navigation/Navbar'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { BackToTop, ScrollProgress } from './components/ui/GlobalUI'
import { CustomCursor } from './components/ui/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { SelectedWork } from './sections/SelectedWork'
import { EngineeringNotes } from './sections/EngineeringNotes'
import { Capabilities } from './sections/Capabilities'
import { Experience } from './sections/Experience'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { useMotion } from './hooks/useMotion'

function App() {
  useMotion()
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <EngineeringNotes />
        <Capabilities />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
