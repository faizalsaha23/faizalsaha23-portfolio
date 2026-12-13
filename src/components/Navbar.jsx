import { useState } from 'react'
import { NAV_LINKS } from '../data/portfolio'

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-bg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#home" className="font-display text-xl font-extrabold">FS.</a>
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}><a href={`#${id}`} className="font-medium hover:text-coral">{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={onToggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold">
            {dark ? 'Day' : 'Night'}
          </button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"
            className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold md:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t-2 border-ink px-5 pb-4 md:hidden">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
