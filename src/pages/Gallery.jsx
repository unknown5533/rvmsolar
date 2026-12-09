import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ArrowDown } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import { SectionHeading } from '../components/PageSections.jsx'
import PageMeta from '../components/PageMeta.jsx'
import { companyImages } from '../data/company.js'
import Reveal from '../components/Reveal.jsx'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const galleryItems = [
  { src: companyImages.presentationCover, category: 'Company profile', alt: 'RVM Renewable Energy company profile cover, supplied as a presentation slide.' },
  { src: companyImages.projectExecutionGallery, category: 'Project execution', alt: 'Project execution and land documentation collage supplied in the RVM company presentation.' },
  { src: companyImages.landDocumentationTeam, category: 'Land documentation', alt: 'Land documentation team photograph supplied in the RVM company presentation.' },
]

export default function Gallery() {
  const reducedMotion = useReducedMotion()
  const [category, setCategory] = useState('All images')
  const [imageIndex, setImageIndex] = useState(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const visibleItems = useMemo(() => category === 'All images' ? galleryItems : galleryItems.filter((item) => item.category === category), [category])
  const activeImage = imageIndex === null ? null : galleryItems[imageIndex]
  const visibleIndices = useMemo(() => visibleItems.map((item) => galleryItems.indexOf(item)), [visibleItems])
  const moveImage = useCallback((direction) => {
    const currentPosition = visibleIndices.indexOf(imageIndex)
    const nextPosition = (currentPosition + direction + visibleIndices.length) % visibleIndices.length
    setImageIndex(visibleIndices[nextPosition])
  }, [imageIndex, visibleIndices])
  const closeLightbox = useCallback(() => {
    setImageIndex(null)
    window.setTimeout(() => openerRef.current?.focus(), 0)
  }, [])

  useEffect(() => {
    if (!activeImage) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    function handleKeyDown(event) {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') moveImage(-1)
      if (event.key === 'ArrowRight') moveImage(1)
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll('button:not(:disabled)')
        if (!controls?.length) return
        if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls[controls.length - 1].focus() }
        else if (!event.shiftKey && document.activeElement === controls[controls.length - 1]) { event.preventDefault(); controls[0].focus() }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeImage, closeLightbox, moveImage])

  return <SiteLayout><PageMeta title="RVM Project Execution Gallery" description="View company presentation and project execution imagery supplied by RVM Renewable Energy." />
    <section className="editorial-hero gallery-editorial-hero"><div className="editorial-hero-copy"><p className="section-label">Gallery · Company source material</p><h1>A visual record of <em>RVM’s</em> company profile.</h1><p>Browse the company and project execution imagery supplied in RVM’s presentation. Portfolio records do not include separate project-site photographs.</p><a className="underlined-link" href="#visual-library">Enter the visual library <ArrowDown size={16}/></a></div><div className="gallery-hero-collage"><img className="gallery-collage-main" src="/reference/project-execution-gallery.jpg" alt="Project execution and land documentation collage supplied in RVM presentation." fetchPriority="high"/><img className="gallery-collage-side" src="/reference/land-documentation-team.jpg" alt="Land documentation team image from RVM company materials."/><img className="gallery-collage-cover" src="/reference/ppt-slide-1.jpg" alt="RVM company presentation cover."/><span>Company presentation imagery</span></div><span className="editorial-hero-index">04 / GALLERY</span></section>
    <section className="gallery-context"><div><p className="section-label">About these images</p><h2>Supplied company material, presented in context.</h2></div><p>The gallery contains a presentation cover, a project execution collage and a land documentation team image. Captions identify their source and content without assigning them to a specific project location.</p></section>
    <section className="content-section gallery-page-section" id="visual-library"><div className="gallery-heading"><Reveal><SectionHeading eyebrow="Visual library" title="Select an image to view it." /></Reveal><label className="filter-control">Filter by category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>All images</option>{[...new Set(galleryItems.map((item) => item.category))].map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="gallery-grid"><AnimatePresence mode="popLayout">{visibleItems.map((item,index) => <motion.div className="gallery-reveal" key={item.src} layout={!reducedMotion} initial={reducedMotion?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={reducedMotion?undefined:{opacity:0,scale:.98}} transition={{duration:.28,delay:index*.04}}><button className="gallery-item" type="button" onClick={(event) => { openerRef.current = event.currentTarget; setImageIndex(galleryItems.indexOf(item)) }}><img src={item.src} alt={item.alt} loading="lazy" decoding="async"/><span><small>{item.category}</small>{item.alt}</span></button></motion.div>)}</AnimatePresence></div></section>
    <AnimatePresence>{activeImage && <motion.div className="gallery-lightbox" role="presentation" onClick={closeLightbox} initial={reducedMotion?false:{opacity:0}} animate={{opacity:1}} exit={reducedMotion?undefined:{opacity:0}} transition={{duration:reducedMotion?0:.2}}><motion.div className="gallery-dialog" role="dialog" aria-modal="true" aria-label={activeImage.alt} tabIndex="-1" ref={dialogRef} onClick={(event) => event.stopPropagation()} initial={reducedMotion?false:{opacity:0,scale:.975,y:10}} animate={{opacity:1,scale:1,y:0}} exit={reducedMotion?undefined:{opacity:0,scale:.985,y:5}} transition={{duration:reducedMotion?0:.24}}><div className="gallery-dialog-controls"><button type="button" aria-label="Previous image" onClick={() => moveImage(-1)}><ChevronLeft/></button><span aria-live="polite">{visibleIndices.indexOf(imageIndex) + 1} of {visibleItems.length} · {activeImage.category}</span><button type="button" aria-label="Next image" onClick={() => moveImage(1)}><ChevronRight/></button><button type="button" aria-label="Close image viewer" onClick={closeLightbox}><X/></button></div><img src={activeImage.src} alt={activeImage.alt}/><p>{activeImage.alt}</p></motion.div></motion.div>}</AnimatePresence>
  </SiteLayout>
}
