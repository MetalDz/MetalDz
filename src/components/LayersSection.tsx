import { heroLayers } from '../data/portfolioData'

interface LayersSectionProps {
  onSelectLayer: (index: number) => void
}

export function LayersSection({ onSelectLayer }: LayersSectionProps) {
  const handleView = (index: number) => {
    onSelectLayer(index)
    document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="layers">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">The stack</p>
          <h2>Layers</h2>
          <p>
            Every product I ship is built on these five layers — each one is a discipline I work in on its own, and
            together they form the full stack.
          </p>
        </div>
        <div className="layer-rows">
          {heroLayers.map((layer, i) => (
            <article className="layer-row" key={layer.tag}>
              <div className="no">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <span className="tag">{layer.tag}</span>
                <h3>{layer.title}</h3>
                <p className="does">{layer.desc}</p>
              </div>
              <div className="tech-col">
                <h4>Technologies</h4>
                <div className="tags">
                  {layer.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="out-col">
                <h4>Concrete output</h4>
                <p className="out">{layer.output}</p>
                <button className="view3d" type="button" onClick={() => handleView(i)}>
                  View this layer in 3D
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
