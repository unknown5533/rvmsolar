import { ArrowUpRight } from 'lucide-react'

export default function ProjectPreview() {
  return <section className="project-preview" id="projects"><div className="section-rail"><span className="rail-line"/>Across India</div><div className="project-copy"><p className="section-label">A connected approach</p><h2>From the land<br/>to the <em>energy.</em></h2><p>RVM Renewable Energy works across the foundations of wind and solar projects, bringing land, infrastructure and development into one connected view.</p><a href="#contact" className="underlined-link">Start a conversation <ArrowUpRight size={16}/></a></div><div className="project-image" role="img" aria-label="Wind turbines and solar panels across a dramatic landscape"><div className="project-image-sun"/><div className="project-turbine"><i/><b/><em/></div><div className="project-solar"/><div className="project-focus"><span>Wind energy</span><span>Solar energy</span></div><span>Renewable energy landscapes</span></div></section>
}
