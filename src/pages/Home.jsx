import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Building2, Compass, FileText, Sun, Wind, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import SiteLayout from '../components/SiteLayout.jsx'
import { CTA } from '../components/PageSections.jsx'
import PageMeta from '../components/PageMeta.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import HeroSection from '../sections/HeroSection.jsx'
import { companyProfile } from '../data/company.js'
import { projectLocations } from '../data/projects.js'

const capabilityIcons = [Compass, Workflow, Building2, FileText, Wind, Sun]
const executionStages = [
  ['01', 'Land procurement', 'Acquisition, leasing and landowner coordination.'],
  ['02', 'Planning & development', 'Site identification, feasibility and project planning.'],
  ['03', 'Approvals & documentation', 'Liaisoning, statutory coordination and project records.'],
  ['04', 'Execution support', 'Survey, site coordination and project monitoring.'],
]

/* --------------------------------------------------------------- */
/*  Centralised image sets — visible, relevant, deduped            */
/* --------------------------------------------------------------- */
const CAPABILITY_IMAGES = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85', // green field / land
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1400&q=85', // aerial green landscape
  'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85', // solar farm
  'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1400&q=85', // wind turbines
  'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=85', // wind turbines sunset
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85', // solar panels
]

const PROJECT_IMAGES = [
  'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=85',
]

const CAPTIONS = [
  'Open land ideal for renewable energy development',
  'Aerial landscape for site planning and feasibility',
  'Solar farm under bright daylight',
  'Wind turbines across an open horizon',
  'Wind turbines at golden hour',
  'Solar panel array capturing sunlight',
]

