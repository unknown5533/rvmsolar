import { Mail, MapPin, Phone } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { PageHero, SectionHeading } from '../components/PageSections.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function Contact() {
  return <SiteLayout><PageHero eyebrow="Contact" title="Let’s talk about your project." intro="Send an enquiry about renewable energy land, development or infrastructure requirements." />
    <section className="content-section contact-layout"><div><SectionHeading eyebrow="Contact RVM" title="Get in touch." /><p>Use the form to outline what you need. Direct company contact information will be added once verified details are available.</p><div className="contact-facts"><p><MapPin size={18}/><span><strong>Office</strong>Address details to be confirmed</span></p><p><Phone size={18}/><span><strong>Phone</strong>Phone number to be confirmed</span></p><p><Mail size={18}/><span><strong>Email</strong>Email address to be confirmed</span></p></div></div><EnquiryForm /></section>
  </SiteLayout>
}
