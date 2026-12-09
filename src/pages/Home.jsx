import { ArrowUpRight, Compass, FileText, Sun, Wind, Workflow, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, SectionHeading } from '../components/PageSections.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import HeroSection from '../sections/HeroSection.jsx'
import { projectLocations } from '../data/projects.js'

const services = [
  ['Land acquisition', Compass], ['Wind energy', Wind], ['Solar energy', Sun],
  ['Project development', Workflow], ['Documentation', FileText], ['Infrastructure', Wrench],
]

export default function Home() {
  return <SiteLayout><HeroSection />
    <section className="content-section home-intro"><div><p className="section-label">About RVM</p><h2>From the land to the energy.</h2></div><div><p>RVM Renewable Energy Private Limited works across land acquisition, project development and infrastructure for wind and solar energy projects.</p><Link className="underlined-link" to="/about">Get to know RVM <ArrowUpRight size={16}/></Link></div></section>
    <section className="two-column-section"><article><p className="section-label">Our vision</p><h2>Building the ground for a cleaner future.</h2><p>Our official vision statement will be added when confirmed in company source material.</p></article><article><p className="section-label">Our mission</p><h2>Connecting the foundations of renewable energy.</h2><p>Our official mission statement will be added when confirmed in company source material.</p></article></section>
    <section className="content-section"><SectionHeading eyebrow="Capabilities" title="Connected project support." /><div className="home-service-list">{services.map(([label, Icon]) => <Link to="/capabilities" key={label}><Icon size={20}/><span>{label}</span><ArrowUpRight size={15}/></Link>)}</div><Link className="underlined-link" to="/capabilities">Explore all capabilities <ArrowUpRight size={16}/></Link></section>
    <section className="content-section home-projects"><div className="home-section-top"><SectionHeading eyebrow="Projects" title="Recorded project experience."/><Link className="underlined-link" to="/projects">All projects <ArrowUpRight size={16}/></Link></div><div className="project-grid">{projectLocations.map((location) => <ProjectCard key={location.id} location={location}/>)}</div></section>
    <section className="content-section"><SectionHeading eyebrow="Project execution · overview" title="A clear path from opportunity to delivery."><span>Illustrative project stages based on RVM’s documented service areas; confirm the company’s formal process.</span></SectionHeading><div className="process-grid">{[['01','Identify','Understand land, project and infrastructure requirements.'],['02','Develop','Support feasibility, coordination and documentation.'],['03','Enable','Help progress the project through the recorded scope of work.']].map(([number,title,body])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="content-section leadership-preview"><div><p className="section-label">Leadership</p><h2>People guiding RVM’s work.</h2><p>Verified leadership profiles are not available in the supplied materials yet.</p></div><Link className="underlined-link" to="/leadership">Leadership information <ArrowUpRight size={16}/></Link></section>
    <section className="content-section gallery-preview"><div><p className="section-label">Gallery</p><h2>Renewable energy in focus.</h2><p>Browse visuals from the available company reference material.</p><Link className="underlined-link" to="/gallery">Open gallery <ArrowUpRight size={16}/></Link></div><Link to="/gallery" aria-label="Open image gallery"><img src="/reference/Maharashtra’s Renewable Energy Future.png" alt="Maharashtra renewable energy reference visual"/></Link></section>
    <CTA title="Have a project in mind?" text="Contact RVM to start a conversation about your requirements." />
  </SiteLayout>
}
