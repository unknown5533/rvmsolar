import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Brand from './Brand.jsx'

const links = [['About Us', '/about'], ['Capabilities', '/capabilities'], ['Projects', '/projects'], ['Leadership', '/leadership'], ['Gallery', '/gallery'], ['Careers', '/careers'], ['Contact', '/contact']]

export function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div><Brand /><p>Renewable energy project development across Maharashtra.</p></div><div className="footer-nav"><h2>Explore</h2>{links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div><div className="footer-nav"><h2>Get in touch</h2><p><MapPin size={15} /> Address details to be confirmed</p><p><Phone size={15} /> Phone number to be confirmed</p><p><Mail size={15} /> Email address to be confirmed</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RVM Renewable Energy Private Limited</span><Link to="/contact">Start a conversation <ArrowUpRight size={14}/></Link></div></footer>
}

export default function SiteLayout({ children }) {
  return <><Navbar /><main className="site-main">{children}</main><Footer /></>
}
