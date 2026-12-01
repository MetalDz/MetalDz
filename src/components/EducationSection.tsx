import { education } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function EducationSection() {
  return (
    <section>
      <SectionHeading eyebrow="Academic background">Education & Certifications</SectionHeading>
      <div className="grid items-stretch gap-4 md:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.degree}
            className="h-full border border-stroke-light bg-white p-6 transition-colors duration-200 hover:border-accent dark:border-stroke-accent dark:bg-[#414141]"
          >
            <p className="mb-3 font-poppins text-xs font-medium uppercase tracking-[0.12em] text-brand dark:text-accent">
              {item.period}
            </p>
            <h3 className="font-poppins text-base font-semibold text-charcoal dark:text-white">
              {item.degree}
            </h3>
            <p className="mt-3 text-sm text-text-weak dark:text-gray-200">{item.school}</p>
            <p className="mt-1 text-sm text-text-weak dark:text-gray-300">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
