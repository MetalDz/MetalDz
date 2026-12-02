import { languages, personalInfo, summary } from '../data/portfolioData'

export function Hero() {
  return (
    <section id="top" className="grid gap-8 border-b border-stroke-light pb-12 dark:border-stroke-accent lg:grid-cols-[1fr_280px]">
      <div>
        <p className="mb-4 font-poppins text-sm font-medium uppercase tracking-[0.18em] text-brand dark:text-accent">
          {personalInfo.title}
        </p>
        <h1 className="max-w-3xl font-poppins text-4xl font-bold uppercase leading-tight tracking-[0.04em] text-charcoal dark:text-white sm:text-5xl">
          FARES <span className="text-brand dark:text-accent">MEKHERBECHE</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-weak dark:text-gray-200">
          {summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center justify-center bg-brand px-5 py-3 font-poppins text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-charcoal dark:hover:bg-[#373737]"
          >
            Explore featured project
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center border border-accent px-5 py-3 font-poppins text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors duration-200 hover:bg-fill dark:text-white dark:hover:bg-[#373737]"
          >
            GitHub profile
          </a>
        </div>
      </div>

      <aside className="flex flex-col justify-end border-l-2 border-accent pl-6 text-sm leading-6 text-text-weak dark:text-gray-200">
        <p>
          <span className="font-semibold text-charcoal dark:text-white">Based in</span>
          <br />
          {personalInfo.birthplace}
        </p>
        <p className="mt-5">
          <span className="font-semibold text-charcoal dark:text-white">Birthdate</span>
          <br />
          {personalInfo.birthday}
        </p>
        <p className="mt-5">
          <span className="font-semibold text-charcoal dark:text-white">Focus</span>
          <br />
          AI Full-Stack Engineer & product delivery
        </p>
        <p className="mt-5">
          <span className="font-semibold text-charcoal dark:text-white">Languages</span>
          <br />
          {languages.map((language) => language.name).join(' · ')}
        </p>
        <p className="mt-5">
          <span className="font-semibold text-charcoal dark:text-white">Availability</span>
          <br />
          {personalInfo.availability}
        </p>
      </aside>
    </section>
  )
}
