import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ location }) {
  const records = location.projects ?? []
  return <article className="project-card"><div className="project-card-top"><span><MapPin size={15}/>{location.location}</span><span>{records.length} {records.length === 1 ? 'record' : 'records'}</span></div><h2>{location.name}</h2><p className="project-client">{location.client}</p><ul>{records.map((project, index) => <li key={`${project.projectName}-${index}`}><span>{project.projectName}</span><span>{project.capacity}</span></li>)}</ul><Link className="underlined-link" to={`/projects/${location.id}`}>View project details <ArrowUpRight size={16}/></Link></article>
}
