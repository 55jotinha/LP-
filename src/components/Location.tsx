import { ArrowRight, Clock3, MapPin } from 'lucide-react'
import { siteConfig } from '../config'
import './Location.css'

function mapsLink(value: string) {
  try {
    const url = new URL(value)
    const google = /^(?:(?:www|maps)\.)?google\.(?:com|com\.br)$/.test(url.hostname)
    const mapsPage = google && (url.pathname.startsWith('/maps') || url.hostname.startsWith('maps.'))
    const shortLink = url.hostname === 'maps.app.goo.gl' || (url.hostname === 'goo.gl' && url.pathname.startsWith('/maps/'))
    if (url.protocol === 'https:' && (mapsPage || shortLink)) return url
  } catch {
    // Empty and incomplete settings use the demonstration state.
  }
}

export default function Location() {
  const { brand, contact, seo } = siteConfig
  const address = contact.address.trim()
  const city = [seo.city, seo.region].filter(Boolean).join(' – ')
  const destination = address && encodeURIComponent([address, city].filter(Boolean).join(', '))
  const route = mapsLink(contact.mapsUrl)?.href || (destination && `https://www.google.com/maps/dir/?api=1&destination=${destination}`)
  const embed = mapsLink(contact.mapsEmbedUrl)
  const embedUrl = embed && (embed.pathname.startsWith('/maps/embed') || embed.searchParams.get('output') === 'embed')
    ? embed.href
    : destination && `https://maps.google.com/maps?q=${destination}&output=embed`

  return (
    <section id="localizacao" className="section location" aria-labelledby="location-title">
      <div className="container location__layout">
        <div>
          <div className="section-heading">
            <p className="eyebrow">ONDE ESTAMOS</p>
            <h2 id="location-title">Seu próximo cuidado começa aqui.</h2>
            <p>Venha conhecer nosso espaço e descubra uma experiência de cuidado automotivo feita para quem valoriza cada detalhe.</p>
          </div>
          <h3 className="location__name">{brand.name}</h3>
          <address><MapPin size={18} aria-hidden="true" /><span>{address || 'Endereço a confirmar'}{city && <><br />{city}</>}</span></address>
          <p className="location__hours"><Clock3 size={18} aria-hidden="true" />{contact.hours || 'Horário de funcionamento a confirmar'}</p>
          {route
            ? <a className="button button--gold" href={route} target="_blank" rel="noopener noreferrer">TRAÇAR ROTA <ArrowRight size={17} /></a>
            : <button className="button button--gold" disabled>TRAÇAR ROTA <ArrowRight size={17} /></button>}
        </div>
        <div className="location__map">
          {embedUrl
            ? <iframe title={`Localização de ${brand.name} no Google Maps`} src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            : <div className="location__example">
                <MapPin size={28} strokeWidth={1.4} aria-hidden="true" />
                <strong>{route ? 'Localização no Google Maps' : 'Localização a configurar'}</strong>
                <span>{route ? 'Use Traçar rota para abrir a localização.' : 'O mapa estará disponível quando o endereço for informado.'}</span>
              </div>}
        </div>
      </div>
    </section>
  )
}
