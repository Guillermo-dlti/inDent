/** Muestra la foto si existe; si no, el espacio de color con su etiqueta. */
export default function PhotoSlot({ photo, label, className }) {
  return (
    <div
      className={`relative flex w-full items-center justify-center text-noche ${className}`}
    >
      {photo ? (
        <img
          {...photo}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        label
      )}
    </div>
  )
}
