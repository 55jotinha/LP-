import { Focus, Handshake, ScanLine, ShieldCheck } from 'lucide-react'
import { siteConfig } from '../config'

const pillars = [
  { icon: ShieldCheck, title: 'Produtos de alta performance', description: 'Escolhas adequadas para proteger cada superfície.' },
  { icon: ScanLine, title: 'Técnicas especializadas', description: 'Processos precisos para cada necessidade.' },
  { icon: Handshake, title: 'Atendimento personalizado', description: 'O cuidado começa ao entender o seu veículo.' },
  { icon: Focus, title: 'Atenção a cada detalhe', description: 'Acabamento criterioso do início ao fim.' },
]

export default function About() {
  return (
    <>
      <section className="section about" id="sobre" aria-labelledby="about-title">
        <div className="container about__grid">
          <div className="about__visual"><img src={siteConfig.images.about} alt="Imagem ilustrativa dos detalhes da carroceria e da pintura de um automóvel grafite" loading="lazy" /><span className="about__visual-caption">PRECISÃO EM CADA GESTO · IMAGEM ILUSTRATIVA</span></div>
          <div className="about__content">
            <div className="section-heading">
              <p className="eyebrow">NOSSA ESSÊNCIA</p>
              <h2 id="about-title">Mais do que estética. <br /><em>Uma paixão por automóveis.</em></h2>
            </div>
            <p>{siteConfig.copy.aboutFirst}</p>
            <p>{siteConfig.copy.aboutSecond}</p>
            <a href="#portfolio" className="text-link">CONHEÇA NOSSO TRABALHO <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="pillars" aria-label="Nossos diferenciais">
        <div className="container pillars__grid">
          {pillars.map(({ icon: Icon, title, description }) => <div className="pillar" key={title}><Icon size={29} strokeWidth={1.3} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}
        </div>
      </section>
    </>
  )
}
