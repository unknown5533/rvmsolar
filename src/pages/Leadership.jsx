import { UserRound } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero, SectionHeading } from '../components/PageSections.jsx'

export default function Leadership() {
  return <SiteLayout><PageHero eyebrow="Leadership" title="Leadership at RVM." intro="Meet the people guiding the company’s work in renewable energy project development." />
    <section className="content-section"><SectionHeading eyebrow="Our people" title="Leadership profiles" /><div className="placeholder-panel"><span className="placeholder-icon"><UserRound size={28}/></span><div><h2>Profiles to be confirmed</h2><p>Leadership names, roles and biographies are not available in the supplied company material. Profiles will be added after the information is verified.</p></div></div></section><CTA /></SiteLayout>
}
