import { siteConfig } from '../config'

export default function Reviews() {
  if (!siteConfig.reviews.length) return null
  return <section className="section reviews" aria-labelledby="reviews-title"><div className="container"><div className="section-heading"><p className="eyebrow">AVALIAÇÕES</p><h2 id="reviews-title">A confiança de quem <br /><em>valoriza cada detalhe.</em></h2></div><div className="reviews__grid">{siteConfig.reviews.map(review => <blockquote key={`${review.name}-${review.text}`}><p>“{review.text}”</p><footer>{review.name}</footer></blockquote>)}</div></div></section>
}
