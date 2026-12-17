import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let cur = ''
      nav.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 140) cur = id })
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav ${scrolled ? 'nav-solid' : ''}`} aria-label="Main">
      <div className="wrap nav-in">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>Zeeshan Shoukat</a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul className={open ? 'open' : ''}>
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
