import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import BeforeAfter from './components/BeforeAfter'
import About from './components/About'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Reviews from './components/Reviews'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import { QuoteProvider } from './components/QuoteButton'
import { siteConfig, whatsappUrl, generalQuoteMessage } from './config'
import { MessageCircle } from 'lucide-react'

function updateMeta(name: string, content: string, property = false) {
  const attr = property ? 'property' : 'name'
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, name)
    document.head.appendChild(tag)
  }
  tag.content = content
}

export default function App() {
  useEffect(() => {
    const { brand, seo } = siteConfig
    document.documentElement.style.setProperty('--gold', brand.primary)
    document.documentElement.style.setProperty('--gold-dark', brand.secondary)
    document.title = seo.title
    const locationText = [seo.city, seo.region].filter(Boolean).join(', ')
    const description = locationText ? `${seo.description} Em ${locationText}.` : seo.description
    updateMeta('description', description)
    updateMeta('robots', seo.indexable ? 'index, follow' : 'noindex, nofollow')
    updateMeta('og:type', 'website', true)
    updateMeta('og:title', seo.title, true)
    updateMeta('og:description', description, true)
    updateMeta('og:image', new URL(seo.image, seo.url || document.baseURI).href, true)
    updateMeta('og:locale', 'pt_BR', true)
    if (seo.url) updateMeta('og:url', seo.url, true)
  }, [])

  const whatsApp = whatsappUrl(generalQuoteMessage)

  return <QuoteProvider>
    <svg className="logo-filter-definition" aria-hidden="true" focusable="false" width="0" height="0"><filter id="logo-ink-to-white" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 -1 0 1  0 0 -0.35 0 1  0 0 0 0 1  0 0 0 1 0" /></filter></svg>
    <Header />
    <main><Hero /><Services /><BeforeAfter /><About /><Location /><Gallery /><Reviews /><FinalCta /></main>
    <Footer />
    {whatsApp && <a className="floating-whatsapp" href={whatsApp} target="_blank" rel="noreferrer" aria-label="Solicitar orçamento pelo WhatsApp"><MessageCircle size={23} /></a>}
  </QuoteProvider>
}