/* --------------------------------------------------------------- */
/*  Inline animations (no CSS file, respects reduced-motion)       */
/* --------------------------------------------------------------- */
const ANIMATION_STYLES = `
  @keyframes rvm-spin      { from { transform: rotate(0deg); }   to { transform: rotate(360deg); } }
  @keyframes rvm-float     { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes rvm-dash      { to { stroke-dashoffset: -44; } }
  @keyframes rvm-glow      { 0%,100% { opacity: 0.35; } 50% { opacity: 0.95; } }
  @keyframes rvm-pulse     { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
  @keyframes rvm-rise      { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { transform: translateY(-42px); opacity: 0; } }
  @keyframes rvm-marquee   { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes rvm-pulse-dot { 0%,100% { opacity: 0.25; transform: scale(1); } 50% { opacity: 0.9; transform: scale(1.4); } }
  @keyframes rvm-shimmer   { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }

  .rvm-a-spin      { animation: rvm-spin 8s linear infinite; transform-box: fill-box; transform-origin: 50% 50%; }
  .rvm-a-spin-rev  { animation: rvm-spin 14s linear infinite reverse; transform-box: fill-box; transform-origin: 50% 50%; }
  .rvm-a-float     { animation: rvm-float 4s ease-in-out infinite; }
  .rvm-a-dash      { stroke-dasharray: 5 7; animation: rvm-dash 2.6s linear infinite; }
  .rvm-a-glow      { animation: rvm-glow 2.8s ease-in-out infinite; }
  .rvm-a-pulse     { animation: rvm-pulse 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 50%; }
  .rvm-a-rise      { animation: rvm-rise 4s ease-out infinite; }
  .rvm-marquee-track { animation: rvm-marquee 45s linear infinite; will-change: transform; }
  .rvm-marquee-track:hover { animation-play-state: paused; }
  .rvm-pulse-dot   { animation: rvm-pulse-dot 3s ease-in-out infinite; }

  .rvm-purpose-section {
    background:
      radial-gradient(ellipse at 12% 18%, rgba(27,107,72,.24), transparent 38%),
      radial-gradient(ellipse at 88% 78%, rgba(182,240,156,.09), transparent 34%),
      linear-gradient(135deg, #071b13 0%, #0d2a1f 48%, #102f23 100%);
  }
  .rvm-purpose-grid {
    opacity: .19;
    background-image: linear-gradient(rgba(182,240,156,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(182,240,156,.08) 1px, transparent 1px);
    background-size: 58px 58px;
    mask-image: radial-gradient(ellipse at center, black 10%, transparent 78%);
  }
  .rvm-purpose-orb {
    position: absolute; pointer-events: none; border-radius: 9999px; filter: blur(2px);
    border: 1px solid rgba(182,240,156,.12); box-shadow: inset 0 0 70px rgba(182,240,156,.035), 0 0 90px rgba(27,107,72,.08);
  }
  .rvm-purpose-orb-one { width: 420px; height: 420px; top: 12%; left: -250px; animation: rvm-float 9s ease-in-out infinite; }
  .rvm-purpose-orb-two { width: 300px; height: 300px; right: -180px; bottom: 4%; animation: rvm-float 11s ease-in-out infinite reverse; }
  .rvm-vision-card { transform-style: preserve-3d; perspective: 1100px; transition: transform .6s cubic-bezier(.2,.75,.25,1), border-color .4s ease, box-shadow .4s ease; }
  .rvm-vision-card:hover { transform: perspective(1100px) rotateY(-2deg) rotateX(1.5deg) translateY(-5px); border-color: rgba(182,240,156,.28); box-shadow: 0 45px 110px -50px rgba(0,0,0,.95); }
  .rvm-vision-sheen { animation: rvm-vision-sheen 9s ease-in-out infinite; }
  @keyframes rvm-vision-sheen { 0%,55% { transform: translateX(-35%) rotate(22deg); opacity: 0; } 68% { opacity: 1; } 100% { transform: translateX(340%) rotate(22deg); opacity: 0; } }
  .rvm-globe-stage { perspective: 900px; transform-style: preserve-3d; }
  .rvm-globe-core {
    position: absolute; inset: 19%; border-radius: 50%; overflow: hidden;
    background: radial-gradient(circle at 32% 25%, #b6f09c 0%, #4c9a69 17%, #176344 48%, #092c20 78%);
    box-shadow: inset -24px -22px 45px rgba(0,0,0,.48), inset 12px 10px 25px rgba(255,255,255,.18), 0 0 55px rgba(112,207,133,.2), 0 0 110px rgba(112,207,133,.1);
    transform: translateZ(35px); animation: rvm-globe-hover 6s ease-in-out infinite;
  }
  .rvm-globe-land {
    position: absolute; inset: -8%;
    opacity: .52;
    background-image: radial-gradient(ellipse at 28% 34%, transparent 0 10%, rgba(5,38,26,.9) 10.5% 12%, transparent 12.5%), radial-gradient(ellipse at 68% 28%, rgba(5,38,26,.8) 0 9%, transparent 9.5%), radial-gradient(ellipse at 55% 65%, rgba(5,38,26,.8) 0 13%, transparent 13.5%), repeating-linear-gradient(25deg, transparent 0 13px, rgba(182,240,156,.13) 14px, transparent 15px);
    border-radius: 50%; transform: rotate(-24deg) scale(1.15);
  }
  .rvm-globe-highlight { position: absolute; inset: 0; border-radius: 50%; background: linear-gradient(115deg, rgba(255,255,255,.25), transparent 38% 70%, rgba(0,0,0,.28)); }
  .rvm-globe-orbit { position: absolute; inset: 8%; border: 1px solid rgba(182,240,156,.25); border-radius: 50%; transform-style: preserve-3d; }
  .rvm-globe-orbit-a { transform: rotateX(68deg) rotateZ(-25deg); animation: rvm-orbit-a 16s linear infinite; }
  .rvm-globe-orbit-b { inset: 2%; transform: rotateY(68deg) rotateZ(25deg); border-color: rgba(182,240,156,.16); animation: rvm-orbit-b 21s linear infinite; }
  .rvm-globe-orbit-c { inset: 14%; transform: rotateX(75deg) rotateZ(70deg); border-style: dashed; border-color: rgba(255,255,255,.22); animation: rvm-orbit-a 28s linear infinite reverse; }
  .rvm-globe-satellite { position: absolute; z-index: 3; display: grid; width: 38px; height: 38px; place-items: center; border: 1px solid rgba(182,240,156,.3); border-radius: 13px; color: #b6f09c; background: rgba(9,39,27,.86); box-shadow: 0 8px 25px rgba(0,0,0,.3), 0 0 24px rgba(182,240,156,.13); backdrop-filter: blur(10px); }
  .rvm-globe-satellite-one { top: 12%; right: 13%; animation: rvm-float 4.2s ease-in-out infinite; }
  .rvm-globe-satellite-two { bottom: 13%; left: 12%; animation: rvm-float 5s ease-in-out infinite reverse; }
  .rvm-globe-satellite-three { top: 48%; right: 0; width: 12px; height: 12px; border-radius: 50%; background: #b6f09c; box-shadow: 0 0 22px #b6f09c; animation: rvm-pulse-dot 2.5s ease-in-out infinite; }
  .rvm-globe-satellite-three span { display: none; }
  .rvm-globe-spark { position: absolute; width: 5px; height: 5px; border-radius: 50%; background: #d7ffbd; box-shadow: 0 0 16px 3px rgba(182,240,156,.65); }
  .rvm-globe-spark-one { left: 14%; top: 30%; animation: rvm-pulse-dot 2.8s ease-in-out infinite; }
  .rvm-globe-spark-two { right: 22%; bottom: 15%; animation: rvm-pulse-dot 3.4s ease-in-out infinite .8s; }
  @keyframes rvm-globe-hover { 0%,100% { transform: translateZ(35px) translateY(0) rotateY(-5deg); } 50% { transform: translateZ(55px) translateY(-8px) rotateY(5deg); } }
  @keyframes rvm-orbit-a { from { transform: rotateX(68deg) rotateZ(-25deg); } to { transform: rotateX(68deg) rotateZ(335deg); } }
  @keyframes rvm-orbit-b { from { transform: rotateY(68deg) rotateZ(25deg); } to { transform: rotateY(68deg) rotateZ(385deg); } }
  .rvm-capability-card { transform-style: preserve-3d; }
  .rvm-capability-card img, .rvm-project-card img { will-change: transform; }
  .rvm-project-card { transform-style: preserve-3d; }
  .rvm-project-card:hover { transform: translateY(-8px) rotateX(1deg); }
  @media (prefers-reduced-motion: reduce) {
    .rvm-capability-card, .rvm-project-card { transition: none !important; transform: none !important; }
    .rvm-capability-card img, .rvm-project-card img { transition: none !important; }
  }
  .rvm-mission-panel { transform-style: preserve-3d; }
  .rvm-mission-card { transform-style: preserve-3d; perspective: 900px; }
  .rvm-mission-card:hover .rvm-mission-number { box-shadow: 0 8px 28px rgba(182,240,156,.2); }
  @media (max-width: 640px) {
    .rvm-vision-card { min-height: 540px; }
    .rvm-globe-stage { max-width: 270px; }
    .rvm-mission-card { padding: 1rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    .rvm-a-spin, .rvm-a-spin-rev, .rvm-a-float, .rvm-a-dash,
    .rvm-a-glow, .rvm-a-pulse, .rvm-a-rise, .rvm-marquee-track, .rvm-pulse-dot,
    .rvm-purpose-orb-one, .rvm-purpose-orb-two, .rvm-vision-sheen, .rvm-globe-core,
    .rvm-globe-orbit, .rvm-globe-satellite, .rvm-globe-spark {
      animation: none !important;
    }
    .rvm-vision-card, .rvm-mission-card { transition: none !important; }
  }
`

