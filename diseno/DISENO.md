# Diseño de inDent (dirección D, "El logo en volumen")

Fuente de verdad visual: `capturas/` (cómo se ve) y `referencia/*.html` (medidas, textos y comportamiento exactos; se abren en el navegador). Si algo no coincide, manda la referencia HTML.

## Idea
Las cuatro piezas del logo son objetos 3D brillantes. Son el único recurso visual fuerte: todo lo demás es sobrio. Cada página usa su pieza: Servicios la magenta, La doctora la violeta, Contacto la lila. No agregar más decoración.

## Color
| Token | HEX | Uso |
|---|---|---|
| noche | #2C0829 | Fondo de heros y cierres; texto sobre claro |
| aqua | #6BB6B7 | Botón principal (texto noche), fondo de Consultorio |
| aqua-claro | #A4D8D8 | Hover del botón y de enlaces del menú |
| lila | #EBDDED | Fondos alternos |
| lila-medio | #CDB1D2 | Espacios de foto sobre lila o blanco |
| lila-linea | #D3BBD7 | Líneas entre servicios |
| magenta | #9C2482 | Opción elegida en Contacto |
| morado | #7A1C71 | Enlaces y acentos sobre claro |
| tinta-suave | #5C4560 | Texto secundario sobre blanco |
| lila-texto | #E8D6EA | Texto secundario sobre noche |

## Tipografía
- Títulos: Gabarito 500, interlineado 0.92 a 1.05, espaciado -0.025em. Nada de mayúsculas forzadas ni palabras sueltas en otro color.
- Texto: Figtree 400/500/600, base 18px, interlineado 1.55.
- Tamaños fluidos con `clamp()`, tal como están en la referencia.

## Estructura
- Ancho de contenido 1328px con 24px a cada lado. Las franjas de color y varias fotos van de orilla a orilla.
- Fotos con esquinas rectas. Botones tipo píldora. Sin sombras, sin tarjetas y sin degradados.
- Las piezas pueden salirse de su sección y montarse sobre la foto vecina, pero nunca tapar texto.

## Comportamiento
- Inicio: al cargar, las cuatro piezas llegan y arman el logo (1.5 a 1.7 s, una vez). Con el mouse se mueven y giran un poco, cada una distinto. Los valores están en `referencia/inicio.html`.
- Contacto: al elegir un motivo cambian el mensaje y la nota de abajo.
- Servicios: preguntas frecuentes con `<details>` nativo; la primera abierta.
- Con `prefers-reduced-motion` no hay animación ni movimiento.

## Contenido pendiente
Todo lo que está entre [CORCHETES] y los espacios de foto son datos que faltan. No inventarlos.
