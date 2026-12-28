import { useEffect, useState } from 'react'
import { direccionCompleta } from '../../data/location'
import { actionLink } from './actionLink'

const MESSAGE_MS = 4000

export default function CopyAddress() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    // Se vacía para que un segundo clic se vuelva a anunciar.
    setMessage('')
    try {
      await navigator.clipboard.writeText(direccionCompleta)
      setMessage('Dirección copiada')
    } catch {
      setMessage(`No se pudo copiar: ${direccionCompleta}`)
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className={actionLink}>
        Copiar dirección
      </button>
      <p
        aria-live="polite"
        className="min-h-[1.55em] basis-full text-(--color-enlace-activo)"
      >
        {message}
      </p>
    </>
  )
}
