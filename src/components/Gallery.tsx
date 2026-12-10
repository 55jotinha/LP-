import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { siteConfig } from '../config'
import './Gallery.css'

export default function Gallery() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lightboxRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([])
  const count = siteConfig.gallery.length

  useEffect(() => {
    if (!open) return
    const body = document.body
    const originalStyle = body.getAttribute('style')
    const scrollX = window.scrollX
    const scrollY = window.scrollY
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = `-${scrollX}px`
    body.style.width = '100%'
    dialogRef.current?.showModal()
    return () => {
      if (originalStyle === null) body.removeAttribute('style')
      else body.setAttribute('style', originalStyle)
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
      triggerRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (selected !== null) lightboxRef.current?.showModal()
  }, [selected])

  function closeImage() {
    const index = selected
    setSelected(null)
    if (index !== null) thumbnailRefs.current[index]?.focus({ preventScroll: true })
  }

  return (
    <section className="section gallery-section" id="portfolio" aria-labelledby="gallery-title">
      <div className="container portfolio-banner">
        <div className="portfolio-banner__content section-heading">
          <p className="eyebrow">NOSSO PORTFÓLIO</p>
          <h2 id="gallery-title">Excelência sob <br /><em>todos os ângulos.</em></h2>
          <p>Conheça veículos atendidos pela PerfectdetailCar e veja de perto os detalhes do nosso trabalho.</p>
          <button className="button button--gold portfolio-banner__button" ref={triggerRef}
            aria-haspopup="dialog" onClick={() => setOpen(true)}>
            Explorar galeria <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
        <img className="portfolio-banner__image" src={siteConfig.images.portfolio}
          alt="Haval cinza no estúdio PerfectdetailCar" loading="lazy" />
      </div>
      <dialog className="portfolio-dialog" ref={dialogRef} onClose={() => setOpen(false)}
        aria-labelledby="portfolio-dialog-title">
        {open && <>
          <div className="portfolio-dialog__header">
            <div><h2 id="portfolio-dialog-title">Nosso portfólio</h2><p>HAVAL · MERCEDES · BMW</p></div>
            <button className="icon-button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Fechar galeria"><X /></button>
          </div>
          <div className="portfolio-dialog__grid">
            {[0, 2, 4].map(start => (
              <div className="portfolio-dialog__pair" key={start}>
                {siteConfig.gallery.slice(start, start + 2).map((item, offset) => {
                  const index = start + offset
                  return <button className="portfolio-thumb" key={item.image}
                    ref={element => { thumbnailRefs.current[index] = element }}
                    onClick={() => setSelected(index)} aria-label={`Ampliar imagem: ${item.caption}`}>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <span>{item.caption}<span aria-hidden="true">+</span></span>
                  </button>
                })}
              </div>
            ))}
          </div>
        </>}
      </dialog>
      <dialog className="portfolio-viewer" ref={lightboxRef} onClose={closeImage}
        aria-label="Imagem ampliada da galeria"
        onKeyDown={event => {
          if (selected === null) return
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            setSelected((selected + (event.key === 'ArrowRight' ? 1 : count - 1)) % count)
          }
        }}>
        {selected !== null && <>
          <div className="portfolio-viewer__header">
            <span>PORTFÓLIO REAL · {selected + 1} / {count}</span>
            <button className="icon-button" autoFocus onClick={() => lightboxRef.current?.close()} aria-label="Fechar imagem ampliada"><X /></button>
          </div>
          <img src={siteConfig.gallery[selected].image} alt={siteConfig.gallery[selected].alt} />
          <div className="portfolio-viewer__controls">
            <button className="icon-button" onClick={() => setSelected((selected + count - 1) % count)} aria-label="Imagem anterior"><ChevronLeft /></button>
            <p aria-live="polite">{siteConfig.gallery[selected].caption}</p>
            <button className="icon-button" onClick={() => setSelected((selected + 1) % count)} aria-label="Próxima imagem"><ChevronRight /></button>
          </div>
        </>}
      </dialog>
    </section>
  )
}

