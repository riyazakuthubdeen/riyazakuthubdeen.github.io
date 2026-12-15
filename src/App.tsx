import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Loader } from './components/Loader'
import { CommandPalette } from './components/CommandPalette'
import { Cursor, Marquee, ScrollProgress } from './components/Interactive'
import { initSmoothScroll } from './components/smooth'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Process } from './sections/Process'
import { Experience } from './sections/Experience'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Education } from './sections/Education'
import { Highlights } from './sections/Highlights'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

const marquee = ['Business Analysis', 'Requirements Validation', 'Root-Cause Analysis', 'User Research', 'Business Intelligence', 'SQL', 'Python', 'Power BI', 'Product']

export default function App() {
  useEffect(() => initSmoothScroll(), [])
  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <ScrollProgress />
      <Cursor />
      <CommandPalette />
      <a href="#about" className="sr-only z-[110] rounded-full bg-signal px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee items={marquee} />
        <About />
        <Process />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Highlights />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
