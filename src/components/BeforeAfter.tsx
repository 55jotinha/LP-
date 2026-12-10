import { useState } from 'react'
import type { CSSProperties } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { siteConfig } from '../config'

export default function BeforeAfter() {
  const [position, setPosition] = useState(50)
  return (
    <section className="section comparison-section" id="resultados" aria-labelledby="comparison-title">
      <div className="container">
        <div className="comparison-section__intro">
          <div className="section-heading">
            <p className="eyebrow">A TRANSFORMAÇÃO ESTÁ NOS DETALHES</p>
            <h2 id="comparison-title">Resultados que <br /><em>dispensam palavras.</em></h2>
          </div>
          <p>Descubra como técnicas especializadas podem transformar a aparência e preservar o acabamento do seu veículo.</p>
        </div>
        <div className="comparison" style={{ '--split': `${position}%` } as CSSProperties}>
          <img className="comparison__before" src={siteConfig.images.comparisonBefore} alt="BMW 320i branca com sujeira nas rodas e na carroceria antes da limpeza" loading="lazy" />
          <img className="comparison__after" src={siteConfig.images.comparisonAfter} alt="A mesma BMW 320i branca após a limpeza" loading="lazy" />
          <span className="comparison__label comparison__label--after">DEPOIS</span>
          <span className="comparison__label comparison__label--before">ANTES</span>
          <span className="comparison__divider" aria-hidden="true"><span className="comparison__handle"><MoveHorizontal size={22} strokeWidth={1.5} /></span></span>
          <input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Comparar a BMW antes e depois da limpeza" aria-valuetext={`${position}% da foto depois da limpeza visível`} />
        </div>
        <p className="comparison-section__disclaimer">Comparação demonstrativa · BMW 320i antes e depois da limpeza.</p>
      </div>
    </section>
  )
}
