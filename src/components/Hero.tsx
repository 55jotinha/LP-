import { ArrowDown } from 'lucide-react'
import { siteConfig } from '../config'
import { QuoteButton } from './QuoteButton'

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <img className="hero__image" src={siteConfig.images.hero} alt="" width={1774} height={887} fetchPriority="high" decoding="async" />
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">{siteConfig.copy.heroEyebrow}</p>
          <h1 id="hero-title"><span>{siteConfig.copy.heroTitleFirst}</span><span className="text-gold">{siteConfig.copy.heroTitleSecond}</span></h1>
          <p className="hero__description">{siteConfig.copy.heroDescription}</p>
          <div className="hero__actions">
            <QuoteButton>SOLICITAR ORÇAMENTO</QuoteButton>
            <a href="#servicos" className="button button--outline">CONHECER SERVIÇOS</a>
          </div>
        </div>
      </div>
      <a href="#servicos" className="hero__scroll" aria-label="Rolar para serviços"><span>EXPLORAR</span><ArrowDown size={17} /></a>
      <span className="hero__side-note" aria-hidden="true">CUIDADO ALÉM DO CONVENCIONAL</span>
    </section>
  )
}
