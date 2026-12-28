const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

/** Color de `@theme`, para no repetirlo aquí. */
function token(name) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${name}`)
    .trim()
}

// Primera regla que coincide con el id de la capa. Positron no trae más capas
// de relleno o línea visibles a la escala de una colonia.
function layerColors() {
  const fondo = token('lila')
  const parque = token('mapa-parque')
  const agua = token('mapa-agua')
  const borde = token('lila-linea')
  return [
    [/^(background|landuse_residential|road_(area_)?pier)$/, fondo],
    [/^(park|landcover_wood)$/, parque],
    [/^water/, agua],
    [/^building$/, token('mapa-edificio')],
    [/casing$|subtle$|^railway(_transit|_service)?$|^boundary/, borde],
    [/^(highway|tunnel|aeroway|railway)/, '#fff'],
  ]
}

const COLOR_PROPERTY = {
  background: 'background-color',
  fill: 'fill-color',
  line: 'line-color',
}

/** Estilo Positron de OpenFreeMap con los colores de inDent. */
export async function loadMapStyle(signal) {
  const response = await fetch(STYLE_URL, { signal })
  if (!response.ok) throw new Error(`Estilo del mapa: ${response.status}`)
  const style = await response.json()

  const colors = layerColors()
  const texto = token('noche')

  for (const layer of style.layers) {
    if (layer.type === 'symbol') {
      layer.paint = {
        ...layer.paint,
        'text-color': texto,
        'text-halo-color': '#fff',
        'text-halo-width': 1.6,
        'text-halo-blur': 0,
      }
      // Positron prefiere los nombres en inglés.
      if (JSON.stringify(layer.layout['text-field']).includes('name_en')) {
        layer.layout['text-field'] = [
          'coalesce',
          ['get', 'name:es'],
          ['get', 'name'],
        ]
      }
      continue
    }
    const color = colors.find(([pattern]) => pattern.test(layer.id))?.[1]
    const property = COLOR_PROPERTY[layer.type]
    if (!color || !property) continue
    layer.paint[property] = color
    if (layer.id === 'building') layer.paint['fill-outline-color'] = color
    if (layer.id === 'highway_minor') layer.paint['line-opacity'] = 1
  }
  return style
}
