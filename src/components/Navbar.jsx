import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'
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
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [searchMessage, setSearchMessage] = useState('')
  const close = () => setOpen(false)
  const toggleSubnav = (event, label) => {
    if (!window.matchMedia('(max-width: 900px)').matches) return
    event.preventDefault()
    setExpanded((current) => current === label ? '' : label)
  }
  function handleSearch(event) {
    event.preventDefault()
    const query = searchValue.trim().toLocaleLowerCase()
    if (!query) return
    const result = [...document.querySelectorAll('main h1, main h2, main h3, main p, main li')]
      .find((element) => element.textContent.toLocaleLowerCase().includes(query))
    if (!result) {
      setSearchMessage(`No page text found for “${searchValue.trim()}”.`)
      return
    }
    setSearchMessage(`Found: ${result.textContent.trim()}`)
    result.setAttribute('tabindex', '-1')
    result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' })
    result.focus({ preventScroll: true })
    window.setTimeout(() => result.removeAttribute('tabindex'), 1200)
    close()
  }
  return <header className="site-header"><Brand />
    <button className="mobile-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="main-navigation" className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
      {items.map(({ label, to, subnav }) => <div className="nav-item" key={to}>
        <NavLink to={to} onClick={(event) => { if (subnav) toggleSubnav(event, label); else { close(); setExpanded(''); setSearchOpen(false) } }} aria-expanded={subnav ? expanded === label : undefined} aria-controls={subnav ? `nav-${label.toLowerCase().replaceAll(' ', '-')}-submenu` : undefined} className={({ isActive }) => isActive ? 'active' : undefined}>{label}{subnav && <ChevronDown size={13} aria-hidden="true"/>}</NavLink>
        {subnav && <div id={`nav-${label.toLowerCase().replaceAll(' ', '-')}-submenu`} className={`nav-dropdown${expanded === label ? ' expanded' : ''}`}>{subnav.map(([text, href]) => <Link key={text} to={href} onClick={() => { close(); setExpanded(''); setSearchOpen(false) }}>{text}</Link>)}</div>}
      </div>)}
    </nav>
    <div className="nav-tools"><button className="search-button" type="button" aria-label={searchOpen ? 'Close search' : 'Search this page'} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setSearchMessage('') }}>{searchOpen ? <X size={16}/> : <Search size={17}/>}</button><Link className="partner-button" to="/contact" onClick={close}>Partner with us <ArrowUpRight size={15} /></Link></div>
    {searchOpen && <form className="search-popover" role="search" onSubmit={handleSearch}><label className="visually-hidden" htmlFor="site-search">Search this page</label><input id="site-search" type="search" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search this page" autoFocus/><button type="submit" aria-label="Find on this page"><Search size={15}/></button><span aria-live="polite">{searchMessage}</span></form>}
  </header>
}
