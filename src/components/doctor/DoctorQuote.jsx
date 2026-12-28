/**
 * Frase de la doctora en tres renglones. Para el lector de pantalla va aparte
 * y completa, porque los renglones se leerían como tres textos sueltos.
 */
export default function DoctorQuote({ className }) {
  return (
    <p
      className={`relative flex flex-col items-center justify-center bg-magenta-oscuro px-6 text-center font-titulo text-[clamp(34px,3.2vw,52px)] leading-[1.05] font-medium text-white ${className}`}
    >
      <span className="sr-only">Tú sonríe, yo me encargo del resto</span>
      <span aria-hidden="true">Tú</span>
      <span
        aria-hidden="true"
        className="text-[clamp(72px,7.4vw,124px)] leading-[0.95] tracking-[-0.04em] text-aqua-claro"
      >
        sonríe,
      </span>
      <span aria-hidden="true" className="mt-3 max-w-[9em] text-balance">
        yo me encargo del resto
      </span>
    </p>
  )
}
