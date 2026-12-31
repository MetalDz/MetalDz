import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

interface HeaderProps {
  theme: 'light' | 'dark'
  setTheme: Dispatch<SetStateAction<'light' | 'dark'>>
}

const navLinks = [
  { href: '#layers', label: 'Layers' },
  { href: '#project', label: 'Project' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
]

export function Header({ theme, setTheme }: HeaderProps) {
  const [open, setOpen] = useState(false)

  const toggleMenu = () => setOpen((current) => !current)
  const closeMenu = () => setOpen(false)

  return (
    <nav className="nav">
      <div className="nav-in">
        <a className="logo" href="#top" onClick={closeMenu}>
          <span className="logo-mark">M</span>
          FARES&nbsp;MEKHERBECHE
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">
          Contact
        </a>
        <button
          type="button"
          onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
          className="menu-btn"
          style={{ marginInlineStart: 8 }}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? '☼' : '◐'}
        </button>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobileMenu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={toggleMenu}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
      </div>
    </nav>
  )
}
