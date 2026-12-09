import { ArrowUpRight } from 'lucide-react'
import '../App.css'
import Brand from '../components/Brand.jsx'
import Navbar from '../components/Navbar.jsx'
import HeroSection from '../sections/HeroSection.jsx'
import ProjectPreview from '../sections/ProjectPreview.jsx'
import VisionTimeline from '../sections/VisionTimeline.jsx'

export default function Home() {
  return <><Navbar/><main><HeroSection/><ProjectPreview/><VisionTimeline/><footer className="site-footer" id="contact"><Brand/><p>RVM Renewable Energy Private Limited</p><a href="#home">Back to top <ArrowUpRight size={14}/></a></footer></main></>
}
