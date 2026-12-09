import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Brand from './Brand.jsx'
import { companyProfile } from '../data/company.js'

const links = [['About Us', '/about'], ['Capabilities', '/capabilities'], ['Projects', '/projects'], ['Leadership', '/leadership'], ['Gallery', '/gallery'], ['Careers', '/careers'], ['Contact', '/contact']]

export function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div><Brand /><p>{companyProfile.tagline}</p></div><div className="footer-nav"><h2>Explore</h2>{links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div><div className="footer-nav"><h2>Registered office</h2><p><MapPin size={15} />{companyProfile.contact.address}</p><a href={`tel:${companyProfile.contact.telephone.replaceAll(' ', '')}`}><Phone size={15} />{companyProfile.contact.telephone}</a><a href={`mailto:${companyProfile.contact.email}`}><Mail size={15} />{companyProfile.contact.email}</a><p className="footer-cin">CIN: {companyProfile.contact.cin}</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {companyProfile.name}</span><Link to="/contact">Start a conversation <ArrowUpRight size={14}/></Link></div></footer>
}

export default function SiteLayout({ children }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    name: companyProfile.name,
    legalName: companyProfile.name,
    description: companyProfile.overview,
    email: companyProfile.contact.email,
    telephone: companyProfile.contact.telephone,
    taxID: companyProfile.contact.cin,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyProfile.contact.address,
      addressLocality: 'Aurangabad',
      addressRegion: 'Maharashtra',
      postalCode: '431002',
      addressCountry: 'IN',
    },
    knowsAbout: companyProfile.capabilities.map(({ title }) => title),
    ...(companyProfile.website ? { url: companyProfile.website } : {}),
  }
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navbar /><main id="main-content" className="site-main">{children}</main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></>
}
