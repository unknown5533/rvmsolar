import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Capabilities from './pages/Capabilities.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Leadership from './pages/Leadership.jsx'
import Gallery from './pages/Gallery.jsx'
import Careers from './pages/Careers.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/capabilities" element={<Capabilities />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/projects/:projectId" element={<ProjectDetail />} />
    <Route path="/leadership" element={<Leadership />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/careers" element={<Careers />} />
    <Route path="/contact" element={<Contact />} />
  </Routes></BrowserRouter>
}
