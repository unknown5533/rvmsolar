
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, PageHero, SectionHeading } from '../components/PageSections.jsx'
import PageMeta from '../components/PageMeta.jsx'
import { companyProfile } from '../data/company.js'
import Reveal from '../components/Reveal.jsx'
import {
  BriefcaseBusiness,
  FileText,
  Map,
  Ruler,
  Target,
  Handshake,
  ShieldCheck,
  Users,
} from 'lucide-react'

const teamDisciplines = [
  {
    title: 'Land & coordination',
    icon: Map,
    roles: ['Land Manager', 'Land Executive', 'Land & ROW', 'Aggregator'],
  },
  {
    title: 'Survey',
    icon: Ruler,
    roles: ['Surveyor Head', 'Surveyor'],
  },
  {
    title: 'Documentation & operations',
    icon: FileText,
    roles: ['Document Executive', 'Company Manager', 'Office Operator'],
  },
]

export default function Leadership() {
  return (
    <SiteLayout>
      <PageMeta
        title="RVM Leadership & Team"
        description="Meet the leadership and professional team of RVM Renewable Energy Private Limited."
      />

      <PageHero
        eyebrow="Leadership · People and roles"
        title="A team organized around project work."
        intro="Experienced leadership and dedicated professionals working together to deliver reliable renewable energy project solutions."
      />

      <section className="leadership-intro">
        <Reveal>
          <p className="section-label">Leadership at RVM</p>
          <h2>
            Strong leadership, professional expertise and a
            project-focused team.
          </h2>
        </Reveal>

        <div className="leadership-intro-aside">
          <BriefcaseBusiness size={22} />
          <p>
            Our leadership combines strategic direction, industry
            knowledge and a commitment to reliable project execution.
          </p>
        </div>
      </section>

      <section className="content-section leadership-feature">
        <Reveal>
          <SectionHeading
            eyebrow="Company leadership"
            title="The people driving our vision."
          />
        </Reveal>

        <div className="leadership-feature-grid">
          {companyProfile.leadership.map((leader, index) => {
            const FocusIcon = index === 0 ? Target : Handshake
            const QualityIcon = index === 0 ? ShieldCheck : Users

            return (
              <Reveal
                as="article"
                className="leader-feature"
                key={leader.name}
                delay={index * 0.1}
              >
                <div className="leader-feature-image">
                  <img
                    className="leader-portrait"
                    src={leader.image}
                    alt={leader.name}
                    loading="eager"
                    decoding="async"
                    onError={(event) => {
                      console.error(
                        `Failed to load portrait for ${leader.name}:`,
                        event.currentTarget.src
                      )
                    }}
                  />

                  <span>RVM · Leadership</span>
                </div>

                <div className="leader-feature-copy">
                  <p className="section-label">{leader.role}</p>

                  <h2>{leader.name}</h2>

                  <p>{leader.biography}</p>

                  <div className="leader-profile-focus">
                    <span>
                      <FocusIcon size={18} />
                      {leader.profileFocus[0]}
                    </span>

                    <span>
                      <QualityIcon size={18} />
                      {leader.profileFocus[1]}
                    </span>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="team-disciplines">
        <div>
          <p className="section-label">Team structure</p>
          <h2>Roles aligned with land and project coordination.</h2>
          <p>
            Our professionals work across land acquisition,
            surveying, documentation and operations.
          </p>
        </div>

        <div className="team-discipline-grid">
          {teamDisciplines.map(({ title, icon: Icon, roles }, index) => (
            <Reveal
              as="article"
              key={title}
              delay={index * 0.08}
            >
              <Icon size={22} />
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{roles.join(' · ')}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section team-roster">
        <Reveal>
          <SectionHeading
            eyebrow="Company roster"
            title="Our team members."
          >
            <span>
              Dedicated professionals supporting our renewable
              energy projects.
            </span>
          </SectionHeading>
        </Reveal>

        <div className="team-roster-grid">
          {companyProfile.team.map((member, index) => (
            <Reveal
              as="article"
              key={`${member.name}-${index}`}
              delay={(index % 5) * 0.035}
            >
              <span>{(index + 1).toString().padStart(2, '0')}</span>
              <div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="leadership-team-image">
        <img
          src="/reference/land-documentation-team.jpg"
          alt="RVM land documentation team"
          loading="lazy"
          decoding="async"
        />

        <div>
          <p className="section-label">People at work</p>
          <h2>Working together towards a sustainable future.</h2>
        </div>
      </section>

      <CTA />
    </SiteLayout>
  )
}
