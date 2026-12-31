import { personalInfo } from '../data/portfolioData'

export function Footer() {
  return (
    <footer>
      <div className="wrap foot-in">
        <span>© {new Date().getFullYear()} {personalInfo.name}</span>
        <span className="mono">BATNA · ALGERIA</span>
      </div>
    </footer>
  )
}
