import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero } from '../components/PageSections.jsx'
import { projectLocations } from '../data/projects.js'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const location = projectLocations.find((item) => item.id === projectId)
  if (!location) return <SiteLayout><PageHero eyebrow="Project details" title="Project not found" intro="This project location is not in the available portfolio records."/><section className="content-section"><Link className="underlined-link" to="/projects"><ArrowLeft size={16}/> Back to projects</Link></section></SiteLayout>
  return <SiteLayout><PageHero eyebrow="Project details" title={location.name} intro={location.location} />
    <section className="content-section detail-section"><div className="detail-overview"><p className="section-label">Project partner</p><h2>{location.client}</h2><p><MapPin size={16}/>{location.location}</p></div><div className="detail-records"><h2>Available project records</h2>{location.projects.map((project, index) => <article className="detail-record" key={`${project.projectName}-${index}`}><div><p className="section-label">{project.type}</p><h3>{project.projectName}</h3></div><dl><div><dt>{project.measureLabel ?? 'Capacity'}</dt><dd>{project.capacity}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div><div><dt>Land scope</dt><dd>{project.landInfo}</dd></div><div><dt>Support</dt><dd>{project.scope}</dd></div></dl></article>)}</div><p className="record-note">Figures and status are shown as recorded in the current project portfolio configuration.</p><Link className="underlined-link" to="/projects"><ArrowLeft size={16}/> All projects</Link></section><CTA /></SiteLayout>
}
