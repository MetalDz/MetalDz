import { useEffect, useRef } from 'react'
import { experience, internships } from '../data/portfolioData'

const startYear = (period: string) => {
  const match = period.match(/\d{4}/)
  return match ? Number(match[0]) : 0
}

export function ExperienceSection() {
  const jobs = [...experience, ...internships].sort((a, b) => startYear(a.period) - startYear(b.period))

  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const underRef = useRef<SVGPathElement>(null)
  const trackRef = useRef<SVGPathElement>(null)
  const fillRef = useRef<SVGPathElement>(null)
  const centerRef = useRef<SVGPathElement>(null)
  const stopRefs = useRef<Array<HTMLLIElement | null>>([])
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    const wrap = wrapRef.current
    const svg = svgRef.current
    const fillPath = fillRef.current
    if (!wrap || !svg || !fillPath) return

    const paths = [underRef.current, trackRef.current, fillPath, centerRef.current].filter(
      (p): p is SVGPathElement => p !== null,
    )
    const stops = stopRefs.current.filter((s): s is HTMLLIElement => s !== null)
    const nodes = nodeRefs.current.filter((n): n is HTMLSpanElement => n !== null)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let roadLength = 0
    let ticking = false

    const updateRoad = () => {
      ticking = false
      if (!roadLength) return
      if (reduced) {
        fillPath.style.strokeDashoffset = '0'
        stops.forEach((s) => s.classList.add('reached'))
        return
      }
      const rect = wrap.getBoundingClientRect()
      const focusY = window.innerHeight * 0.62
      const progress = Math.max(0, Math.min(1, (focusY - rect.top) / rect.height))
      fillPath.style.strokeDashoffset = String(roadLength * (1 - progress))
      nodes.forEach((n, i) => {
        const r = n.getBoundingClientRect()
        stops[i].classList.toggle('reached', r.top + r.height / 2 <= focusY)
      })
    }

    const buildRoad = () => {
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      if (!w || !h || !nodes.length) return
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      const wrapRect = wrap.getBoundingClientRect()
      const pts = nodes.map((n) => {
        const r = n.getBoundingClientRect()
        return {
          x: r.left - wrapRect.left + r.width / 2,
          y: r.top - wrapRect.top + r.height / 2,
        }
      })
      const all = [
        { x: pts[0].x, y: Math.max(24, pts[0].y - 150) },
        ...pts,
        { x: pts[pts.length - 1].x, y: Math.min(h - 24, pts[pts.length - 1].y + 150) },
      ]
      let d = `M ${all[0].x.toFixed(1)} ${all[0].y.toFixed(1)}`
      for (let i = 1; i < all.length; i++) {
        const a = all[i - 1]
        const b = all[i]
        const midY = (a.y + b.y) / 2
        d += ` C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      }
      paths.forEach((p) => p.setAttribute('d', d))
      roadLength = fillPath.getTotalLength()
      fillPath.style.strokeDasharray = String(roadLength)
      updateRoad()
    }

    const queueUpdate = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateRoad)
      }
    }

    buildRoad()
    window.addEventListener('scroll', queueUpdate, { passive: true })
    window.addEventListener('resize', buildRoad)
    window.addEventListener('load', buildRoad)

    let observer: ResizeObserver | undefined
    if ('ResizeObserver' in window) {
      let lastH = wrap.clientHeight
      let lastW = wrap.clientWidth
      observer = new ResizeObserver(() => {
        if (wrap.clientHeight !== lastH || wrap.clientWidth !== lastW) {
          lastH = wrap.clientHeight
          lastW = wrap.clientWidth
          buildRoad()
        }
      })
      observer.observe(wrap)
    }

    return () => {
      window.removeEventListener('scroll', queueUpdate)
      window.removeEventListener('resize', buildRoad)
      window.removeEventListener('load', buildRoad)
      observer?.disconnect()
    }
  }, [])

  return (
    <section id="experience" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">Professional Journey</p>
          <h2>Experience</h2>
          <p>
            Follow the road from 2014 to today — six stops ordered by start date, with several roles
            running in parallel along the way. The road turns gold as you travel it.
          </p>
        </div>
        <div className="snake-wrap" ref={wrapRef}>
          <svg className="snake-svg" ref={svgRef} aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="snakeGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8f722f" />
                <stop offset="0.55" stopColor="#c9a44c" />
                <stop offset="1" stopColor="#e6c87a" />
              </linearGradient>
            </defs>
            <path className="snake-under" ref={underRef} />
            <path className="snake-track" ref={trackRef} />
            <path className="snake-fill" ref={fillRef} />
            <path className="snake-center" ref={centerRef} />
          </svg>
          <ol className="snake-road">
            {jobs.map((job, i) => (
              <li
                className="snake-stop"
                key={`${job.role}-${job.period}`}
                ref={(el) => {
                  stopRefs.current[i] = el
                }}
              >
                <span
                  className="stop-node"
                  aria-hidden="true"
                  ref={(el) => {
                    nodeRefs.current[i] = el
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <article className="job-card">
                  <div className="job-meta">
                    <span>{job.period}</span>
                    <span className="type">{job.type}</span>
                  </div>
                  <h3>{job.role}</h3>
                  <p className="org">{job.company}</p>
                  <ul>
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
