import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero } from '../components/PageSections.jsx'
import PageMeta from '../components/PageMeta.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projectLocations } from '../data/projects.js'
import { getProjectPageMeta } from '../data/siteMetadata.js'
import Reveal from '../components/Reveal.jsx'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const location = projectLocations.find((item) => item.id === projectId)
  if (!location) return <SiteLayout><PageMeta title="Project not found" description="This project location is not in the available RVM project records."/><PageHero eyebrow="Project details" title="Project not found" intro="This project location is not in the available portfolio records."/><section className="content-section"><Link className="underlined-link" to="/projects"><ArrowLeft size={16}/> Back to projects</Link></section></SiteLayout>
  const meta = getProjectPageMeta(location.name, location.location)
  const related = projectLocations.filter((project) => project.id !== location.id)
  const currentIndex = projectLocations.findIndex((project) => project.id === location.id)
  const previous = projectLocations[(currentIndex - 1 + projectLocations.length) % projectLocations.length]
  const next = projectLocations[(currentIndex + 1) % projectLocations.length]
  const projectTypes = [...new Set(location.projects.map(project => project.type))]
  const scopeItems = [...new Set(location.projects.flatMap(project => [project.landInfo, project.scope]))]
  const imageSrc = location.id === 'chakur' ? '/reference/land-documentation-team.jpg' : '/reference/project-execution-gallery.jpg'
  const summary = location.id === 'ausa'
    ? 'RVM’s portfolio records a completed wind power project for JSW Renewable Energy at Ausa, Dharashiv.'
    : location.id === 'parli'
      ? 'The Parli portfolio records completed and in-progress wind power work, plus land acquisition records for PSS and a storage yard.'
      : 'RVM’s portfolio records an in-progress wind power project at Chakur, with land identification, liaisoning and feasibility support.'
  return <SiteLayout><PageMeta title={meta.title} description={meta.description}/><div className={`project-detail-banner project-banner-${location.id}`}><img src={imageSrc} alt="Project and land documentation imagery from the RVM company presentation; not a site photograph."/><div><span className="detail-kicker">{location.client} · Portfolio location 0{currentIndex+1}</span><h1>{location.name}</h1><p>{location.location}</p></div><span className="detail-banner-note">Company presentation imagery · Not a site photograph</span></div>
    <section className="detail-story-intro"><Reveal><p className="section-label">Recorded project profile</p><h2>{summary}</h2></Reveal><div className="detail-story-meta"><span><small>Client</small><strong>{location.client}</strong></span><span><small>Project types</small><strong>{projectTypes.join(' · ')}</strong></span><span><small>Records at this location</small><strong>{location.projects.length.toString().padStart(2,'0')}</strong></span></div></section>
    <section className="content-section detail-section"><Reveal className="detail-overview"><p className="section-label">Location overview</p><h2>{location.name}</h2><p><MapPin size={16}/>{location.location}</p><span className="detail-overview-client">Portfolio client</span><strong>{location.client}</strong><p className="detail-overview-note">This profile reflects the project records available in RVM’s current portfolio.</p></Reveal><div className="detail-records"><Reveal><p className="section-label">Portfolio record</p><h2>Project scope and status.</h2></Reveal>{location.projects.map((project, index) => <Reveal as="article" className="detail-record" key={`${project.projectName}-${index}`} delay={index*.05}><div className="detail-record-head"><span className="detail-record-index">0{index+1}</span><div><p className="section-label">{project.type} · {project.status}</p><h3>{project.projectName}</h3></div></div><dl><div><dt>{project.measureLabel ?? 'Recorded capacity'}</dt><dd>{project.capacity}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div><div><dt>Land scope</dt><dd>{project.landInfo}</dd></div><div><dt>Support scope</dt><dd>{project.scope}</dd></div></dl></Reveal>)}</div><p className="record-note">Figures, status and scope are shown as recorded in RVM’s current project portfolio.</p><Link className="underlined-link" to="/projects"><ArrowLeft size={16}/> All projects</Link></section>
    <section className="project-story-image"><img src={imageSrc} alt="Company-supplied project execution and land documentation image." loading="lazy" decoding="async"/><p>Project execution and land documentation imagery · RVM company presentation</p></section>
    <section className="detail-scope"><div><p className="section-label">Recorded scope at {location.name}</p><h2>What the portfolio lists.</h2><p>These items are drawn from the entries for {location.name}; they describe recorded support areas and do not imply additional outcomes.</p></div><ul>{scopeItems.map(item=><li key={item}><span/><p>{item}</p></li>)}</ul></section>
    <nav className="project-sequence" aria-label="Project location navigation"><Link to={`/projects/${previous.id}`}><span><ArrowLeft size={15}/> Previous location</span><strong>{previous.name}</strong></Link><Link to={`/projects/${next.id}`}><span>Next location <ArrowRight size={15}/></span><strong>{next.name}</strong></Link></nav>
    {related.length > 0 && <section className="content-section related-projects"><Reveal><p className="section-label">Continue exploring</p><h2>Related recorded locations</h2></Reveal><div className="project-grid">{related.map((project,index)=><Reveal as="div" key={project.id} delay={index*.07}><ProjectCard location={project}/></Reveal>)}</div></section>}
    <CTA />
  </SiteLayout>
}
