
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA, SectionHeading } from '../components/PageSections.jsx'
import PageMeta from '../components/PageMeta.jsx'
import { companyProfile } from '../data/company.js'
import {
  ArrowUpRight,
  Compass,
  Handshake,
  ShieldCheck,
  MapPin,
  Clock3,
  Users,
  Leaf,
  Target,
  Building2,
  CheckCircle2,
  MoveUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const strengthIcons = [
  Compass,
  Handshake,
  MapPin,
  ShieldCheck,
  Clock3,
  Users,
]

export default function About() {
  return (
    <SiteLayout>
      <PageMeta
        title="About RVM Renewable Energy"
        description="Discover RVM Renewable Energy, our vision, mission, values and renewable energy project capabilities."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#f2f3e9]">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#b9ed4a]/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-24">

          <Reveal className="relative z-10">
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-green-800/20 bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-green-800">
              <span className="h-2 w-2 rounded-full bg-[#a9e635]" />
              About RVM · Maharashtra
            </span>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#142b28] sm:text-6xl lg:text-7xl">
              A partner across the{' '}
              <span className="text-[#76a928]">renewable</span>{' '}
              project journey.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#65716b] sm:text-lg">
              {companyProfile.overview}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
             <Link
  to="/capabilities"
  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#142d29] px-7 py-4 text-sm font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#244b3b] hover:shadow-xl"
  style={{ color: '#ffffff' }}
>
  <span className="!text-white">
    Explore Our Capabilities
  </span>

  <ArrowUpRight
    size={18}
    className="shrink-0 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</Link>

              <a
                href="#vision"
                className="text-sm font-semibold text-[#263e34] underline decoration-[#a5ce57] underline-offset-8 transition hover:text-green-700"
              >
                Discover our vision
              </a>
            </div>

            <div className="mt-14 grid max-w-lg grid-cols-3 border-t border-[#d7ddce] pt-7">
              {[
                ['01', 'Land solutions'],
                ['02', 'Project support'],
                ['03', 'Renewable energy'],
              ].map(([number, label]) => (
                <div key={number}>
                  <span className="text-2xl font-bold text-[#7da83d]">
                    {number}
                  </span>
                  <p className="mt-2 pr-2 text-xs leading-5 text-[#66736a] sm:text-sm">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <div className="relative overflow-hidden rounded-[28px] bg-[#dce5d5] shadow-2xl shadow-[#263e34]/15">
              <img
                src="/reference/land-documentation-team.jpg"
                alt="RVM Renewable Energy team"
                fetchPriority="high"
                className="h-[400px] w-full object-cover sm:h-[520px] lg:h-[620px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102820]/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8ed58]">
                  RVM Renewable Energy
                </span>
                <h2 className="mt-3 max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Building the foundation for a sustainable tomorrow.
                </h2>
              </div>

              <div className="absolute right-5 top-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#b8ed45] text-[#183125] shadow-xl sm:right-8 sm:top-8 sm:h-20 sm:w-20">
                <Leaf size={34} />
              </div>
            </div>

           <div className="absolute bottom-5 left-5 z-20 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-2xl backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:bottom-8 sm:left-8 sm:p-5 lg:bottom-10 lg:left-10">
  <div className="flex items-center gap-3">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf3df] text-green-800">
      <ShieldCheck size={25} />
    </div>

    <div>
      <p className="font-bold text-[#18352d]">
        Trusted Solutions
      </p>
      <p className="mt-1 text-xs text-gray-500">
        Quality · Integrity · Commitment
      </p>
    </div>
  </div>
</div>
          </Reveal>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-green-700">
              A Connected Approach
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#17332c] sm:text-5xl">
              From the first land conversation to coordinated project support.
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              {companyProfile.name} brings land procurement, development
              coordination, liaisoning, documentation and project execution
              support together for renewable energy work.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              The company's stated work includes wind and solar projects,
              storage and ancillary solutions, and power substation (PSS)
              land acquisition support across Maharashtra.
            </p>

            <div className="mt-9 space-y-4">
              {[
                'Land procurement and acquisition',
                'Government approvals and coordination',
                'Legal documentation and project execution',
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-[#7eaa3e]"
                  />
                  <span className="text-sm font-medium text-[#31473d]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/reference/project-execution-gallery.jpg"
                alt="Renewable energy project execution"
                loading="lazy"
                className="h-[350px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[480px]"
              />
            </div>

            <div className="mt-5 flex items-center justify-between border-b border-gray-200 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-green-700">
                  Our Approach
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#18352d]">
                  Land, planning and execution.
                </h3>
              </div>
              <Building2 size={32} className="text-[#85a94c]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section id="vision" className="relative overflow-hidden bg-[#142d28] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#a6e53e]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">

            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#b8e85a]">
                Our Vision
              </span>

              <div className="mt-7 text-[#b8e85a]">
                <Target size={42} />
              </div>

              <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {companyProfile.vision}
              </h2>

              <div className="mt-10 h-1 w-24 rounded-full bg-[#b8e85a]" />
              <p className="mt-6 max-w-lg text-base leading-8 text-white/60">
                Creating lasting partnerships through reliable project
                solutions and a commitment to sustainable development.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#b8e85a]">
                Our Mission
              </span>

              <h3 className="mt-6 text-3xl font-semibold">
                How we deliver our commitment.
              </h3>

              <div className="mt-8 space-y-0">
                {companyProfile.mission.map((item, index) => (
                  <div
                    key={item}
                    className="group flex items-center gap-5 border-b border-white/15 py-5 transition-all hover:pl-3"
                  >
                    <span className="text-xl font-bold text-[#a7d84b]">
                      0{index + 1}
                    </span>
                    <p className="flex-1 text-base text-white/85">
                      {item}
                    </p>
                    <ArrowUpRight
                      size={19}
                      className="text-[#a7d84b] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </div>
                ))}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="bg-[#f5f6ef] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1320px]">

          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="Coordination built around the work at hand."
            >
              <span>
                RVM brings together land coordination, site understanding,
                approvals, documentation and project execution support.
              </span>
            </SectionHeading>
          </Reveal>

          <Reveal className="mt-12 relative overflow-hidden rounded-3xl">
            <img
              src="/reference/project-execution-gallery.jpg"
              alt="RVM renewable energy project work"
              loading="lazy"
              className="h-[300px] w-full object-cover sm:h-[440px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#102c25]/90 via-[#102c25]/40 to-transparent" />

            <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-7 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b9ed58]">
                Our Approach
              </span>
              <h3 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                Every detail matters. Every project moves forward.
              </h3>
              <p className="mt-5 text-sm leading-7 text-white/70 sm:text-base">
                Practical coordination and reliable support at every stage
                of renewable energy project development.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companyProfile.statedStrengths.map((strength, index) => {
              const Icon = strengthIcons[index]

              return (
                <Reveal
                  as="article"
                  key={strength.title}
                  delay={index * 0.07}
                  className="group relative overflow-hidden rounded-2xl border border-[#e1e5d9] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#a6d15b] hover:shadow-xl"
                >
                  <span className="absolute right-5 top-5 text-4xl font-bold text-gray-100 transition-colors group-hover:text-[#eff5e3]">
                    0{index + 1}
                  </span>

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4e4] text-[#5e8b2d] transition-colors group-hover:bg-[#b8e84d]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-[#18352d]">
                    {strength.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {strength.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-[#9cc94c] transition-all duration-300 group-hover:w-20" />
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* COMPANY VALUES */}
      <section id="values" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1320px]">

          <Reveal>
            <SectionHeading
              eyebrow="Our Values"
              title="Principles that guide everything we do."
            >
              <span>
                The foundation of our approach is built on accountability,
                professional excellence and long-term sustainability.
              </span>
            </SectionHeading>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companyProfile.values.map((value, index) => (
              <Reveal
                as="article"
                key={value.name}
                delay={index * 0.06}
                className="group rounded-2xl border border-gray-100 bg-[#fafbf7] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#c6df9b] hover:bg-white hover:shadow-xl sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-semibold tracking-tight text-[#9bbd6b]">
                    0{index + 1}
                  </span>
                  <MoveUpRight
                    size={22}
                    className="text-gray-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-green-700"
                  />
                </div>

                <h3 className="mt-9 text-2xl font-semibold text-[#18352d]">
                  {value.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {value.description}
                </p>

                <div className="mt-7 h-px w-full bg-gray-200">
                  <div className="h-px w-0 bg-[#8ebd42] transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />

    </SiteLayout>
  )
}
