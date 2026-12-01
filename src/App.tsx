import { useState } from 'react'
import { personalInfo } from './data/portfolioData'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectSection } from './components/ProjectSection'
import { SkillsSection } from './components/SkillsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { EducationSection } from './components/EducationSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { CursorWaveCanvas } from './components/CursorWaveCanvas'

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      
      <div className="min-h-screen bg-white text-charcoal transition-colors duration-200 dark:bg-charcoal dark:text-white">
        <Header name={personalInfo.name.toUpperCase()} theme={theme} setTheme={setTheme} />
        <main className="mx-auto flex max-w-site flex-col gap-16 px-6 py-12 sm:py-16">
          <Hero />
          <ProjectSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  )
}