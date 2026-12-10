import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight, Copy, X } from 'lucide-react'
import { generalQuoteMessage, serviceQuoteMessage, whatsappUrl } from '../config'

type QuoteContextValue = (message: string) => void
const QuoteContext = createContext<QuoteContextValue>(() => {})

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (message) dialogRef.current?.showModal()
  }, [message])

  function requestQuote(text: string) {
    const url = whatsappUrl(text)
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      setCopied(false)
      setMessage(text)
    }
  }

  async function copyMessage() {
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <QuoteContext.Provider value={requestQuote}>
      {children}
      <dialog className="quote-dialog" ref={dialogRef} onClose={() => setMessage(null)} aria-labelledby="quote-dialog-title">
        <button className="icon-button quote-dialog__close" onClick={() => dialogRef.current?.close()} aria-label="Fechar aviso"><X size={20} /></button>
        <h2 id="quote-dialog-title">Contato em configuração.</h2>
        <p>Este modelo ainda não possui um número de WhatsApp. A mensagem abaixo estará pronta para envio quando o contato real for configurado.</p>
        <div className="quote-dialog__message">{message}</div>
        <button className="button button--gold" onClick={copyMessage}><Copy size={17} />{copied ? 'MENSAGEM COPIADA' : 'COPIAR MENSAGEM'}</button>
      </dialog>
    </QuoteContext.Provider>
  )
}

export function QuoteButton({ children = 'SOLICITAR ORÇAMENTO', service, variant = 'gold', className = '' }: { children?: ReactNode; service?: string; variant?: 'gold' | 'outline' | 'text'; className?: string }) {
  const requestQuote = useContext(QuoteContext)
  const message = service ? serviceQuoteMessage(service) : generalQuoteMessage
  return <button className={`button button--${variant} ${className}`} onClick={() => requestQuote(message)}>{children}<ArrowUpRight className="button__arrow" size={18} strokeWidth={1.8} /></button>
}
