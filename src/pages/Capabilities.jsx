import { Compass, FileText, Sun, Wind, Workflow, Wrench } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero, SectionHeading } from '../components/PageSections.jsx'

const services = [
  { title: 'Land acquisition', icon: Compass, text: 'Land identification, procurement and acquisition support for renewable energy project requirements.' },
  { title: 'Wind energy', id: 'wind-energy', icon: Wind, text: 'Project and land support for wind power developments, including recorded liaisoning and documentation scopes.' },
  { title: 'Solar energy', id: 'solar-energy', icon: Sun, text: 'Project development support for solar energy. Specific project records and scope details can be added when confirmed.' },
  { title: 'Project development', id: 'project-development', icon: Workflow, text: 'Coordination and feasibility support through key stages of project development.' },
  { title: 'Documentation & liaisoning', icon: FileText, text: 'Documentation and liaisoning support aligned to project requirements.' },
  { title: 'Infrastructure support', icon: Wrench, text: 'Support for enabling infrastructure needs, including land records for PSS and storage yard use.' },
]

export default function Capabilities() {
  return <SiteLayout><PageHero eyebrow="Capabilities" title="Support for every stage of project development." intro="From site identification and land acquisition to project and infrastructure coordination, RVM works across the foundations of renewable energy." />
    <section className="content-section"><SectionHeading eyebrow="What we do" title="Connected project capabilities." /><div className="capability-grid">{services.map(({ title, id, icon: Icon, text }) => <article className="capability-card" id={id} key={title}><Icon size={24}/><h2>{title}</h2><p>{text}</p></article>)}</div></section><CTA /></SiteLayout>
}
