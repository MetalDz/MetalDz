import { education } from '../data/portfolioData'

export function EducationSection() {
  return (
    <section id="education" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">Academic Background</p>
          <h2>Education &amp; Certifications</h2>
        </div>
        <div className="edu-grid">
          {education.map((item) => (
            <article className="edu" key={item.degree}>
              <p className="when">{item.period}</p>
              <h3>{item.degree}</h3>
              <p>{item.school}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
