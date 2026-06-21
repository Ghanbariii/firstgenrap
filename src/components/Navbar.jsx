import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'

const links = [
  { to: '/', label: 'خانه' },
  { to: '/chart', label: 'چارت' },
  { to: '/articles', label: 'اخبار' },
  { to: '/about', label: 'درباره ما' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <a href="/" className="flex items-center gap-2">
          <Logo size="sm" />
        </a>

        {/* دسکتاپ */}
        <nav className="hidden sm:flex items-center gap-6 font-body text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `transition-colors hover:text-acid ${isActive ? 'text-acid' : 'text-muted'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* همبرگر — موبایل */}
        <button
          className="sm:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(!open)}
          aria-label="منو"
        >
          <span className={`block h-0.5 w-6 bg-ink transition-all duration-200 ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-all duration-200 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-all duration-200 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* موبایل منو */}
      {open && (
        <nav className="sm:hidden border-t border-line bg-surface px-5 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-body text-sm transition-colors hover:text-acid ${isActive ? 'text-acid' : 'text-muted'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}

      <div className="tape-divider" />
    </header>
  )
}
