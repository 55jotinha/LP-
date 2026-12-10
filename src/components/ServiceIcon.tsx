import type { ReactNode } from 'react'
import type { siteConfig } from '../config'

type ServiceId = (typeof siteConfig.services)[number]['id']

const drawings: Record<ServiceId, ReactNode> = {
  'polimento-tecnico': <>
    <path d="M8 27v-4a9 9 0 0 1 9-9h5l5 3h17a3 3 0 0 1 3 3v4H27l-5 4H8Z" />
    <path d="M12 21a5 5 0 0 1 5-4m14 3h9m7 2c4 0 5 2 5 5M13 28v4h7v-4" />
    <rect x="4" y="32" width="26" height="5" rx="2" />
    <path d="M6 37v3h22v-3m12-6 1.6 4.4L46 37l-4.4 1.6L40 43l-1.6-4.4L34 37l4.4-1.6Z" />
  </>,
  vitrificacao: <>
    <path d="M28 5c-2.4 4.8-10 12.9-10 19a10 10 0 0 0 20 0c0-6.1-7.6-14.2-10-19Z" />
    <path d="M22 24a6 6 0 0 0 6 6m-9 6-14 5 23 7 23-7-14-5M5 45l23 7 23-7" />
  </>,
  'higienizacao-interna': <>
    <rect x="12" y="5" width="10" height="9" rx="3" transform="rotate(-12 17 9.5)" />
    <path d="M16 17c-3 0-5 2-4 6l4 15c.7 3 3 5 6 5h18a4 4 0 0 0 4-4v-3c0-2-2-4-4-4h-9l-5 2-5-14c-.8-2.4-2-3.5-5-3Z" />
    <path d="m16 23 4 13c.5 1.6 2 3 4 3h14m-16 4-2 4m17-4 2 4m-23 1h27m-9-38 1.5 4.5L40 16l-4.5 1.5L34 22l-1.5-4.5L28 16l4.5-1.5Zm12 11v5m-2.5-2.5h5" />
  </>,
  'lavagem-detalhada': <>
    <path d="M12 8c-1.3 2.5-3 4.4-3 6a3 3 0 0 0 6 0c0-1.6-1.7-3.5-3-6Zm15-5c-1.2 2.4-3 4.4-3 6a3 3 0 0 0 6 0c0-1.6-1.8-3.6-3-6Zm15 5c-1.3 2.5-3 4.4-3 6a3 3 0 0 0 6 0c0-1.6-1.7-3.5-3-6Z" />
    <path d="M8 40H4v-6c0-2 1.4-3.6 3.5-4l7-1.6 6-5.8c1.3-1.2 2.7-1.8 4.5-1.8h7c2 0 3.5.6 5 2l6 5.8 6 2c2 .7 3 2 3 4.4v5h-5m-10 0H18m2-12h16" />
    <circle cx="13" cy="40" r="4.7" /><circle cx="42" cy="40" r="4.7" />
  </>,
  'protecao-pintura': <>
    <path d="m7 26 4-11c.6-1.7 2-2.8 4-3 6.5-.8 14-.8 20.5 0 2 .2 3.3 1.3 4 3l2 5M6 26c6-2 18-2.5 27-1.5M7 26l-2 3v10h24M7 39v4h6v-4m-4-9 8 2m4 3h7" />
    <path d="M41 23c3 2.8 6.2 4.1 10 4.7v8.1c0 5.6-4.4 10.8-10 13.7-5.6-2.9-10-8.1-10-13.7v-8.1c3.8-.6 7-1.9 10-4.7Z" />
    <path d="m36.5 36 3.1 3.2 6.1-6.3" />
  </>,
  'revitalizacao-farois': <>
    <path d="M6 18c8-3.3 17-4 26-1.5 1.8 6 2.2 13.8-.4 22.5-8.7 2.2-17.2.9-22.6-4.3C5 30.8 3.3 23.1 6 18Z" />
    <path d="M9 22c5.5-2.3 11.8-3 17-2.4m-16 9.2c3 5.6 8.8 8 15.2 7.1" />
    <ellipse cx="25" cy="27.6" rx="4.6" ry="6.3" />
    <path d="m38 20 11-4m-10 9 13-1m-13 6 13 1m-14 5 11 4" />
  </>,
}

export default function ServiceIcon({ service }: { service: ServiceId }) {
  return (
    <svg className="service-card__icon" viewBox="0 0 56 56" width="52" height="52"
      fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" focusable="false">
      {drawings[service]}
    </svg>
  )
}
