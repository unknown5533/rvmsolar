import { useMemo, useState } from 'react'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero, SectionHeading } from '../components/PageSections.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projectLocations } from '../data/projects.js'

export default function Projects() {
  const [filter, setFilter] = useState('All locations')
  const locations = useMemo(() => filter === 'All locations' ? projectLocations : projectLocations.filter((location) => location.id === filter), [filter])
  return <SiteLayout><PageHero eyebrow="Projects" title="Project experience across Maharashtra." intro="Browse the project records currently available for Parli, Ausa and Chakur." />
    <section className="content-section"><div className="portfolio-heading"><SectionHeading eyebrow="Project portfolio" title="Recorded work." /><label className="filter-control">Filter by location<select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All locations</option>{projectLocations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}</select></label></div><div className="project-grid">{locations.map((location) => <ProjectCard key={location.id} location={location}/>)}</div></section><CTA /></SiteLayout>
}
