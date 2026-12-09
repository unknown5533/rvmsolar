import { Mail } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { PageHero, SectionHeading } from '../components/PageSections.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function Careers() {
  return <SiteLayout><PageHero eyebrow="Careers" title="Build a career around a changing energy landscape." intro="RVM works across land, project development and infrastructure for renewable energy projects." />
    <section className="content-section contact-layout"><div><SectionHeading eyebrow="Work with us" title="Start a career conversation." /><p>Current openings and recruitment details are not available yet. Use the enquiry form to share your interest; the submission flow can be connected after an official company contact channel is confirmed.</p><p className="placeholder-contact"><Mail size={17}/> Careers contact details to be confirmed</p></div><EnquiryForm context="careers"/></section>
  </SiteLayout>
}
