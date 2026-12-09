import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PageHero({ eyebrow, title, intro }) {
  return <section className="page-hero"><div className="page-hero-inner"><p className="section-label">{eyebrow}</p><h1>{title}</h1>{intro && <p className="page-intro">{intro}</p>}</div></section>
}

export function SectionHeading({ eyebrow, title, children }) {
  return <div className="shared-section-heading"><p className="section-label">{eyebrow}</p><h2>{title}</h2>{children && <p>{children}</p>}</div>
}

export function CTA({ title = 'Building a renewable energy project?', text = 'Talk with RVM about your project requirements.', to = '/contact' }) {
  return <section className="cta-panel"><div><p className="section-label">Next step</p><h2>{title}</h2><p>{text}</p></div><Link className="primary-cta" to={to}>Get in touch <ArrowUpRight size={17}/></Link></section>
}
