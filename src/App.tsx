import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { LayersSection } from './components/LayersSection'
import { ProjectSection } from './components/ProjectSection'
import { SkillsSection } from './components/SkillsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { EducationSection } from './components/EducationSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme')
    return saved === 'light' ? 'light' : 'dark'
  })
  const [selectedLayer, setSelectedLayer] = useState(0)
  const [reduced, setReduced] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const handleCopy = (_text: string, label: string) => {
    setToast(label)
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="site">
        <Header theme={theme} setTheme={setTheme} />
        <main>
          <Hero reduced={reduced} />
          <Marquee />
          <LayersSection onSelectLayer={setSelectedLayer} />
          <ProjectSection onCopy={handleCopy} />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection onCopy={handleCopy} />
        </main>
        <Footer />
        <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
          {toast}
        </div>
      </div>
    </div>
  )
}
