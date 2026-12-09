import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import './navbar-refinement.css'

const items = [
  { label: 'About Us', to: '/about', subnav: [['Our vision', '/about#vision'], ['Our values', '/about#values']] },
  { label: 'Capabilities', to: '/capabilities', subnav: [['Wind energy', '/capabilities#wind-energy'], ['Solar energy', '/capabilities#solar-energy'], ['Project development', '/capabilities#project-development']] },
  { label: 'Projects', to: '/projects' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Careers', to: '/careers' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState('')
  const close = () => setOpen(false)
  const toggleSubnav = (event, label) => {
    if (!window.matchMedia('(max-width: 900px)').matches) return
    event.preventDefault()
    setExpanded((current) => current === label ? '' : label)
  }
  return <header className="site-header"><Brand />
    <button className="mobile-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="main-navigation" className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
      {items.map(({ label, to, subnav }) => <div className="nav-item" key={to}>
        <NavLink to={to} onClick={(event) => { if (subnav) toggleSubnav(event, label); else close() }} aria-expanded={subnav ? expanded === label : undefined} aria-controls={subnav ? `nav-${label.toLowerCase().replaceAll(' ', '-')}-submenu` : undefined} className={({ isActive }) => isActive ? 'active' : undefined}>{label}{subnav && <ChevronDown size={13} aria-hidden="true"/>}</NavLink>
        {subnav && <div id={`nav-${label.toLowerCase().replaceAll(' ', '-')}-submenu`} className={`nav-dropdown${expanded === label ? ' expanded' : ''}`}>{subnav.map(([text, href]) => <Link key={text} to={href} onClick={() => { close(); setExpanded('') }}>{text}</Link>)}</div>}
      </div>)}
    </nav>
    <div className="nav-tools"><Link className="partner-button" to="/contact" onClick={close}>Partner with us <ArrowUpRight size={15} /></Link></div>
  </header>
}
