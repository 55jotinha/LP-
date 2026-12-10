import { siteConfig } from '../config'
import { QuoteButton } from './QuoteButton'
import ServiceIcon from './ServiceIcon'

export default function Services() {
  return (
    <section className="section services" id="servicos" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">NOSSAS ESPECIALIDADES</p>
          <h2 id="services-title">Seu veículo merece um <br /><em>cuidado extraordinário.</em></h2>
          <p>Soluções especializadas para recuperar, proteger e preservar a beleza do seu automóvel.</p>
        </div>
        <div className="services__grid">
          {siteConfig.services.map((service, index) => (
            <article className="service-card" key={service.id}>
              <div className="service-card__top">
                <ServiceIcon service={service.id} />
                <span className="service-card__index">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <QuoteButton variant="text" service={service.title}>SOLICITAR ORÇAMENTO</QuoteButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
