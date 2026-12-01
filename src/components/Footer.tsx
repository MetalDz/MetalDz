import { personalInfo } from '../data/portfolioData'

export function Footer() {
  return (
    <footer className="border-t border-stroke-light dark:border-stroke-accent">
      <div className="mx-auto flex max-w-site flex-col justify-between gap-2 px-6 py-8 text-xs text-text-weak dark:text-gray-300 sm:flex-row">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <p>{personalInfo.location}</p>
      </div>
    </footer>
  )
}
