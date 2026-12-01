import { experience, internships } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function ExperienceSection() {
  return (
    <section>
      <SectionHeading eyebrow="Professional journey">Experience</SectionHeading>
      <div className="border-l border-stroke-accent pl-5 sm:pl-8">
        {experience.map((job) => (
          <article key={`${job.role}-${job.period}`} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[25px] top-1 hidden h-3 w-3 rounded-full border-2 border-white bg-brand sm:-left-[37px] sm:block dark:border-charcoal" />
            <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-poppins text-lg font-semibold uppercase tracking-[0.04em] text-charcoal dark:text-white">
                  {job.role}
                </h3>
                <p className="mt-1 text-sm text-brand dark:text-accent">{job.company}</p>
              </div>
              <div className="flex shrink-0 gap-3 text-xs text-text-weak dark:text-gray-300">
                <span>{job.period}</span>
                <span className="border-l border-stroke-accent pl-3">{job.type}</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm leading-6 text-text-weak dark:text-gray-200">
              {job.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-brand dark:bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            {job.links && (
              <div className="mt-4 flex flex-wrap gap-4">
                {job.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-brand underline decoration-stroke-accent underline-offset-4 dark:text-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="mt-10 border-t border-stroke-accent pt-6">
        <div className="mb-5 flex items-center gap-3">
          <h3 className="font-poppins text-lg font-semibold uppercase tracking-[0.06em] text-charcoal dark:text-white">
            Internship
          </h3>
          <span className="border border-stroke-accent px-2.5 py-1 font-poppins text-[10px] font-medium uppercase tracking-[0.1em] text-brand dark:text-accent">
            Early career
          </span>
        </div>
        {internships.map((internship) => (
          <article key={internship.role} className="border border-stroke-light bg-white p-5 dark:border-stroke-accent dark:bg-[#414141]">
            <div className="flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <h4 className="font-poppins text-base font-semibold text-charcoal dark:text-white">
                  {internship.role}
                </h4>
                <p className="mt-1 text-sm text-text-weak dark:text-gray-200">{internship.company}</p>
              </div>
              <span className="text-sm text-text-weak dark:text-gray-300">{internship.period}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-text-weak dark:text-gray-200">
              {internship.highlights.map((highlight) => (
                <li key={highlight}>— {highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
