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
    name: 'PerfectdetailCar',
    logo: asset('perfectdetailcar-logo.png'),
    primary: '#16A7DF',
    secondary: '#69C8EC',
  },
  seo: {
    title: 'PerfectdetailCar | Detalhamento automotivo',
    description: 'Restauração, proteção e cuidado especializado para cada detalhe do seu veículo.',
    image: asset('hero/hero-porsche.webp'),
    url: '',
    city: 'Brasília',
    region: 'DF',
    indexable: false,
  },
  contact: {
    whatsapp: '5561993982040',
    instagram: '',
    address: 'Ceilândia Norte, CEP 72270-102',
    hours: '',
    mapsUrl: 'https://maps.app.goo.gl/o74yxsGDPoiouHyw6',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=-15.8057981,-48.1389985&output=embed',
  },
  copy: {
    heroEyebrow: 'PERFECTDETAILCAR · DETALHAMENTO AUTOMOTIVO',
    heroTitleFirst: 'PERFEIÇÃO EM',
    heroTitleSecond: 'CADA DETALHE.',
    heroDescription: 'Muito além da lavagem. Restauramos, protegemos e valorizamos cada detalhe do seu veículo com técnicas especializadas e produtos de alta performance.',
    aboutFirst: 'Acreditamos que cada veículo merece um cuidado que vai além do convencional. Nosso trabalho combina precisão, conhecimento técnico e atenção aos detalhes para preservar, restaurar e valorizar aquilo que torna seu automóvel único.',
    aboutSecond: 'Cada procedimento é pensado para oferecer o tratamento adequado às características e necessidades do seu veículo, respeitando seus materiais e acabamento.',
  },
  images: {
    hero: asset('hero/bmw-branca-hero.png'),
    about: asset('about/bodywork-detail.webp'),
    portfolio: asset('portfolio/bmw-detalhe.jpg'),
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
    { image: asset('portfolio/haval-lateral.jpg'), alt: 'Haval cinza visto pela lateral no estúdio PerfectdetailCar', caption: 'Haval · lateral' },
    { image: asset('portfolio/haval-frente.jpg'), alt: 'Haval cinza visto de frente no estúdio PerfectdetailCar', caption: 'Haval · frente' },
    { image: asset('portfolio/mercedes-traseira.jpg'), alt: 'Mercedes vermelha vista pela traseira no estúdio PerfectdetailCar', caption: 'Mercedes · traseira' },
    { image: asset('portfolio/mercedes-frente.jpg'), alt: 'Mercedes vermelha vista de frente no estúdio PerfectdetailCar', caption: 'Mercedes · frente' },
    { image: asset('portfolio/bmw-detalhe.jpg'), alt: 'Detalhe do farol e da pintura de uma BMW branca', caption: 'BMW · detalhe' },
    { image: asset('portfolio/bmw-frente.jpg'), alt: 'BMW branca vista de frente no estúdio PerfectdetailCar', caption: 'BMW · frente' },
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
