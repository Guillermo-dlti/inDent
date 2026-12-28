import { useState } from 'react'
import { ageOptions, DEFAULT_OPTION } from '../../data/ages'
import { telefonoUrl, whatsappUrl } from '../../data/contactInfo'
import { site } from '../../data/site'
import ToothArc from './ToothArc'

const DARK_INK = '[--tinta:var(--color-noche)] [--sobre-tinta:#fff]'
const LIGHT_INK = '[--tinta:#fff] [--sobre-tinta:var(--color-noche)]'

// Un color cada tres años: 0 a 2, 3 a 5, 6 a 8 y 9 en adelante.
const STAGES = [
  `bg-aqua ${DARK_INK} [--mango:var(--color-magenta)]`,
  `bg-lila-fuerte ${DARK_INK} [--mango:var(--color-magenta)]`,
  `bg-magenta-oscuro ${LIGHT_INK} [--mango:var(--color-aqua)]`,
  `bg-violeta ${LIGHT_INK} [--mango:var(--color-rosa)]`,
]

/** La edad elegida cambia el fondo, el dato y el mensaje para la doctora. */
export default function AgeSection() {
  const [selected, setSelected] = useState(DEFAULT_OPTION)
  const { label, tip, message } = ageOptions[selected]
  const stage = STAGES[Math.min(STAGES.length - 1, Math.floor(selected / 3))]

  return (
    <section
      aria-labelledby="edad"
      className={`text-(--tinta) transition-[background-color,color] duration-600 ease-[ease] [--color-foco:var(--tinta)] motion-reduce:transition-none ${stage}`}
    >
      <div className="contenido pt-9 pb-12 text-center">
        <h1
          id="edad"
          className="mb-2 text-[clamp(38px,4.4vw,62px)] leading-[1.02] text-balance"
        >
          ¿Cuántos años tiene tu peque?
        </h1>
        <p className="text-[20px]">
          Cepilla los dientes hasta llegar a su edad.
        </p>
        <ToothArc selected={selected} onChange={setSelected}>
          <p className="font-titulo text-[clamp(46px,8.6vw,124px)] leading-[0.95] font-medium tracking-[-0.04em] whitespace-nowrap">
            {label}
          </p>
          <p className="mx-auto mt-3.5 min-h-[2.9em] max-w-[23em] text-[21px] leading-[1.45] max-[761px]:hidden">
            {tip}
          </p>
        </ToothArc>
        {/* En celular el dato no cabe dentro del arco. Solo uno se muestra. */}
        <p className="mx-auto mt-5 min-h-[4.35em] max-[325px]:min-h-[5.8em] max-w-[24em] text-[20px] leading-[1.45] min-[761px]:hidden">
          {tip}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-6">
          <p className="grid min-h-24 max-w-[calc(20em+52px)] content-center max-[330px]:min-h-38 max-[420px]:min-h-31 rounded-[26px] rounded-br-[4px] bg-white px-[26px] py-5 text-left text-[20px] leading-[1.4] text-noche">
            “{message}”
          </p>
          <div>
            <a
              {...(site.whatsapp
                ? {
                    href: whatsappUrl(message),
                    target: '_blank',
                    rel: 'noopener',
                  }
                : { href: telefonoUrl })}
              className="inline-block rounded-full bg-(--tinta) px-[30px] py-[17px] text-[19px] font-semibold text-(--sobre-tinta) transition-[background-color,color] duration-400 ease-[ease] hover:opacity-88 motion-reduce:transition-none"
            >
              {site.whatsapp
                ? 'Mandárselo a la Dra. Gladys'
                : `Llamar al ${site.telefono}`}
            </a>
            <p className="mt-2.5 text-[17px]">
              {site.whatsapp ? (
                <>
                  Por WhatsApp, o llama al{' '}
                  <a
                    href={telefonoUrl}
                    className="font-semibold whitespace-nowrap text-inherit underline"
                  >
                    {site.telefono}
                  </a>
                </>
              ) : (
                'El mensaje te sirve de guía para la llamada.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