/* --------------------------------------------------------------- */
/*  Hooks                                                           */
/* --------------------------------------------------------------- */
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function useCountUp(target, { duration = 1600 } = {}) {
  const [ref, inView] = useInView(0.35)
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])
  return [ref, value]
}

function useSpotlight() {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(hover: none)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    const onMove = (e) => {
      const rect = node.getBoundingClientRect()
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        node.style.setProperty('--mx', `${e.clientX - rect.left}px`)
        node.style.setProperty('--my', `${e.clientY - rect.top}px`)
      })
    }
    node.addEventListener('mousemove', onMove)
    return () => {
      node.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return ref
}

/* --------------------------------------------------------------- */
/*  Reveal — supports variants, delays & reduced-motion            */
/* --------------------------------------------------------------- */
const REVEAL_VARIANTS = {
  up: { from: 'translate3d(0,36px,0)', to: 'translate3d(0,0,0)' },
  down: { from: 'translate3d(0,-36px,0)', to: 'translate3d(0,0,0)' },
  left: { from: 'translate3d(-40px,0,0)', to: 'translate3d(0,0,0)' },
  right: { from: 'translate3d(40px,0,0)', to: 'translate3d(0,0,0)' },
  zoom: { from: 'scale(0.92)', to: 'scale(1)' },
  fade: { from: 'translate3d(0,0,0)', to: 'translate3d(0,0,0)' },
}

function Reveal({ delay = 0, variant = 'up', className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  const v = REVEAL_VARIANTS[variant] || REVEAL_VARIANTS.up
  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? v.to : v.from,
        transition: 'opacity 900ms cubic-bezier(0.22,0.61,0.36,1), transform 900ms cubic-bezier(0.22,0.61,0.36,1)',
        transitionDelay: `${delay}ms`,
      }}
      {...rest}
    >
      {children}
    </div>
  )
}

/* Image with clip-path reveal for scroll-in impact */
function ImageReveal({ src, alt, delay = 0, className = '', imgClassName = '' }) {
  const [ref, inView] = useInView(0.12)
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={imgClassName}
        style={{
          clipPath: inView ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
          transition: 'clip-path 1200ms cubic-bezier(0.22,0.61,0.36,1)',
          transitionDelay: `${delay}ms`,
        }}
      />
    </div>
  )
}

/* Soft dot-grid background used across light sections */
function DotPattern({ opacity = 0.25, color = 'rgba(27,107,72,0.18)' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
        backgroundSize: '22px 22px',
        opacity,
        maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
      }}
    />
  )
}

/* --------------------------------------------------------------- */
/*  Animated wind-farm scene                                       */
/* --------------------------------------------------------------- */
function WindScene() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rvmWSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a2218" />
          <stop offset="60%" stopColor="#0d2a1f" />
          <stop offset="100%" stopColor="#145338" />
        </linearGradient>
        <radialGradient id="rvmWSun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b6f09c" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#b6f09c" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#b6f09c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rvmWGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a2218" />
          <stop offset="100%" stopColor="#051210" />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill="url(#rvmWSky)" />
      <circle cx="310" cy="110" r="140" fill="url(#rvmWSun)" className="rvm-a-glow" />
      <circle cx="310" cy="110" r="30" fill="#b6f09c" className="rvm-a-pulse" />

      <circle cx="60" cy="70" r="1.6" fill="#b6f09c" className="rvm-a-glow" style={{ animationDelay: '0s' }} />
      <circle cx="120" cy="140" r="1.1" fill="#b6f09c" className="rvm-a-glow" style={{ animationDelay: '0.6s' }} />
      <circle cx="230" cy="50" r="1.6" fill="#b6f09c" className="rvm-a-glow" style={{ animationDelay: '1.2s' }} />
      <circle cx="370" cy="200" r="1.1" fill="#b6f09c" className="rvm-a-glow" style={{ animationDelay: '1.8s' }} />
      <circle cx="40" cy="220" r="1.1" fill="#b6f09c" className="rvm-a-glow" style={{ animationDelay: '2.4s' }} />

      <ellipse cx="200" cy="530" rx="360" ry="130" fill="url(#rvmWGround)" />

      <g transform="translate(110 280)">
        <rect x="-3" y="0" width="6" height="220" rx="2" fill="#eaf3ec" opacity="0.85" />
        <g className="rvm-a-spin">
          <ellipse cx="0" cy="-48" rx="4" ry="48" fill="#eaf3ec" />
          <ellipse cx="0" cy="-48" rx="4" ry="48" fill="#eaf3ec" transform="rotate(120)" />
          <ellipse cx="0" cy="-48" rx="4" ry="48" fill="#eaf3ec" transform="rotate(240)" />
        </g>
        <circle cx="0" cy="0" r="7" fill="#b6f09c" />
      </g>

      <g transform="translate(252 340)">
        <rect x="-2.5" y="0" width="5" height="160" rx="1.5" fill="#eaf3ec" opacity="0.75" />
        <g className="rvm-a-spin-rev">
          <ellipse cx="0" cy="-38" rx="3" ry="38" fill="#eaf3ec" opacity="0.9" />
          <ellipse cx="0" cy="-38" rx="3" ry="38" fill="#eaf3ec" opacity="0.9" transform="rotate(120)" />
          <ellipse cx="0" cy="-38" rx="3" ry="38" fill="#eaf3ec" opacity="0.9" transform="rotate(240)" />
        </g>
        <circle cx="0" cy="0" r="5.5" fill="#b6f09c" opacity="0.9" />
      </g>

      <g transform="translate(340 380)">
        <rect x="-2" y="0" width="4" height="120" rx="1" fill="#eaf3ec" opacity="0.65" />
        <g className="rvm-a-spin">
          <ellipse cx="0" cy="-30" rx="2.5" ry="30" fill="#eaf3ec" opacity="0.8" />
          <ellipse cx="0" cy="-30" rx="2.5" ry="30" fill="#eaf3ec" opacity="0.8" transform="rotate(120)" />
          <ellipse cx="0" cy="-30" rx="2.5" ry="30" fill="#eaf3ec" opacity="0.8" transform="rotate(240)" />
        </g>
        <circle cx="0" cy="0" r="4.5" fill="#b6f09c" opacity="0.8" />
      </g>

      <path d="M 30 470 Q 120 450, 200 470 T 380 470" fill="none" stroke="#b6f09c" strokeWidth="1.5" opacity="0.55" className="rvm-a-dash" />

      <circle cx="150" cy="430" r="2.5" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '0s' }} />
      <circle cx="220" cy="445" r="2" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '1.3s' }} />
      <circle cx="290" cy="435" r="2.5" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '2.6s' }} />
    </svg>
  )
}

