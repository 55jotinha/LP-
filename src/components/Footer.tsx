import { Instagram, MapPin, Clock3, MessageCircle } from 'lucide-react'
import { siteConfig, whatsappUrl, generalQuoteMessage } from '../config'
import { QuoteButton } from './QuoteButton'

export default function Footer() {
  const whatsApp = whatsappUrl(generalQuoteMessage)
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <a href="#inicio" className="brand">{siteConfig.brand.logo ? <img src={siteConfig.brand.logo} alt="" /> : <span className="brand__monogram" aria-hidden="true">E<span>A</span></span>}<span>{siteConfig.brand.name}</span></a>
          <p>Estética automotiva com precisão, cuidado e respeito a cada detalhe do seu veículo.</p>
        </div>
        <div className="site-footer__column"><h3>Navegação</h3><a href="#inicio">Início</a><a href="#servicos">Serviços</a><a href="#resultados">Resultados</a><a href="#sobre">Sobre nós</a><a href="#portfolio">Galeria</a><a href="#contato">Contato</a></div>
        <div className="site-footer__column"><h3>Especialidades</h3>{siteConfig.services.map(service => <a href="#servicos" key={service.id}>{service.title}</a>)}</div>
        <div className="site-footer__column site-footer__contact"><h3>Contato</h3>
          {whatsApp ? <a href={whatsApp} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp</a> : <QuoteButton variant="text"><MessageCircle size={16} />WHATSAPP</QuoteButton>}
          {siteConfig.contact.instagram ? <a href={siteConfig.contact.instagram} target="_blank" rel="noreferrer"><Instagram size={16} />Instagram</a> : <span><Instagram size={16} />Instagram a configurar</span>}
          <span><MapPin size={16} />{siteConfig.contact.address || 'Endereço a configurar'}</span>
          <span><Clock3 size={16} />{siteConfig.contact.hours || 'Horário a configurar'}</span>
        </div>
      </div>
      <div className="container site-footer__bottom"><span>© {new Date().getFullYear()} {siteConfig.brand.name}. Direitos reservados.</span><span>Desenvolvido por <strong>Jump Co.</strong></span></div>
    </footer>
  )
}
