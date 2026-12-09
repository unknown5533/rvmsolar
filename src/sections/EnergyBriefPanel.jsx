import { Compass, Layers3, Leaf, Workflow } from 'lucide-react'

const themes = [
  { title: 'Vision', icon: Compass, body: 'Trusted partner for renewable energy projects.' },
  { title: 'Capabilities', icon: Layers3, body: 'Land, wind and solar project support.' },
  { title: 'Execution', icon: Workflow, body: 'Land acquisition, liaisoning and documentation.' },
  { title: 'Impact', icon: Leaf, body: 'Building strong foundations for India’s renewable future.' },
]

export default function EnergyBriefPanel() {
  return <aside className="energy-brief" aria-label="RVM approach">
    {themes.map(({ title, icon: Icon, body }) => <article className="brief-item" key={title}>
      <span className="brief-icon"><Icon size={15} strokeWidth={1.6} /></span>
      <div><h2>{title}</h2><p>{body}</p></div>
    </article>)}
  </aside>
}
