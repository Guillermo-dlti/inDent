import { oPendiente, site } from '../../data/site'

const DETAILS = {
  direccion: { label: 'Dirección', pending: 'CALLE, NÚMERO, COLONIA' },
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

/** Lista de datos del consultorio; `fields` son llaves de site. */
export default function ContactDetails({ fields, className }) {
  return (
    <dl className={className}>
      {fields.map((field) => {
        const { label, pending, href } = DETAILS[field]
        const value = site[field]
        return (
          <div key={field}>
            <dt className="font-semibold">{label}</dt>
            <dd>
              {value && href ? (
                <a
                  href={href(value)}
                  className="text-inherit underline underline-offset-4"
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
