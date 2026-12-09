import { useEffect } from 'react'
import { companyImages, companyProfile } from '../data/company.js'

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}

export default function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = `${title} | ${companyProfile.shortName}`
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    if (companyProfile.website) {
      const shareImage = new URL(companyImages.presentationCover, companyProfile.website).href
      setMeta('property', 'og:image', shareImage)
      setMeta('name', 'twitter:image', shareImage)
    } else {
      document.head.querySelector('meta[property="og:image"]')?.remove()
      document.head.querySelector('meta[name="twitter:image"]')?.remove()
    }

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (companyProfile.website) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.append(canonical)
      }
      canonical.href = new URL(window.location.pathname, companyProfile.website).href
      setMeta('property', 'og:url', canonical.href)
    } else {
      canonical?.remove()
      document.head.querySelector('meta[property="og:url"]')?.remove()
    }
  }, [description, title])

  return null
}
