import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Layers3, MapPin, RefreshCw, Wind, X } from 'lucide-react'
import { gsap } from 'gsap'
import Preloader from '../components/Preloader.jsx'
import HeroStatistics from './HeroStatistics.jsx'
import EnergyBriefPanel from './EnergyBriefPanel.jsx'
import { projectLocations } from '../data/projects.js'
import { AnimatePresence, motion } from 'framer-motion'
import { geoToMapPosition, mapFit } from '../three/geoProjection.js'
import { Link } from 'react-router-dom'
import './hero-refinement.css'

const MaharashtraMap3D = lazy(() => import('../three/MaharashtraMap3D.jsx'))

function markerPosition(coordinates) {
  const [x, y] = geoToMapPosition(...coordinates)
  return { left: `calc(50% + ${x * mapFit * 100 / 5.18}cqh)`, top: `calc(50% - ${y * mapFit * 100 / 5.18}cqh)` }
}

function ProjectDetailsPanel({ selected, onClose, panelRef }) {
  return <motion.aside
    ref={panelRef}
    className="location-panel"
    id="project-location"
    role="region"
    aria-label={`${selected.name} project details`}
    aria-live="polite"
    key={selected.id}
    initial={{ opacity: 0, x: 18, y: 8, scale: 0.985 }}
    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
    exit={{ opacity: 0, x: 8, y: 4, scale: 0.99 }}
    transition={{ duration: 0.28, ease: [0.2, 0.75, 0.25, 1] }}
  >
    <div className="location-heading">
      <span className="location-pin"><MapPin size={19}/></span>
      <div><h2>{selected.name}</h2><p>{selected.client}</p><span className="location-region">{selected.location}</span></div>
      <button type="button" className="panel-close" aria-label="Close project details" onClick={onClose}><X size={17}/></button>
    </div>
    <div className="location-projects">
      {selected.projects.map((project, index) => {
        const Icon = project.type === 'Wind Power' ? Wind : Layers3
        return <article className="location-project" key={`${project.projectName}-${project.capacity}-${index}`}>
          <div className="project-record-heading">
            <h3>{project.projectName}</h3>
            <span className={`project-status ${project.status === 'Completed' ? 'complete' : 'ongoing'}`}>
              {project.status === 'Completed' ? <Check size={11}/> : <RefreshCw size={11}/>}{project.status}
            </span>
          </div>
          <div className="project-record-metrics">
            <span className="project-icon"><Icon size={16}/></span>
            <span className="project-type">{project.type}</span>
            <strong>{project.capacity}<small>{project.measureLabel ?? 'Capacity'}</small></strong>
          </div>
          <p className="project-land-info"><span>Land &amp; scope</span>{project.landInfo}; {project.scope}.</p>
        </article>
      })}
    </div>
    <Link className="location-link" to="/projects">View project overview <ArrowUpRight size={14}/></Link>
  </motion.aside>
}

export default function HeroSection() {
  const heroRef = useRef(null)
  const [selectedId, setSelectedId] = useState(null)
  const panelRef = useRef(null)
  const selected = projectLocations.find((location) => location.id === selectedId)
  useEffect(() => {
    if (selected && window.matchMedia('(max-width: 600px)').matches) {
      panelRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' })
    }
  }, [selected])
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.timeline({ defaults: { ease: 'power2.out' } })
        .fromTo('.hero-copy', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.58 })
        .fromTo('.map-stage', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.65 }, '-=0.35')
        .fromTo('.energy-brief', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.42 }, '-=0.42')
    }, heroRef)
    return () => context.revert()
  }, [])
  const focusPosition = selected ? geoToMapPosition(...selected.coordinates) : [0, 0]
  const markerTransform = `translate(${-focusPosition[0] * mapFit * 100 / 5.18}cqh, ${focusPosition[1] * mapFit * 100 / 5.18}cqh) scale(${selected ? 1.08 : 1})`
  return <section ref={heroRef} className="hero" id="home"><div className="hero-scene" aria-hidden="true"><div className="scene-sun"/><div className="scene-horizon"/><div className="scene-hills hills-back"/><div className="scene-hills hills-front"/><div className="turbine turbine-one"><i/><b/><em/></div><div className="turbine turbine-two"><i/><b/><em/></div><div className="solar-field"><span/><span/><span/><span/><span/><span/></div><div className="scene-grain"/></div>
    <div className="hero-copy"><p className="hero-eyebrow"><i/> RVM Renewable Energy Private Limited</p><h1>Powering<br/>Maharashtra’s<br/>renewable future.</h1><p className="hero-description">End-to-end land, project and infrastructure solutions for wind and solar energy projects across Maharashtra.</p><div className="hero-actions"><Link className="primary-cta" to="/projects">Explore our projects <ArrowUpRight size={17}/></Link><Link className="secondary-cta" to="/about"><span className="play-icon">↓</span> Discover RVM</Link></div></div>
    <div className="map-stage"><Suspense fallback={<Preloader/>}><MaharashtraMap3D selectedLocation={selected}/></Suspense><div className="map-label"><span>Maharashtra</span></div><div className="project-markers" style={{transform:markerTransform}} aria-label="Project locations">{projectLocations.map((location) => <button type="button" key={location.id} style={markerPosition(location.coordinates)} className={`project-marker marker-${location.id}${selectedId === location.id ? ' is-selected' : ''}`} aria-label={`Show ${location.name} projects`} aria-pressed={selectedId === location.id} onClick={() => setSelectedId(selectedId === location.id ? null : location.id)}><span className="marker-core"><MapPin size={16}/></span><span className="marker-label">{location.name}</span></button>)}</div></div>
    <AnimatePresence mode="wait">{selected && <ProjectDetailsPanel selected={selected} onClose={() => setSelectedId(null)} panelRef={panelRef}/>}</AnimatePresence>
    <EnergyBriefPanel/><HeroStatistics/>
  </section>
}
