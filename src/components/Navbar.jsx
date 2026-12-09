import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'
import Brand from './Brand.jsx'
import './navbar-refinement.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [searchMessage, setSearchMessage] = useState('')
  const items = ['About Us', 'Capabilities', 'Projects', 'Leadership', 'Gallery', 'Careers', 'Contact']
  function handleSearch(event) {
    event.preventDefault()
    const query = searchValue.trim().toLocaleLowerCase()
    if (!query) return
    const result = [...document.querySelectorAll('main h1, main h2, main p')]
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
    setOpen(false)
  }
  return <header className="site-header"><Brand /><button className="mobile-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="main-navigation" className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">{items.map(item => { const hasDropdown = ['About Us', 'Capabilities'].includes(item); const expandedItem = expanded === item; const submenuId = `nav-${item.toLowerCase().replaceAll(' ', '-')}-submenu`; return <div className="nav-item" key={item}><a href={item === 'About Us' ? '#vision' : `#${item.toLowerCase().replaceAll(' ', '-')}`} aria-expanded={hasDropdown ? expandedItem : undefined} aria-controls={hasDropdown ? submenuId : undefined} onClick={e => { if (hasDropdown && window.matchMedia('(max-width: 900px)').matches) { e.preventDefault(); setExpanded(expandedItem ? '' : item) } else setOpen(false) }}>{item}{hasDropdown && <ChevronDown size={13} aria-hidden="true" />}</a>{hasDropdown && <div id={submenuId} className={`nav-dropdown${expandedItem ? ' expanded' : ''}`}>{(item === 'About Us' ? ['Our vision', 'Our approach'] : ['Wind energy', 'Solar energy', 'Project development']).map(label => <a key={label} href={item === 'Capabilities' ? '#capabilities' : '#vision'} onClick={() => { setOpen(false); setExpanded('') }}>{label}</a>)}</div>}</div>})}
    </nav>
    <div className="nav-tools"><button className="search-button" aria-label={searchOpen ? 'Close search' : 'Search'} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setSearchMessage('') }}>{searchOpen ? <X size={16} /> : <Search size={17} />}</button><a className="partner-button" href="#contact">Partner with us <ArrowUpRight size={15} /></a></div>
    {searchOpen && <form className="search-popover" role="search" onSubmit={handleSearch}><label className="visually-hidden" htmlFor="site-search">Search this page</label><input id="site-search" type="search" value={searchValue} onChange={event => setSearchValue(event.target.value)} placeholder="Search this page" autoFocus /><button type="submit" aria-label="Find on this page"><Search size={15} /></button><span aria-live="polite">{searchMessage}</span></form>}
  </header>
}
