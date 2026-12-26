import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import MapFallback from './MapFallback'
import MapPin from './MapPin'

const PIN_HEIGHT = 64

/** Avisa una sola vez cuando el elemento entra en pantalla. */
function onceVisible(element, options, callback) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    observer.disconnect()
    callback()
  }, options)
  observer.observe(element)
  return () => observer.disconnect()
}

/** Mapa interactivo. MapLibre se descarga solo cuando la sección se acerca. */
export default function LocationMap() {
  const boxRef = useRef(null)
  const canvasRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [marker, setMarker] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const { createMap } = await import('./createMap')
        if (signal.aborted) return
        const element = await createMap(canvasRef.current, signal)
        if (signal.aborted) return
        setMarker(element)
        setStatus('ready')
      } catch {
        if (!signal.aborted) setStatus('failed')
      }
    }

    const stopLoading = onceVisible(
      boxRef.current,
      { rootMargin: '300px 0px' },
      load,
    )
    const stopWatching = onceVisible(boxRef.current, { threshold: 0.4 }, () =>
      setVisible(true),
    )
    return () => {
      stopLoading()
      stopWatching()
      controller.abort()
    }
  }, [])

  return (
    <div
      ref={boxRef}
      className="relative isolate h-[420px] overflow-hidden lg:absolute lg:inset-0 lg:h-auto"
    >
      {status === 'failed' ? (
        <MapFallback />
      ) : (
        <div
          ref={canvasRef}
          className={`mapa size-full transition-opacity duration-500 motion-reduce:transition-none ${status === 'ready' ? '' : 'invisible opacity-0'}`}
        />
      )}
      {marker &&
        createPortal(
          <MapPin
            height={PIN_HEIGHT}
            className={visible ? 'motion-safe:animate-cae-pin' : 'invisible'}
          />,
          marker,
        )}
    </div>
  )
}
