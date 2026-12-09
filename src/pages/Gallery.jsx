import { useState } from 'react'
import SiteLayout from '../components/SiteLayout.jsx'
import { PageHero, SectionHeading } from '../components/PageSections.jsx'
import { projectLocations } from '../data/projects.js'

const slides = [
  { src: '/reference/ppt-slide-1.jpg', alt: 'RVM Renewable Energy company presentation cover' },
  { src: '/reference/Maharashtra’s Renewable Energy Future.png', alt: 'Maharashtra renewable energy reference visual' },
]

export default function Gallery() {
  const [image, setImage] = useState(null)
  return <SiteLayout><PageHero eyebrow="Gallery" title="A view of our renewable energy work." intro="Company and project visuals available in the supplied reference material." />
    <section className="content-section"><SectionHeading eyebrow="Visual library" title="Company and project imagery." /><div className="gallery-grid">{slides.map((slide) => <button className="gallery-item" type="button" key={slide.src} onClick={() => setImage(slide)}><img src={slide.src} alt={slide.alt}/><span>{slide.alt}</span></button>)}{projectLocations.map((location) => <article className="gallery-project" key={location.id}><span>{location.name}</span><p>{location.location}</p><small>Project imagery to be supplied</small></article>)}</div></section>
    {image && <div className="gallery-lightbox" role="presentation" onClick={() => setImage(null)}><div role="dialog" aria-modal="true" aria-label={image.alt} onClick={(event) => event.stopPropagation()}><button type="button" onClick={() => setImage(null)}>Close</button><img src={image.src} alt={image.alt}/><p>{image.alt}</p></div></div>}
  </SiteLayout>
}
