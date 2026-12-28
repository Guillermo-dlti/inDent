import { telefonoUrl } from '../../data/contactInfo'
import { site } from '../../data/site'

/** Indicaciones de urgencia: siempre visibles y completas. */
export default function EmergencyBand() {
  return (
    <section aria-labelledby="urgencia" className="franja-noche">
      <div className="contenido flex flex-wrap items-baseline gap-x-14 gap-y-3 pt-10 pb-11">
        <h2 id="urgencia" className="flex-[1_1_300px] text-[30px] leading-[1.1]">
          ¿Le duele o se golpeó un diente?
        </h2>
        <p className="max-w-[44em] flex-[2_1_320px] text-lila-texto">
          Llama de inmediato al{' '}
          <a
            href={telefonoUrl}
            className="font-semibold whitespace-nowrap text-white underline"
          >
            {site.telefono}
          </a>
          . Si se le salió un diente permanente, guárdalo en leche y no lo
          talles. Si tiene fiebre, se le está hinchando la cara, se desmayó,
          vomita o no para de sangrar, no esperes la cita: ve a urgencias.
        </p>
      </div>
    </section>
  )
}
