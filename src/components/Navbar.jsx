import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import PixelIcon from './PixelIcon.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `block border-2 px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wider no-underline text-[#fcf1d0] visited:text-[#fcf1d0] hover:bg-[#22396f] active:text-accent md:border-b-0 ${
      isActive ? 'border-[#455b8a] bg-[#455b8a]' : 'border-[#22396f] bg-[#0d1c42]'
    }`

  return (
    <header className="border-b-4 border-[#455b8a] bg-[#010736] text-[#fcf1d0]">
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-end gap-x-6 gap-y-3 px-4 pt-3">
        <span className="flex items-center gap-2.5 pb-2.5 font-display text-xl uppercase">
          <PixelIcon /> Wyatt Arcade
        </span>

        <button
          type="button"
          className="mb-2.5 ml-auto border-[3px] border-[#fcf1d0] px-3 py-1.5 text-xs font-extrabold uppercase md:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="main-nav" aria-label="Main navigation" className={`${open ? 'block' : 'hidden'} order-3 basis-full pb-3 md:order-none md:block md:basis-auto md:pb-0`}>
          <ul className="flex list-none flex-col gap-1.5 md:flex-row">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={linkClass} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mb-2.5 md:ml-auto">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
