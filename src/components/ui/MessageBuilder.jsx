import { useState } from 'react'
import {
  contactReasons,
  defaultReason,
  whatsappUrl,
} from '../../data/contactReasons'
import { site } from '../../data/site'
import Button from './Button'

/** El motivo elegido arma el mensaje que se envía por WhatsApp. */
export default function MessageBuilder() {
  const [selected, setSelected] = useState(defaultReason)

  return (
    <div className="flex flex-wrap items-start gap-x-18 gap-y-10">
      <div
        role="group"
        aria-label="Elige tu motivo"
        className="flex min-w-0 flex-[1_1_320px] flex-col items-start gap-3"
      >
        {contactReasons.map((reason) => (
          <button
            key={reason.title}
            type="button"
            aria-pressed={reason === selected}
            onClick={() => setSelected(reason)}
            className="cursor-pointer rounded-full border-[1.5px] border-lila-borde px-[26px] py-3.5 text-left text-[21px] leading-[1.25] font-medium transition-[background-color] duration-200 ease-[ease] hover:border-white aria-pressed:border-magenta aria-pressed:bg-magenta motion-reduce:transition-none"
          >
            {reason.title}
          </button>
        ))}
      </div>
      <div className="max-w-[700px] min-w-0 flex-[1.35_1_340px]">
        <div className="rounded-[36px] rounded-bl-[4px] bg-white p-[clamp(28px,3.4vw,48px)] text-noche [--color-foco:var(--color-morado)]">
          <p className="mb-3 font-semibold text-morado">Tu mensaje</p>
          <p
            aria-live="polite"
            className="mb-8 min-h-[4.05em] text-[clamp(23px,2.1vw,30px)] leading-[1.35]"
          >
            {selected.message}
          </p>
          {site.whatsapp ? (
            <Button
              as="a"
              href={whatsappUrl(site.whatsapp, selected.message)}
              target="_blank"
              rel="noopener"
            >
              Enviar por WhatsApp
            </Button>
          ) : (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button type="button" disabled aria-describedby="sin-numero">
                Enviar por WhatsApp
              </Button>
              <span id="sin-numero">Número pendiente</span>
            </div>
          )}
        </div>
        <p
          aria-live="polite"
          className="mt-6 min-h-[6.2em] max-w-[25em] text-lila-texto"
        >
          {selected.note}
        </p>
      </div>
    </div>
  )
}
