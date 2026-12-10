import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../config'
import { QuoteButton } from './QuoteButton'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [])

  return (
    <header className={`site-header ${scrolled || open ? 'site-header--solid' : ''}`}>
      <div className="container site-header__inner">
        <a href="#inicio" className="brand" aria-label={`${siteConfig.brand.name}, ir ao início`} onClick={() => setOpen(false)}>
          {siteConfig.brand.logo ? <img src={siteConfig.brand.logo} alt="" /> : <span className="brand__monogram" aria-hidden="true">E<span>A</span></span>}
          <span>{siteConfig.brand.name}</span>
        </a>
        <nav className={`main-nav ${open ? 'main-nav--open' : ''}`} id="main-navigation" aria-label="Navegação principal">
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <QuoteButton className="main-nav__mobile-cta">SOLICITAR ORÇAMENTO</QuoteButton>
        </nav>
        <div className="site-header__actions">
          <QuoteButton className="site-header__cta">SOLICITAR ORÇAMENTO</QuoteButton>
          <button className="menu-toggle icon-button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>
    </header>
  )
}