/* --------------------------------------------------------------- */
/*  Animated solar-grid scene                                      */
/* --------------------------------------------------------------- */
function SolarScene() {
  return (
    <svg viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rvmSSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d2a1f" />
          <stop offset="100%" stopColor="#145338" />
        </linearGradient>
        <radialGradient id="rvmSSun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b6f09c" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#b6f09c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rvmSPanel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a2218" />
          <stop offset="100%" stopColor="#0d2a1f" />
        </linearGradient>
        <pattern id="rvmSGrid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#1b6b48" strokeWidth="0.6" opacity="0.6" />
        </pattern>
      </defs>

      <rect width="500" height="350" fill="url(#rvmSSky)" />
      <circle cx="250" cy="90" r="150" fill="url(#rvmSSun)" className="rvm-a-glow" />
      <circle cx="250" cy="90" r="32" fill="#b6f09c" className="rvm-a-pulse" />

      <g className="rvm-a-spin-rev">
        <line x1="250" y1="25" x2="250" y2="-2" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="250" y1="155" x2="250" y2="182" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="185" y1="90" x2="158" y2="90" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="315" y1="90" x2="342" y2="90" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="204" y1="44" x2="184" y2="24" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="296" y1="44" x2="316" y2="24" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="204" y1="136" x2="184" y2="156" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <line x1="296" y1="136" x2="316" y2="156" stroke="#b6f09c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      </g>

      <g transform="translate(100 230)">
        <polygon points="0,0 300,0 275,70 -25,70" fill="url(#rvmSPanel)" stroke="#1b6b48" strokeWidth="1.5" />
        <polygon points="0,0 300,0 275,70 -25,70" fill="url(#rvmSGrid)" />
        <line x1="75" y1="0" x2="50" y2="70" stroke="#1b6b48" strokeWidth="1" opacity="0.75" />
        <line x1="150" y1="0" x2="125" y2="70" stroke="#1b6b48" strokeWidth="1" opacity="0.75" />
        <line x1="225" y1="0" x2="200" y2="70" stroke="#1b6b48" strokeWidth="1" opacity="0.75" />
        <line x1="0" y1="23" x2="292" y2="23" stroke="#1b6b48" strokeWidth="1" opacity="0.75" />
        <line x1="0" y1="47" x2="283" y2="47" stroke="#1b6b48" strokeWidth="1" opacity="0.75" />
      </g>

      <path d="M 250 230 Q 230 170, 250 125" fill="none" stroke="#b6f09c" strokeWidth="1.5" opacity="0.7" className="rvm-a-dash" />

      <circle cx="150" cy="240" r="2.5" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '0s' }} />
      <circle cx="220" cy="250" r="2" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '1s' }} />
      <circle cx="290" cy="245" r="2.5" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '2s' }} />
      <circle cx="360" cy="255" r="2" fill="#b6f09c" className="rvm-a-rise" style={{ animationDelay: '3s' }} />
    </svg>
  )
}

/* --------------------------------------------------------------- */
/*  Small components                                               */
/* --------------------------------------------------------------- */
function ArrowLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 border-b border-[#145338]/25 pb-1 text-[0.95rem] font-semibold text-[#145338] transition-colors duration-200 hover:border-[#145338] hover:text-[#0d2a1f]"
    >
      {children}
      <ArrowUpRight
        size={16}
        className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </Link>
  )
}

