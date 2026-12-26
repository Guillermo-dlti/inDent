/** Pregunta frecuente con <details> nativo. */
export default function FaqItem({ question, answer, open }) {
  return (
    <details open={open} className="group border-t border-lila-linea-media">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5.5 text-[21px] leading-[1.3] font-semibold hover:text-morado [&::-webkit-details-marker]:hidden">
        <span>{question}</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="flex-none text-morado transition-transform duration-250 ease-[ease] group-open:rotate-45 motion-reduce:transition-none"
        >
          <path
            d="M10 3v14M3 10h14"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </summary>
      <p className="box-content max-w-[34em] pr-11 pb-6.5">{answer}</p>
    </details>
  )
}
