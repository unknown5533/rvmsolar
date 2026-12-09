import { Building2, Compass, FileText, Wind, Workflow, Wrench, ArrowDown, ArrowUpRight, Check } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, SectionHeading } from '../components/PageSections.jsx'
import PageMeta from '../components/PageMeta.jsx'
import { companyProfile } from '../data/company.js'
import Reveal from '../components/Reveal.jsx'
import { Link } from 'react-router-dom'

const icons = [Compass, Workflow, Building2, FileText, Wrench, Wind]
const visualByCapability = [
  { image: '/reference/land-documentation-team.jpg', className: 'capability-visual-land', alt: 'Land documentation team shown in RVM company material.' },
  { image: '/reference/project-execution-gallery.jpg', className: 'capability-visual-development', alt: 'Project execution collage shown in RVM company material.' },
  { image: '/reference/land-documentation-team.jpg', className: 'capability-visual-liaison', alt: 'Land team and documentation in RVM company material.' },
  { image: '/reference/ppt-slide-1.jpg', className: 'capability-visual-documentation', alt: 'RVM company presentation cover image.' },
  { image: '/reference/project-execution-gallery.jpg', className: 'capability-visual-execution', alt: 'Project execution collage shown in RVM company material.' },
  { image: '/reference/ppt-slide-1.jpg', className: 'capability-visual-energy', alt: 'RVM company presentation cover image.' },
]
const capabilityDetails = [
  'Support includes acquisition, leasing or purchase coordination, with farmer and landowner engagement identified in the company profile.',
  'The listed development work covers site identification, feasibility, planning, scheduling, infrastructure support and technical coordination.',
  'RVM lists government liaisoning, statutory clearances and coordination with revenue departments within its stated service scope.',
  'Document support includes registration and agreements, mutation and revenue records, plus legal and end-to-end project documentation.',
  'Survey, demarcation, site mobilisation, farmer coordination and project monitoring appear in the company’s execution support description.',
  'The profile lists wind and solar project support, storage and ancillary solutions, and power substation (PSS) land acquisition support.',
]

export default function Capabilities() {
  return <SiteLayout><PageMeta title="Renewable Energy Project Capabilities" description="Explore RVM capabilities in land procurement, project development, liaisoning, documentation and execution support." />
    <section className="editorial-hero capability-editorial-hero"><div className="editorial-hero-copy"><p className="section-label">Capabilities · From land to execution</p><h1>Coordinating the work <em>behind</em> renewable projects.</h1><p>RVM’s company profile describes services spanning land procurement, planning, approvals, documentation, execution support, and wind and solar solutions.</p><a className="underlined-link" href="#capability-stories">Explore the service scope <ArrowDown size={16}/></a></div><div className="editorial-hero-image"><img src="/reference/project-execution-gallery.jpg" alt="Project execution and land documentation imagery from the RVM company presentation." fetchPriority="high"/><span>Project execution · Company presentation</span><b aria-hidden="true">LAND<br/>TO DELIVERY</b></div><span className="editorial-hero-index">02 / CAPABILITIES</span></section>
    <section className="capabilities-intro"><div><p className="section-label">Connected project support</p><h2>A practical service scope, built around the project.</h2></div><p>The stages and services below are drawn from the company presentation. They describe RVM’s stated scope, rather than a guaranteed delivery sequence for every project.</p></section>
    <section className="content-section capabilities-editorial" id="capability-stories"><Reveal><SectionHeading eyebrow="The service scope" title="Six connected capability areas." /></Reveal><div className="capability-story-list">{companyProfile.capabilities.map((capability,index)=>{const Icon=icons[index];const visual=visualByCapability[index];return <Reveal as="article" className={`capability-story${index%2?' reverse':''}`} id={capability.id} key={capability.id} delay={index%2?.05:0}><div className={`capability-story-image ${visual.className}`}><img src={visual.image} alt={visual.alt} loading="lazy" decoding="async"/><span>0{index+1} / 06</span><small>Company presentation image · Illustrative of RVM material</small></div><div className="capability-story-copy"><div className="capability-story-heading"><span className="capability-icon"><Icon size={19}/></span><p className="section-label">Capability · 0{index+1}</p></div><h2>{capability.title}</h2><p>{capabilityDetails[index]}</p><ul>{capability.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul></div></Reveal>})}</div></section>
    <section className="capability-workflow"><div><p className="section-label">A workflow described in RVM material</p><h2>Four areas of work, connected through coordination.</h2><p>This sequence summarizes activities shown in the company presentation. Individual project requirements and timing may differ.</p><img className="workflow-support-image" src="/reference/land-documentation-team.jpg" alt="Land documentation team photo supplied in the company presentation." loading="lazy"/></div><div className="workflow-steps">{[['01','Land procurement','Landowner coordination and acquisition support.'],['02','Survey & demarcation','Site survey and land demarcation support.'],['03','Approvals & records','Liaisoning, clearances and documentation support.'],['04','Execution support','Site coordination and project monitoring support.']].map(([number,title,body],index)=><Reveal as="article" key={number} delay={index*.07}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></Reveal>)}</div></section>
    <section className="capability-applications"><p className="section-label">Where the scope applies</p><div><h2>Wind and solar project support</h2><p>Wind and solar energy projects, along with storage, ancillary solutions and PSS land acquisition support are listed in RVM’s company profile.</p></div><Link className="primary-cta" to="/projects">See recorded projects <ArrowUpRight size={16}/></Link></section>
    <CTA title="Discuss your project requirements." text="Contact RVM about land procurement, development and execution support." />
  </SiteLayout>
}
