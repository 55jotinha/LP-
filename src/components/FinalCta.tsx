import { siteConfig } from '../config'
import { QuoteButton } from './QuoteButton'

export default function FinalCta() {
  return (
    <section className="final-cta" id="contato" aria-labelledby="final-cta-title" style={{ backgroundImage: `url(${siteConfig.images.final})` }}>
      <div className="container final-cta__content">
        <p className="eyebrow">SEU VEÍCULO. NOSSA PAIXÃO.</p>
        <h2 id="final-cta-title">Eleve o padrão de cuidado <br /><em>do seu veículo.</em></h2>
        <p>Descubra o tratamento ideal para o seu automóvel. Entre em contato e solicite um orçamento personalizado.</p>
        <QuoteButton>SOLICITAR MEU ORÇAMENTO</QuoteButton>
      </div>
    </section>
  )
}
