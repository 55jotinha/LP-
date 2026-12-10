export type Service = {
  id: string
  title: string
  description: string
}

export type GalleryImage = {
  image: string
  alt: string
  caption: string
}

const asset = (path: string) => {
  const isDev = typeof import.meta.env !== 'undefined' && import.meta.env.DEV
  return isDev ? `/assets/${path}` : `public/assets/${path}`
}

export const siteConfig = {
  brand: {
    name: 'ESTÉTICA AUTOMOTIVA',
    logo: asset('brand-sports-car.svg'),
    primary: '#D4AF37',
    secondary: '#B89345',
  },
  seo: {
    title: 'Estética Automotiva | Estética automotiva premium',
    description: 'Restauração, proteção e cuidado especializado para cada detalhe do seu veículo.',
    image: asset('hero/hero-porsche.webp'),
    url: '',
    city: '',
    region: '',
    indexable: false,
  },
  contact: {
    whatsapp: '',
    instagram: '',
    address: '',
    hours: '',
    mapsUrl: '',
    mapsEmbedUrl: '',
  },
  copy: {
    heroEyebrow: 'ESTÉTICA AUTOMOTIVA PREMIUM',
    heroTitleFirst: 'PERFEIÇÃO EM',
    heroTitleSecond: 'CADA DETALHE.',
    heroDescription: 'Muito além da lavagem. Restauramos, protegemos e valorizamos cada detalhe do seu veículo com técnicas especializadas e produtos de alta performance.',
    aboutFirst: 'Acreditamos que cada veículo merece um cuidado que vai além do convencional. Nosso trabalho combina precisão, conhecimento técnico e atenção aos detalhes para preservar, restaurar e valorizar aquilo que torna seu automóvel único.',
    aboutSecond: 'Cada procedimento é pensado para oferecer o tratamento adequado às características e necessidades do seu veículo, respeitando seus materiais e acabamento.',
  },
  images: {
    hero: asset('hero/bmw-serie-3.webp'),
    about: asset('about/bodywork-detail.webp'),
    portfolio: asset('hero/portfolio-civic-g9.webp'),
    final: asset('hero/final-cta.webp'),
    comparisonBefore: asset('results/bmw-antes.jpg'),
    comparisonAfter: asset('results/bmw-depois.jpg'),
  },
  services: [
    { id: 'polimento-tecnico', title: 'Polimento técnico', description: 'Recupere o brilho da pintura e reduza marcas, riscos superficiais e imperfeições que comprometem o acabamento do seu veículo.' },
    { id: 'vitrificacao', title: 'Vitrificação', description: 'Proteção prolongada, brilho intenso e maior resistência contra agentes externos, preservando a beleza da pintura.' },
    { id: 'higienizacao-interna', title: 'Higienização interna', description: 'Limpeza profunda e cuidadosa de bancos, carpetes e superfícies, renovando cada detalhe do interior.' },
    { id: 'lavagem-detalhada', title: 'Lavagem detalhada', description: 'Um processo minucioso que vai além da lavagem convencional, proporcionando limpeza e acabamento superior.' },
    { id: 'protecao-pintura', title: 'Proteção de pintura', description: 'Tratamentos especializados para preservar o acabamento e proteger a pintura contra os desafios do dia a dia.' },
    { id: 'revitalizacao-farois', title: 'Revitalização de faróis', description: 'Recupere a transparência, a aparência e a eficiência dos faróis do seu veículo.' },
  ] as const satisfies readonly Service[],
  gallery: [
    { image: asset('hero/hero-porsche.webp'), alt: 'Carro esportivo grafite em estúdio de estética automotiva', caption: 'Forma & reflexo' },
    { image: asset('services/polimento-tecnico.webp'), alt: 'Polimento técnico de pintura automotiva', caption: 'Precisão no acabamento' },
    { image: asset('services/higienizacao-interna.webp'), alt: 'Detalhe da limpeza de interior automotivo', caption: 'Cuidado por dentro' },
    { image: asset('services/protecao-pintura.webp'), alt: 'Aplicação de proteção na pintura escura', caption: 'Proteção em cada curva' },
    { image: asset('services/lavagem-detalhada.webp'), alt: 'Carro coberto por espuma durante lavagem detalhada', caption: 'Ritual de cuidado' },
    { image: asset('services/revitalizacao-farois.webp'), alt: 'Restauração de farol em andamento', caption: 'Detalhes que transformam' },
  ] as GalleryImage[],
  reviews: [] as { name: string; text: string; rating: number }[],
}

export const generalQuoteMessage = 'Olá! Conheci vocês pelo site e gostaria de solicitar um orçamento para meu veículo.'

export function serviceQuoteMessage(title: string) {
  return `Olá! Conheci vocês pelo site e gostaria de saber mais sobre o serviço de ${title.toLocaleLowerCase('pt-BR')}.`
}

export function whatsappUrl(message: string) {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, '')
  if (!/^\d{10,15}$/.test(number)) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
