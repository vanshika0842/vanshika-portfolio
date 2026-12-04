import { Cursor } from './components/ui/Cursor'
import { Loader } from './components/ui/Loader'
import { ParticleField } from './components/ui/ParticleField'
import { About } from './sections/About'
import { Achievements } from './sections/Achievements'
import { AIExplore } from './sections/AIExplore'
import { Architecture } from './sections/Architecture'
import { Backend } from './sections/Backend'
import { Contact } from './sections/Contact'
import { DeveloperProfile } from './sections/DeveloperProfile'
import { Education } from './sections/Education'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Navbar } from './sections/Navbar'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Loader />
      <ParticleField />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Architecture />
        <Backend />
        <AIExplore />
        <Achievements />
        <Education />
        <DeveloperProfile />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
