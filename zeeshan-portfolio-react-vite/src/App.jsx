import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { showcases, person } from './data'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionHeading from './components/SectionHeading'
import Showcase from './components/Showcase'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { About, Education, Skills, Experience, Scope, Company } from './components/Sections'

export default function App() {
  const [top, setTop] = useState(false)
  useEffect(() => {
    const f = () => setTop(window.scrollY > 700)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <section id="gallery" className="sec dark">
          <div className="wrap">
            <SectionHeading light title="Featured Project Gallery" intro="Drawings, finishes and renders from my Lahore residential work. Select any image to enlarge it." />
            {showcases.map((s) => <Showcase key={s.id} data={s} />)}
          </div>
        </section>
        <Scope />
        <Company />
        <Contact />
      </main>
      <footer className="foot">
        <div className="wrap">
          <span>© 2026 {person.name} · Civil Engineering Portfolio</span>
          <span>{person.location} · <a href={`mailto:${person.email}`}>{person.email}</a></span>
        </div>
      </footer>
      <button className={`totop ${top ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /></button>
    </>
  )
}
