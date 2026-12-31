import { experience, internships } from '../data/portfolioData'

export function ExperienceSection() {
  const jobs = [...experience, ...internships]
  return (
    <section id="experience" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">Professional Journey</p>
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          {jobs.map((job) => (
            <article className="job" key={`${job.role}-${job.period}`}>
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
          ))}
        </div>
      </div>
    </section>
  )
}
