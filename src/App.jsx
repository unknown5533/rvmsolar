import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Capabilities = lazy(() => import('./pages/Capabilities.jsx'))
const Projects = lazy(() => import('./pages/Projects.jsx'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'))
const Leadership = lazy(() => import('./pages/Leadership.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Careers = lazy(() => import('./pages/Careers.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

function RouteLoader() {
  return <div className="route-loader" role="status">Loading RVM Renewable Energy…</div>
}

function RouteFocus() {
  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'auto' })
  }, [])
  return null
}

export default function App() {
  return <BrowserRouter><RouteFocus /><Suspense fallback={<RouteLoader />}><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/capabilities" element={<Capabilities />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/projects/:projectId" element={<ProjectDetail />} />
    <Route path="/leadership" element={<Leadership />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/careers" element={<Careers />} />
    <Route path="/contact" element={<Contact />} />
  </Routes></Suspense></BrowserRouter>
}
