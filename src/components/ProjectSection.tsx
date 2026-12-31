import { useState } from 'react'
import { projects } from '../data/portfolioData'

interface ProjectSectionProps {
  onCopy: (text: string, label: string) => void
}

const points = [
  {
    title: 'Laravel-style API',
    desc: 'A familiar, expressive query builder and model layer for TypeScript developers coming from Laravel.',
  },
  {
    title: 'Native morphTo relations',
    desc: 'Polymorphic relations out of the box — one relation that maps to many models, with eager loading.',
  },
  {
    title: 'Migrations & transactions',
    desc: 'Schema migrations and ACID transactions built in, plus an Artisan-style CLI for day-to-day work.',
  },
]

export function ProjectSection({ onCopy }: ProjectSectionProps) {
  const project = projects[0]
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.installCommand)
      setCopied(true)
      onCopy(project.installCommand, 'Install command copied')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      onCopy('', 'Could not copy — copy it manually')
    }
  }

  return (
    <section id="project" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">Open Source</p>
          <h2>Featured Project</h2>
        </div>
        <div className="feature">
          <div className="feature-info">
            <div className="badges">
              <span className="badge">● npm v{project.fallbackVersion}</span>
              <span className="badge">SQL + MongoDB</span>
              <span className="badge">TypeScript</span>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="install">
              <code>$ {project.installCommand}</code>
              <button className="copy-btn" type="button" onClick={handleCopy}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <div className="feature-links">
              {project.links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="code-win">
            <div className="code-bar">
              <i />
              <i />
              <i />
              <span>RoleAssignment.ts — relationship example</span>
            </div>
            <pre>
              <code>{project.codePreview}</code>
            </pre>
          </div>
          <div className="feature-points">
            <p className="points-label">Inside the ORM</p>
            <div className="points-grid">
              {points.map((point) => (
                <div key={point.title}>
                  <b>{point.title}</b>
                  <span>{point.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