function SectionEyebrow({ number, label }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1b6b48]/30 text-[0.7rem] font-bold text-[#1b6b48]">
        {number}
      </span>
      <span className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-[#1b6b48]">
        {label}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-[#1b6b48]/25 to-transparent" />
    </div>
  )
}

/* Scroll progress bar (fixed at top) */
function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[100] h-[3px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-[#145338] via-[#b6f09c] to-[#145338]"
        style={{
          transform: `scaleX(${p})`,
          transition: 'transform 100ms linear',
          boxShadow: '0 0 12px rgba(182,240,156,0.55)',
        }}
      />
    </div>
  )
}

/* Stat item with count-up */
function StatItem({ target, label, delay = 0 }) {
  const [ref, value] = useCountUp(target)
  return (
    <Reveal delay={delay}>
      <div className="text-center md:text-left">
        <div
          ref={ref}
          className="text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tabular-nums text-[#b6f09c]"
        >
          {String(value).padStart(2, '0')}
        </div>
        <div className="mt-4 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white/50">
          {label}
        </div>
      </div>
    </Reveal>
  )
}

function StatsStrip() {
  const stats = [
    { value: companyProfile.capabilities.length, label: 'Capabilities' },
    { value: projectLocations.length, label: 'Project locations' },
    { value: executionStages.length, label: 'Execution stages' },
    { value: companyProfile.leadership.length, label: 'Leadership members' },
  ]
  return (
    <section className="relative overflow-hidden bg-[#0d2a1f] py-20 md:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, #b6f09c 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.18),transparent_70%)] blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.1),transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
          {stats.map((s, i) => (
            <StatItem key={s.label} target={s.value} label={s.label} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [
    ...companyProfile.capabilities.map((c) => c.title),
    ...executionStages.map((s) => s[1]),
    'Maharashtra',
  ]
  return (
    <div className="relative overflow-hidden border-y border-[rgba(16,32,26,0.08)] bg-white py-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent"
      />
      <div className="rvm-marquee-track flex w-max">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 whitespace-nowrap pr-6 text-sm font-semibold uppercase tracking-[0.22em] text-[#5d6f66]"
          >
            {item}
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#b6f09c]" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* Capability card with cursor spotlight + clip-path image reveal */
function CapabilityCard({ capability, index }) {
  const spotRef = useSpotlight()
  const Icon = capabilityIcons[index % capabilityIcons.length]
  const image = CAPABILITY_IMAGES[index % CAPABILITY_IMAGES.length]
  const caption = CAPTIONS[index % CAPTIONS.length]

  return (
    <Reveal variant="zoom" delay={index * 80} className="h-full">
      <div ref={spotRef} className="group relative h-full">
        <Link
          to={`/capabilities#${capability.id}`}
          className="rvm-capability-card relative flex h-full min-h-[400px] flex-col overflow-hidden rounded-[1.65rem] border border-[#10201a]/10 bg-[#0f2a1f] shadow-[0_18px_45px_-28px_rgba(13,42,31,0.35)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_65px_-28px_rgba(13,42,31,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b6b48]"
        >
          {/* Image with clip reveal */}
          <div className="absolute inset-0">
            <ImageReveal
              src={image}
              alt={caption}
              delay={index * 60}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover opacity-100 transition-transform duration-700 ease-out group-hover:scale-110"
            />
            {/* Lighter gradient so image stays visible; dark only at the bottom */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04160f]/95 via-[#04160f]/25 to-transparent" />
          </div>

          {/* Cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: 'radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), rgba(182,240,156,0.22), transparent 65%)',
            }}
          />

          <div className="relative z-10 flex items-start justify-between p-6 sm:p-7">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white shadow-lg backdrop-blur-md transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-[#b6f09c] group-hover:text-[#0d2a1f]">
              <Icon size={22} strokeWidth={1.7} />
            </span>
            <span className="rounded-full border border-white/25 bg-black/20 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.2em] text-white/90 backdrop-blur-md">
              0{index + 1}
            </span>
          </div>

          <div className="relative z-10 mt-auto p-6 sm:p-7">
            <span className="mb-4 block h-px w-12 bg-[#b6f09c] transition-all duration-500 group-hover:w-20" />
            <h3 className="max-w-[18ch] text-[1.35rem] font-semibold leading-snug text-white sm:text-2xl">
              {capability.title}
            </h3>
            <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4 text-sm font-semibold text-white/90">
              <span>Discover capability</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#b6f09c] group-hover:bg-[#b6f09c] group-hover:text-[#0d2a1f]">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[1.65rem] ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-[#b6f09c]/55"
          />
        </Link>
      </div>
    </Reveal>
  )
}

/* --------------------------------------------------------------- */
/*  Page                                                           */
/* --------------------------------------------------------------- */
export default function Home() {
  const [timelineRef, timelineInView] = useInView(0.25)

  return (
    <SiteLayout>
      <style>{ANIMATION_STYLES}</style>
      <ScrollProgress />

      <PageMeta
        title="Renewable Energy Land & Project Solutions"
        description="RVM Renewable Energy Private Limited provides land, wind and solar project support, documentation and liaisoning."
      />

      {/* HERO */}
      <div className="relative -mt-6 md:-mt-8">
        <HeroSection />
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-[1] -mt-[90px] h-[90px] bg-gradient-to-b from-transparent to-[#faf8f3]"
        />
      </div>

      {/* ─────────── ABOUT ─────────── */}
      <section className="content-section home-intro mx-auto grid w-[min(1200px,calc(100%-2.5rem))] items-center gap-10 py-[clamp(3.5rem,7vw,6rem)] md:grid-cols-2 md:gap-[clamp(2rem,5vw,4rem)]">
        <Reveal variant="left">
          <div
            aria-hidden="true"
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#0d2a1f] via-[#103a2a] to-[#145338] shadow-[0_30px_60px_-30px_rgba(13,42,31,0.55)] md:aspect-[4/5]"
          >
            <WindScene />
            <span className="absolute bottom-4 left-4 rounded-full bg-[#b6f09c] px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#0d2a1f] shadow-lg">
              Renewable
            </span>
          </div>
        </Reveal>

        <Reveal variant="right" delay={100}>
          <p className="section-label mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1b6b48]">
            About RVM
          </p>
          <h2 className="mb-4 text-[clamp(1.75rem,3.2vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10201a]">
            {companyProfile.tagline}
          </h2>
          <p className="mb-6 text-base leading-[1.7] text-[#33473d]">{companyProfile.overview}</p>

          <div className="mb-7 grid gap-2.5">
            <span className="flex items-center gap-2.5 rounded-[10px] border border-[rgba(27,107,72,0.1)] bg-[rgba(27,107,72,0.06)] px-3.5 py-2.5 text-[0.95rem] font-medium text-[#33473d] transition-transform duration-200 hover:translate-x-1">
              <Building2 size={16} aria-hidden="true" className="text-[#1b6b48]" />
              Land &amp; project development
            </span>
            <span className="flex items-center gap-2.5 rounded-[10px] border border-[rgba(27,107,72,0.1)] bg-[rgba(27,107,72,0.06)] px-3.5 py-2.5 text-[0.95rem] font-medium text-[#33473d] transition-transform duration-200 hover:translate-x-1">
              <Wind size={16} aria-hidden="true" className="text-[#1b6b48]" />
              Wind &amp; solar project support
            </span>
            <span className="flex items-center gap-2.5 rounded-[10px] border border-[rgba(27,107,72,0.1)] bg-[rgba(27,107,72,0.06)] px-3.5 py-2.5 text-[0.95rem] font-medium text-[#33473d] transition-transform duration-200 hover:translate-x-1">
              <FileText size={16} aria-hidden="true" className="text-[#1b6b48]" />
              Documentation &amp; liaisoning
            </span>
          </div>

          <ArrowLink to="/about">Get to know RVM</ArrowLink>
        </Reveal>
      </section>

      {/* ─────────── STATS STRIP (with count-up) ─────────── */}
      <StatsStrip />

      {/* ─────────── VISION + MISSION ─────────── */}
      <section className="rvm-purpose-section relative isolate overflow-hidden py-24 text-white md:py-32">
        <div aria-hidden="true" className="rvm-purpose-grid pointer-events-none absolute inset-0" />
        <span aria-hidden="true" className="rvm-purpose-orb rvm-purpose-orb-one" />
        <span aria-hidden="true" className="rvm-purpose-orb rvm-purpose-orb-two" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-20 top-16 select-none font-serif text-[clamp(12rem,28vw,25rem)] font-semibold leading-none text-white/[0.025]">
          RVM
        </span>

        <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
          <Reveal className="mb-14 max-w-3xl md:mb-20">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#b6f09c]/20 bg-white/[0.04] px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#b6f09c] shadow-[0_0_14px_#b6f09c]" />
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.24em] text-[#b6f09c]">What drives us</span>
            </div>
            <h2 className="max-w-[17ch] text-[clamp(2.3rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white">
              Purpose that moves <span className="text-[#b6f09c]">progress.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/60 md:text-lg">
              A clear vision. A committed mission. A thoughtful approach to renewable energy projects.
            </p>
          </Reveal>

          <div className="grid items-stretch gap-7 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
            {/* VISION */}
            <Reveal variant="left">
              <article className="rvm-vision-card group relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[#102f23]/80 p-7 shadow-[0_35px_100px_-45px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-10 lg:min-h-[610px]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_24%,rgba(182,240,156,0.18),transparent_35%),linear-gradient(145deg,rgba(255,255,255,0.07),transparent_48%)]" />
                <div aria-hidden="true" className="rvm-vision-sheen pointer-events-none absolute -inset-y-1/2 -left-1/2 w-1/2 rotate-[22deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.25em] text-[#b6f09c]">01 / Our vision</p>
                    <p className="mt-2 text-sm text-white/45">The future we work towards</p>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#b6f09c]/20 bg-[#b6f09c]/10 text-[#b6f09c] shadow-[0_0_35px_rgba(182,240,156,0.12)] transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                    <Compass size={22} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="rvm-globe-stage relative mx-auto my-5 aspect-square w-full max-w-[330px]" aria-hidden="true">
                  <div className="rvm-globe-orbit rvm-globe-orbit-a" />
                  <div className="rvm-globe-orbit rvm-globe-orbit-b" />
                  <div className="rvm-globe-orbit rvm-globe-orbit-c" />
                  <div className="rvm-globe-core">
                    <div className="rvm-globe-land" />
                    <div className="rvm-globe-highlight" />
                  </div>
                  <span className="rvm-globe-satellite rvm-globe-satellite-one"><Wind size={17} /></span>
                  <span className="rvm-globe-satellite rvm-globe-satellite-two"><Sun size={16} /></span>
                  <span className="rvm-globe-satellite rvm-globe-satellite-three"><span /></span>
                  <span className="rvm-globe-spark rvm-globe-spark-one" />
                  <span className="rvm-globe-spark rvm-globe-spark-two" />
                </div>

                <div className="relative z-10">
                  <span className="mb-4 block h-px w-16 bg-gradient-to-r from-[#b6f09c] to-transparent" />
                  <blockquote className="max-w-[34ch] text-[clamp(1.35rem,2.5vw,2rem)] font-medium leading-[1.38] tracking-[-0.025em] text-white">
                    {companyProfile.vision}
                  </blockquote>
                  <p className="mt-6 text-[0.66rem] font-bold uppercase tracking-[0.22em] text-white/35">Our guiding vision</p>
                </div>
              </article>
            </Reveal>

            {/* MISSION */}
            <Reveal variant="right" delay={140}>
              <div className="rvm-mission-panel relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 shadow-[0_35px_100px_-55px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-10">
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#b6f09c]/[0.08] blur-3xl" />
                <div className="relative z-10 mb-9 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.25em] text-[#b6f09c]">02 / Our mission</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">How we make it happen.</h3>
                  </div>
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#b6f09c] sm:flex">
                    <Workflow size={22} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="relative z-10 space-y-3">
                  {companyProfile.mission.map((item, i) => {
                    const MissionIcon = [Compass, Workflow, Building2, FileText, Wind, Sun][i % 6]
                    return (
                      <article
                        key={item}
                        className="rvm-mission-card group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.085] to-white/[0.025] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#b6f09c]/35 hover:bg-white/[0.09] hover:shadow-[0_18px_45px_-25px_rgba(0,0,0,0.9)] sm:gap-5 sm:p-6"
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <span className="rvm-mission-number relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#b6f09c]/20 bg-[#b6f09c]/[0.09] text-[#b6f09c] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-[#b6f09c] group-hover:text-[#0d2a1f]">
                          <MissionIcon size={19} strokeWidth={1.7} />
                        </span>
                        <div className="relative z-10 min-w-0 flex-1">
                          <div className="mb-2 flex items-center gap-3">
                            <span className="text-[0.64rem] font-bold tracking-[0.2em] text-[#b6f09c]/65">
                              MISSION {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                          </div>
                          <p className="text-[0.94rem] leading-[1.75] text-white/75 transition-colors duration-300 group-hover:text-white sm:text-base">
                            {item}
                          </p>
                        </div>
                        <ArrowUpRight size={17} className="relative z-10 mt-1 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b6f09c]" />
                        <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-[#b6f09c]/[0.08] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </article>
                    )
                  })}
                </div>

                <div className="relative z-10 mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b6f09c] shadow-[0_0_12px_#b6f09c]" />
                  <p className="text-xs font-medium tracking-wide text-white/45">Purpose-led. Progress-focused.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────── CAPABILITIES ─────────── */}
      <section className="rvm-capabilities-section relative overflow-hidden bg-[#f6f7f1] py-24 md:py-32">
        <DotPattern opacity={0.2} color="rgba(27,107,72,0.14)" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.22),transparent_70%)] blur-3xl" />

        <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
          <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <Reveal>
              <SectionEyebrow number="03" label="Capabilities" />
              <p className="mb-4 max-w-2xl text-sm font-semibold uppercase tracking-[0.2em] text-[#1b6b48]">
                From potential to project progress
              </p>
              <h2 className="max-w-[18ch] text-[clamp(2.2rem,4.5vw,3.7rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#10201a]">
                The support behind <span className="text-[#1b6b48]">renewable progress.</span>
              </h2>
            </Reveal>
            <Reveal delay={120} variant="right" className="flex flex-col items-start gap-5 lg:items-end">
              <p className="max-w-sm text-[0.98rem] leading-7 text-[#5d6f66] lg:text-right">
                Explore the capabilities that help connect land, planning and on-ground project requirements.
              </p>
              <ArrowLink to="/capabilities">Explore all capabilities</ArrowLink>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companyProfile.capabilities.map((capability, index) => (
              <CapabilityCard key={capability.id} capability={capability} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── MARQUEE ─────────── */}
      <Marquee />

      {/* ─────────── PROJECTS ─────────── */}
      <section className="rvm-projects-section relative overflow-hidden bg-[#0b2118] py-24 text-white md:py-32">
        <span aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(27,107,72,0.32),transparent_70%)] blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.12),transparent_70%)] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(rgba(182,240,156,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(182,240,156,.35) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />

        <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b6f09c]/40 text-[0.7rem] font-bold text-[#b6f09c]">04</span>
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-[#b6f09c]">Projects</span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#b6f09c]/35 to-transparent" />
              </div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#b6f09c]">
                Places. Potential. Progress.
              </p>
              <h2 className="max-w-[17ch] text-[clamp(2.2rem,4.5vw,3.7rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
                A closer look at <span className="text-[#b6f09c]">project locations.</span>
              </h2>
            </Reveal>
            <Reveal delay={120} variant="right" className="flex flex-col items-start gap-5 lg:items-end">
              <p className="max-w-sm text-[0.98rem] leading-7 text-white/55 lg:text-right">
                Browse the locations listed in RVM's project records and explore the wider project portfolio.
              </p>
              <Link to="/projects" className="group inline-flex items-center gap-2 border-b border-[#b6f09c]/45 pb-1 text-sm font-semibold text-[#b6f09c] transition-colors hover:border-[#b6f09c] hover:text-white">
                View all projects <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectLocations.map((location, i) => (
              <Reveal key={location.id} variant="zoom" delay={i * 90}>
                <article className="rvm-project-card group relative h-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#f8f8f2] text-[#10201a] shadow-[0_24px_60px_-35px_rgba(0,0,0,0.7)] transition-all duration-500 hover:-translate-y-2 hover:border-[#b6f09c]/55 hover:shadow-[0_35px_75px_-35px_rgba(0,0,0,0.85)]">
                  <div className="relative h-52 overflow-hidden bg-[#163b2b] sm:h-60">
                    <ImageReveal
                      src={PROJECT_IMAGES[i % PROJECT_IMAGES.length]}
                      alt="Renewable energy project landscape"
                      delay={i * 60}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* Lighter top gradient (tags already have backdrop-blur) */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071b13]/70 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-white/30 bg-[#071b13]/55 px-3 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full border border-white/25 bg-[#071b13]/55 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/95 backdrop-blur-md">
                      Project location
                    </span>
                    <span aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-[#b6f09c]/60" />
                  </div>
                  <div className="relative p-3 sm:p-4">
                    <ProjectCard location={location} />
                  </div>
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[#b6f09c]/25 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
            <p className="text-sm text-white/45">Renewable energy imagery is illustrative; project information remains based on RVM's records.</p>
            <Link to="/projects" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#b6f09c] transition-colors hover:text-white">
              Explore project records <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────── TIMELINE ─────────── */}
      <section className="relative overflow-hidden bg-[#0d2a1f] py-24 text-white md:py-32">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.15),transparent_70%)] blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.08),transparent_70%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'radial-gradient(circle, #b6f09c 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
          <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b6f09c]/40 text-[0.7rem] font-bold text-[#b6f09c]">
                  05
                </span>
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-[#b6f09c]">
                  Project execution
                </span>
              </div>
              <h2 className="max-w-[22ch] text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                Support across the project lifecycle.
              </h2>
            </Reveal>
            <Reveal delay={120} variant="right" className="max-w-md text-[0.98rem] leading-relaxed text-white/60 lg:col-span-5 lg:justify-self-end">
              Stages reflect the capabilities described in RVM's company presentation.
            </Reveal>
          </div>

          <div ref={timelineRef} className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[18px] hidden h-px bg-[#b6f09c]/10 lg:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-[18px] hidden h-px bg-gradient-to-r from-transparent via-[#b6f09c]/70 to-[#b6f09c]/20 lg:block"
              style={{
                width: timelineInView ? '100%' : '0%',
                transition: 'width 2s cubic-bezier(0.22, 0.61, 0.36, 1)',
              }}
            />

            <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {executionStages.map(([number, title, body], i) => (
                <li
                  key={number}
                  className="group relative pt-0"
                  style={{
                    opacity: timelineInView ? 1 : 0,
                    transform: timelineInView ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 700ms cubic-bezier(0.22,0.61,0.36,1), transform 700ms cubic-bezier(0.22,0.61,0.36,1)',
                    transitionDelay: `${i * 140}ms`,
                  }}
                >
                  <span className="mb-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#b6f09c]/30 bg-[#0d2a1f] text-[0.7rem] font-bold text-[#b6f09c] transition-all duration-300 group-hover:scale-110 group-hover:border-[#b6f09c] group-hover:bg-[#b6f09c] group-hover:text-[#0d2a1f]">
                    {number}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
                  <p className="text-[0.94rem] leading-relaxed text-white/55">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ─────────── LEADERSHIP ─────────── */}
      <section className="relative overflow-hidden bg-white py-24 md:py-32">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full border border-[#1b6b48]/5"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full border border-[#1b6b48]/5"
        />

        <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <SectionEyebrow number="06" label="Leadership" />
                <h2 className="mb-6 max-w-[16ch] text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#10201a]">
                  Experience guiding RVM's work.
                </h2>
                <p className="mb-8 max-w-sm text-[0.98rem] leading-relaxed text-[#5d6f66]">
                  The team behind RVM's work across renewable project development and delivery.
                </p>
                <ArrowLink to="/leadership">Meet the team</ArrowLink>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {companyProfile.leadership.map(({ name, role }, i) => {
                const initial = name.trim().charAt(0).toUpperCase()
                return (
                  <Reveal key={name} variant="zoom" delay={i * 100}>
                    <div className="group relative overflow-hidden rounded-2xl border border-[rgba(16,32,26,0.08)] bg-[#faf8f3] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(27,107,72,0.25)] hover:bg-white hover:shadow-[0_20px_40px_-20px_rgba(13,42,31,0.25)]">
                      <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#145338] to-[#0d2a1f] text-lg font-semibold text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                        {initial}
                      </span>
                      <p className="mb-1 text-lg font-semibold leading-snug text-[#10201a]">{name}</p>
                      <p className="text-[0.88rem] font-medium text-[#1b6b48]">{role}</p>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.25),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── GALLERY ─────────── */}
      <section className="relative overflow-hidden bg-[#faf8f3] py-24 md:py-32">
        <DotPattern opacity={0.2} color="rgba(27,107,72,0.14)" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(182,240,156,0.15),transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
          <Reveal className="mb-14">
            <SectionEyebrow number="07" label="Gallery" />
            <h2 className="max-w-[24ch] text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#10201a]">
              Work represented in the company presentation.
            </h2>
          </Reveal>

          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal variant="left" className="lg:col-span-4">
              <p className="mb-8 text-[0.98rem] leading-relaxed text-[#33473d]">
                Company-supplied project execution and land documentation imagery.
              </p>
              <ArrowLink to="/gallery">Open gallery</ArrowLink>
            </Reveal>

            <Reveal variant="right" delay={120} className="lg:col-span-8">
              <Link
                to="/gallery"
                aria-label="Open project execution gallery"
                className="group relative block overflow-hidden rounded-3xl shadow-[0_30px_60px_-25px_rgba(13,42,31,0.4)] transition-shadow duration-500 hover:shadow-[0_40px_80px_-25px_rgba(13,42,31,0.55)]"
              >
                <div className="aspect-[16/11] overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#0d2a1f] via-[#103a2a] to-[#145338]">
                  <SolarScene />
                </div>
                <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#b6f09c] group-hover:text-[#0d2a1f]">
                  Open gallery
                  <ArrowUpRight size={14} />
                </span>
                <span aria-hidden="true" className="pointer-events-none absolute left-6 top-6 h-2 w-2 rounded-full bg-[#b6f09c] rvm-pulse-dot" />
                <span aria-hidden="true" className="pointer-events-none absolute left-12 top-6 h-1.5 w-1.5 rounded-full bg-[#b6f09c] rvm-pulse-dot" style={{ animationDelay: '0.8s' }} />
                <span aria-hidden="true" className="pointer-events-none absolute left-6 top-11 h-1.5 w-1.5 rounded-full bg-[#b6f09c] rvm-pulse-dot" style={{ animationDelay: '1.6s' }} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Have a project in mind?"
        text="Contact RVM to discuss land, project development or infrastructure requirements."
      />
    </SiteLayout>
  )
}