import { languages, skills } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function SkillsSection() {
  return (
    <section>
      <SectionHeading eyebrow="Capabilities">Technical Skills</SectionHeading>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => (
          <article
            key={category.name}
            className="border border-stroke-accent bg-white p-5 transition-colors duration-200 hover:bg-fill dark:bg-[#414141] dark:hover:bg-[#373737]"
          >
            <h3 className="mb-4 font-poppins text-sm font-semibold uppercase leading-6 tracking-[0.06em] text-charcoal dark:text-white">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-stroke-light px-2.5 py-1.5 text-xs leading-5 text-text-weak dark:border-stroke-accent dark:text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 border border-stroke-accent bg-fill px-5 py-4 dark:bg-[#414141]">
        <h3 className="mb-4 font-poppins text-xs font-semibold uppercase tracking-[0.12em] text-charcoal dark:text-white">
          Languages
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {languages.map((language) => (
            <li key={language.name} className="flex flex-col border-l-2 border-accent pl-3">
              <span className="font-medium text-charcoal dark:text-white">{language.name}</span>
              <span className="text-sm text-text-weak dark:text-gray-200">{language.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
