import Piece from '../ui/Piece'

// La punta de la pieza está en el 3.7% y 97.7% de la imagen. Se pone sobre el
// punto (0, 0) de quien la contiene y desde ahí gira hasta quedar vertical.
// Girada, la pieza mide 1.137 veces el alto de la imagen.
export default function MapPin({ height, className = '' }) {
  return (
    <div className={`relative size-0 ${className}`}>
      <Piece
        name="magenta"
        loading="eager"
        className="absolute top-0 left-0 w-auto max-w-none origin-[3.7%_97.7%] -translate-x-[3.7%] -translate-y-[97.7%] rotate-[-41deg]"
        style={{ height: height / 1.137 }}
      />
    </div>
  )
}
