import { useState } from 'react'
import { ArchitectureScene } from './ArchitectureScene'
import { personalInfo, summary, languages, heroLayers } from '../data/portfolioData'



interface HeroProps {
  reduced: boolean
}

export function Hero({ reduced }: HeroProps) {
  const [selectedLayer, setSelectedLayer] = useState(0)
  const [tourRunning, setTourRunning] = useState(!reduced)
  const [tourDone, setTourDone] = useState(false)

  const layer = heroLayers[selectedLayer]

  const handleSelectLayer = (index: number) => {
    setSelectedLayer(index)
    setTourRunning(false)
  }

  const handleTourClick = () => {
    if (!tourRunning && tourDone) {
      setTourDone(false)
      setSelectedLayer(0)
    }
    setTourRunning((current) => !current)
  }

  const tourLabel = reduced
    ? 'Tour off · reduced motion'
    : tourRunning
      ? '❚❚ Pause tour'
      : tourDone
        ? '▶ Replay tour'
        : '▶ Resume tour'

  return (
    <header className="hero" id="top">
      <div className="hero-grid-bg" />
      <div className="hero-in">
        <div className="hero-copy">
          <span className="avail">
            <span className="dot" />
            {personalInfo.availability}
          </span>
          <h1>
            {personalInfo.name.split(' ')[0]}
            <span className="surname">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="hero-role">{personalInfo.title}</p>
          <p className="hero-bio">{summary}</p>
          <div className="hero-ctas">
            <a className="btn btn-gold" href="#contact">
              Contact Me
            </a>
            <a className="btn btn-ghost" href="#project">
              Explore Featured Project
            </a>
            <a className="btn btn-ghost" href={personalInfo.github} target="_blank" rel="noopener">
              GitHub ↗
            </a>
          </div>
          <div className="hero-facts">
            <div className="fact">
              <b>{personalInfo.based_in.split(',')[0]}</b>
              <span>Based in · Relocation &amp; visa sponsorship</span>
            </div>
            <div className="fact">
              <b>{languages.length} Languages</b>
              <span>{languages.map((language) => language.name).join(' · ')}</span>
            </div>
            <div className="fact">
              <b>Open Source</b>
              <span>Creator &amp; lead maintainer</span>
            </div>
          </div>
        </div>
        <div className="hero-stack-col" id="stackCol">
          <div className="tour-row">
            <div className="layer-dots" role="group" aria-label="Architecture layers, bottom to top">
              {heroLayers.map((l, i) => (
                <button
                  key={l.tag}
                  type="button"
                  className={i === selectedLayer ? 'on' : ''}
                  title={l.title}
                  aria-label={`Layer ${i + 1} of 5: ${l.title}`}
                  aria-pressed={i === selectedLayer}
                  onClick={() => handleSelectLayer(i)}
                >
                  {l.tag}
                </button>
              ))}
            </div>
            <button
              className="pause-btn"
              type="button"
              aria-pressed={tourRunning ? 'false' : 'true'}
              disabled={reduced}
              onClick={handleTourClick}
            >
              {tourLabel}
            </button>
          </div>
          <div className="scene-slot" id="sceneSlot">
            <div className="scene-fallback" aria-hidden="true">
              {heroLayers
                .slice()
                .reverse()
                .map((l) => (
                  <div key={l.tag}>
                    <b>
                      {String(heroLayers.indexOf(l) + 1).padStart(2, '0')} · {l.title}
                    </b>
                    <span>{l.sub}</span>
                  </div>
                ))}
            </div>
            <ArchitectureScene
              layers={heroLayers}
              selectedLayer={selectedLayer}
              onSelectLayer={handleSelectLayer}
              reduced={reduced}
            />
          </div>
          <div className="scene-caption">
            <p className="story">
              The complete stack, layer by layer — <b>I work on each layer on its own</b>, and together they form one
              product, from the database to the screen. Tap a plate, or follow the tour from the foundation to the
              product.
            </p>
            <div className="layer-now">
              <p className="sr-only" aria-live="polite">
                Layer {selectedLayer + 1} of 5: {layer.title}. {layer.desc}
              </p>
              <p className="layer-eyebrow">
                Layer {selectedLayer + 1} of 5 · {layer.role}
              </p>
              <h2 tabIndex={-1}>{layer.title}</h2>
              <span className="does">{layer.desc}</span>
              <div className="layer-field">
                <h3>Technologies</h3>
                <div className="layer-tech">
                  {layer.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="layer-field">
                <h3>Concrete output</h3>
                <p className="layer-output">{layer.output}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
