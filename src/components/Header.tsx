import type { Dispatch, SetStateAction } from 'react'

interface HeaderProps {
  name: string
  theme: 'light' | 'dark'
  setTheme: Dispatch<SetStateAction<'light' | 'dark'>>
}

export function Header({ name, theme, setTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-stroke-light bg-white/95 backdrop-blur dark:border-stroke-accent dark:bg-charcoal/95">
      <nav className="mx-auto flex max-w-site items-center justify-between px-6 py-4">
        <h1 className="font-poppins text-sm font-bold uppercase tracking-[0.12em] text-charcoal dark:text-white">
          <a href="#top">{name}</a>
        </h1>
        <button
          type="button"
          onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
          className="grid h-9 w-9 place-items-center border border-stroke-light text-sm text-charcoal transition duration-200 hover:border-accent dark:text-white"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? '◐' : '☼'}
        </button>
      </nav>
    </header>
  )
}
