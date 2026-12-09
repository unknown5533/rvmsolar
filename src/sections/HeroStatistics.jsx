import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HeroStatistics() {
  return <div className="hero-bottom"><p>Renewable energy for India’s changing landscape.</p><Link to="/about">Discover RVM <ArrowDown size={14} /></Link></div>
}
