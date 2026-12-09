import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Reveal({ children, className = '', delay = 0, as: Element = 'div' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(node, { autoAlpha: 0, y: 24 }, {
        immediateRender: false,
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        delay,
        ease: 'power2.out',
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
      })
    }, node)
    return () => context.revert()
  }, [delay])
  return <Element ref={ref} className={className}>{children}</Element>
}
