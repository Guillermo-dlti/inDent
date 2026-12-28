import { useRef } from 'react'
import { ageOptions, LAST_OPTION } from '../../data/ages'
import { optionAt, ARC_HEIGHT, ARC_WIDTH, toothPlace } from './arcGeometry'

const TEETH = ageOptions.map(({ tooth }, index) => ({
  index,
  text: tooth,
  ...toothPlace(index),
}))
// Para que quepan los 14 dientes. El cepillo conserva su tamaño.
const TOOTH_SCALE = 0.94
const FOAM = [
  [-30, -34, 11],
  [-8, -44, 15],
  [17, -36, 12],
  [36, -46, 8],
  [-44, -50, 7],
]
const BRISTLES = [6, 22, 38, 54]
// Con el dedo, lo que hay que moverse de lado para que cuente como arrastre.
const TOUCH_SLOP = 6

/**
 * Arco de dientes que se cepilla hasta la edad. El control real es el `range`:
 * el dibujo solo lo mueve con el ratón o el dedo. `selected` es el índice en
 * ageOptions y `children` va al centro. Usa los colores --tinta y --mango de
 * la sección.
 */
export default function ToothArc({ selected, onChange, children }) {
  const range = useRef(null)
  const gesture = useRef(null)
  const brush = toothPlace(selected)

  function chooseAt({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    onChange(
      optionAt(
        ((clientX - left) / width) * ARC_WIDTH,
        ((clientY - top) / height) * ARC_HEIGHT,
      ),
    )
  }

  function handlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    // El dedo puede estar bajando la página: se espera a ver hacia dónde va.
    const dragging = event.pointerType === 'mouse'
    gesture.current = { x: event.clientX, y: event.clientY, dragging }
    if (dragging) chooseAt(event)
  }

  function handlePointerMove(event) {
    const current = gesture.current
    if (!current || !event.isPrimary) return
    if (!current.dragging) {
      const dx = Math.abs(event.clientX - current.x)
      const dy = Math.abs(event.clientY - current.y)
      current.dragging = dx >= TOUCH_SLOP && dx > dy
    }
    if (current.dragging) chooseAt(event)
  }

  function handlePointerUp(event) {
    if (!gesture.current || !event.isPrimary) return
    gesture.current = null
    chooseAt(event)
    // Como en un control nativo: después se puede seguir con las flechas.
    range.current.focus({ preventScroll: true })
  }

  function handlePointerCancel(event) {
    if (event.isPrimary) gesture.current = null
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="relative mx-auto mt-10 aspect-[2/1] max-w-[940px] cursor-grab touch-pan-y touch-pinch-zoom rounded-3xl outline-offset-10 select-none active:cursor-grabbing has-focus-visible:outline-3 has-focus-visible:outline-(--tinta) max-[761px]:-mx-3.5 max-[761px]:mt-11 max-[761px]:outline-offset-4"
    >
      <svg
        viewBox={`0 0 ${ARC_WIDTH} ${ARC_HEIGHT}`}
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-visible"
      >
        {TEETH.map((tooth) => {
          const clean = tooth.index <= selected
          return (
            <g
              key={tooth.index}
              transform={`translate(${tooth.x} ${tooth.y}) rotate(${tooth.angle}) scale(${TOOTH_SCALE})`}
            >
              <path
                d="M-30 -40C-14 -48 14 -48 30 -40C40 -34 40 -8 36 14C33 34 26 42 14 42C8 42 5 38 0 38C-5 38 -8 42 -14 42C-26 42 -33 34 -36 14C-40 -8 -40 -34 -30 -40Z"
                className={`transition-[fill,fill-opacity] duration-300 ease-[ease] motion-reduce:transition-none ${clean ? 'fill-white' : 'fill-(--tinta) [fill-opacity:0.2]'}`}
              />
              <text
                transform={`rotate(${-tooth.angle})`}
                textAnchor="middle"
                dominantBaseline="central"
                className={`font-titulo text-[27px] font-medium max-[761px]:hidden ${clean ? 'fill-noche' : 'fill-(--tinta)'}`}
              >
                {tooth.text}
              </text>
            </g>
          )
        })}
        <g
          style={{
            transform: `translate(${brush.x}px, ${brush.y}px) rotate(${brush.angle}deg)`,
          }}
          className="transition-transform duration-220 ease-out motion-reduce:transition-none"
        >
          {/* Con `key` se vuelve a montar y talla en cada cambio de edad. */}
          <g key={selected} className="motion-safe:animate-frota">
            <g className="fill-white">
              {FOAM.map(([cx, cy, r]) => (
                <circle key={cx} cx={cx} cy={cy} r={r} />
              ))}
            </g>
            <g transform="translate(-34 -44) scale(0.92 -0.92)">
              <g className="fill-white stroke-lila-linea-media stroke-[1.5]">
                {BRISTLES.map((x) => (
                  <rect key={x} x={x} y="0" width="13" height="30" rx="4" />
                ))}
              </g>
              <path
                d="M0 34C0 28 4 26 9 26H70C88 26 96 36 116 38L192 42C204 43 210 49 210 56C210 64 203 69 192 68L108 62C90 61 82 52 66 52H12C4 52 0 47 0 41Z"
                className="fill-(--mango)"
              />
            </g>
          </g>
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-x-[19%] bottom-[3%] max-[761px]:bottom-[8%]">
        {children}
      </div>
      <input
        ref={range}
        type="range"
        min="0"
        max={LAST_OPTION}
        step="1"
        value={selected}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label="Edad de tu peque"
        aria-valuetext={ageOptions[selected].spoken}
        className="pointer-events-none absolute inset-0 m-0 size-full scroll-my-4 opacity-0"
      />
    </div>
  )
}
