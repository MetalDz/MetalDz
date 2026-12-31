import { skills, languages } from '../data/portfolioData'

export function SkillsSection() {
  return (
    <section id="skills" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">Capabilities</p>
          <h2>Technical Skills</h2>
        </div>
        <div className="skills-grid">
          {skills.map((category, i) => (
            <article className="skill-card" key={category.name}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{category.name}</h3>
              <div className="tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="langs">
          {languages.map((language) => (
            <div className="lang" key={language.name}>
              <b>{language.name}</b>
              <span>{language.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
