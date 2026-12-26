import {
  colonia,
  direccionCompleta,
  googleMapsUrl,
} from '../../data/location'
import { oPendiente, site } from '../../data/site'

const NEW_TAB = { target: '_blank', rel: 'noopener' }

const DETAILS = {
  direccion: {
    label: 'Dirección',
    value: direccionCompleta,
    href: () => googleMapsUrl,
    linkProps: NEW_TAB,
  },
  consultorio: { label: 'Consultorio', pending: 'CONSULTORIO POR CONFIRMAR' },
  colonia: { label: 'Colonia', value: colonia },
  referencia: { label: 'Referencia', value: site.direccion.referencia },
  horario: { label: 'Horario', pending: 'DÍAS Y HORAS' },
  telefono: {
    label: 'Teléfono',
    pending: 'TELÉFONO',
    href: (value) => `tel:${value.replace(/[^+\d]/g, '')}`,
  },
  instagram: {
    label: 'Instagram',
    pending: 'USUARIO',
    href: (value) => `https://www.instagram.com/${value}/`,
  },
  estacionamiento: { label: 'Estacionamiento', pending: 'POR CONFIRMAR' },
}

/** Lista de datos del consultorio; `fields` son llaves de DETAILS. */
export default function ContactDetails({ fields, className }) {
  return (
    <dl className={className}>
      {fields.map((field) => {
        const {
          label,
          pending,
          href,
          linkProps,
          value = site[field],
        } = DETAILS[field]
        return (
          <div key={field}>
            <dt className="font-semibold">{label}</dt>
            <dd>
              {value && href ? (
                <a
                  href={href(value)}
                  {...linkProps}
                  className="text-inherit underline underline-offset-4 hover:text-inherit"
                >
                  {value}
                </a>
              ) : (
                oPendiente(value, pending)
              )}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
