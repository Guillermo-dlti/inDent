/** Botón principal. Con `as` se dibuja como enlace: as={Link} o as="a". */
export default function Button({ as: Tag = 'button', ...props }) {
  return (
    <Tag
      className="inline-block rounded-full bg-aqua px-[30px] py-[17px] text-[19px] font-semibold text-noche hover:bg-aqua-claro hover:text-noche disabled:cursor-not-allowed disabled:bg-aqua disabled:opacity-60"
      {...props}
    />
  )
}
