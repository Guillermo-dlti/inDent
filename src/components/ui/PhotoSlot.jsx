/** Foto recortada a su espacio. El color de fondo se ve mientras carga. */
export default function PhotoSlot({
  photo,
  className,
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <img
        {...photo}
        loading={loading}
        fetchPriority={fetchPriority}
        className={`absolute inset-0 size-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
