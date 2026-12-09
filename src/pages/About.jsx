import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero, SectionHeading } from '../components/PageSections.jsx'

export default function About() {
  return <SiteLayout><PageHero eyebrow="About RVM" title="Renewable energy, built from the ground up." intro="RVM Renewable Energy Private Limited works across land, project development and infrastructure for wind and solar energy projects." />
    <section className="content-section"><SectionHeading eyebrow="Who we are" title="Connecting the foundations of energy." /><div className="prose-block"><p>Renewable energy projects rely on coordinated work well before generation begins. RVM supports this development journey through land acquisition, liaisoning, documentation and project support, informed by its recorded work in Maharashtra.</p></div></section>
    <section className="two-column-section" id="vision"><article><p className="section-label">Our vision</p><h2>Support a future powered by renewable energy.</h2><p>RVM’s vision statement is to be confirmed from approved company material.</p></article><article><p className="section-label">Our mission</p><h2>Bring land, development and infrastructure into view.</h2><p>RVM’s mission statement is to be confirmed from approved company material.</p></article></section>
    <section className="content-section" id="values"><SectionHeading eyebrow="Values · to be confirmed" title="Company values." >No approved values statement was included in the supplied company materials.</SectionHeading><div className="placeholder-panel"><p>Company values to be added after confirmation.</p></div></section><CTA /></SiteLayout>
}
