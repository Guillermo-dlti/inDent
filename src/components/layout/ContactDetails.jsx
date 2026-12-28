import {
  horarioTexto,
  instagramUrl,
  telefonoUrl,
} from '../../data/contactInfo'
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
    href: googleMapsUrl,
    linkProps: NEW_TAB,
  },
  consultorio: { label: 'Consultorio', pending: 'CONSULTORIO POR CONFIRMAR' },
  colonia: { label: 'Colonia', value: colonia },
  referencia: { label: 'Referencia', value: site.direccion.referencia },
  horario: {
    label: 'Horario',
    pending: 'DÍAS Y HORAS',
    value: horarioTexto?.map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    )),
  },
  telefono: {
    label: 'Teléfono',
    pending: 'TELÉFONO',
    href: telefonoUrl,
  },
  instagram: {
    label: 'Instagram',
    pending: 'USUARIO',
    value: site.instagram && `@${site.instagram}`,
    href: instagramUrl(site.instagram),
    linkProps: NEW_TAB,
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
                  href={href}
                  {...linkProps}
                  className="text-(--color-enlace) underline underline-offset-4 hover:text-(--color-enlace)"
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
