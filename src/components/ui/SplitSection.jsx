/** Sección con el título a un lado y el contenido al otro. */
export default function SplitSection({ title, className = '', children }) {
  return (
    <section className={className}>
      <div className="contenido flex flex-wrap gap-x-18 gap-y-10">
        <h2 className="min-w-0 flex-[1_1_320px] text-[clamp(40px,4.6vw,66px)] leading-none text-balance">
          {title}
        </h2>
        <div className="min-w-0 flex-[1.25_1_340px]">{children}</div>
      </div>
    </section>
  )
}
