import { Mail, MapPin, Phone, ArrowUpRight, Clock3, FileCheck2 } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { PageHero } from '../components/PageSections.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import PageMeta from '../components/PageMeta.jsx'
import { companyProfile } from '../data/company.js'
import Reveal from '../components/Reveal.jsx'

export default function Contact() {
  const { address, telephone, email, cin } = companyProfile.contact
  return <SiteLayout><PageMeta title="Contact RVM Renewable Energy" description="Contact RVM Renewable Energy Private Limited in Aurangabad, Maharashtra." />
    <PageHero eyebrow="Contact · RVM Renewable Energy" title="Start a conversation about your project." intro="Reach RVM about land procurement, renewable energy project support, documentation or coordination requirements." />
    <section className="contact-overview"><div><p className="section-label">Registered office</p><h2>Connect with RVM.</h2><p>Office and communication details below are drawn from the supplied company profile.</p></div><div className="contact-overview-cards"><Reveal as="article"><MapPin size={20}/><span>Office address</span><p>{address}</p></Reveal><Reveal as="article" delay={.06}><Phone size={20}/><span>Telephone</span><a href={`tel:${telephone.replaceAll(' ', '')}`}>{telephone}<ArrowUpRight size={14}/></a></Reveal><Reveal as="article" delay={.12}><Mail size={20}/><span>Email</span><a href={`mailto:${email}`}>{email}<ArrowUpRight size={14}/></a></Reveal><Reveal as="article" delay={.18}><FileCheck2 size={20}/><span>Corporate identity number</span><p>{cin}</p></Reveal></div></section>
    <section className="content-section contact-enquiry-section"><Reveal><div className="contact-enquiry-copy"><p className="section-label">Project enquiry</p><h2>Tell us what you’re working on.</h2><p>Use the form to validate enquiry details in this browser. The site does not send or store submitted information.</p><div className="contact-response-note"><Clock3 size={17}/><span>For a delivered enquiry, contact RVM directly by telephone or email using the details above.</span></div></div></Reveal><EnquiryForm /></section>
  </SiteLayout>
}
