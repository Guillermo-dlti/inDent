// Este módulo solo se importa de forma dinámica: trae MapLibre y su CSS.
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { site } from '../../data/site'
import { loadMapStyle } from './mapStyle'

const ZOOM = 16
const LOAD_TIMEOUT_MS = 15000

const LOCALE = {
  'Map.Title': `Mapa de la ubicación de ${site.nombre}`,
  'NavigationControl.ZoomIn': 'Acercar el mapa',
  'NavigationControl.ZoomOut': 'Alejar el mapa',
  'CooperativeGesturesHandler.WindowsHelpText':
    'Usa Ctrl y la rueda del mouse para acercar el mapa',
  'CooperativeGesturesHandler.MacHelpText':
    'Usa ⌘ y desplázate para acercar el mapa',
  'CooperativeGesturesHandler.MobileHelpText':
    'Usa dos dedos para mover el mapa',
}

/** Espera a que haya calles dibujadas; falla si los mosaicos no llegan. */
function streetsDrawn(map, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error('El mapa tardó demasiado')),
      LOAD_TIMEOUT_MS,
    )
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
    map.once('load', () => {
      clearTimeout(timer)
      const streets = map
        .queryRenderedFeatures()
        .some(({ sourceLayer }) => sourceLayer === 'transportation')
      if (streets) resolve()
      else reject(new Error('El mapa llegó vacío'))
    })
  })
}

/**
 * Crea el mapa y devuelve el elemento que queda sobre las coordenadas del
 * consultorio. Si algo falla, quita el mapa y lanza el error. `signal` lo
 * quita al salir de la página.
 */
export async function createMap(container, signal) {
  const style = await loadMapStyle(signal)
  signal.throwIfAborted()

  setWorkerUrl(new URL(workerUrl, window.location.href).href)
  const center = [site.coordenadas.lng, site.coordenadas.lat]
  const map = new MapLibreMap({
    container,
    style,
    center,
    zoom: ZOOM,
    minZoom: 11,
    maxZoom: 19,
    locale: LOCALE,
    cooperativeGestures: true,
    attributionControl: { compact: false },
    dragRotate: false,
    pitchWithRotate: false,
    touchPitch: false,
  })
  signal.addEventListener('abort', () => map.remove())

  map.touchZoomRotate.disableRotation()
  map.keyboard.disableRotation()

  // El centro del mapa es el del espacio que el panel deja libre.
  const updatePadding = () => {
    // Al salir de la página puede llegar un último aviso sin estilos que leer.
    const covered = parseFloat(getComputedStyle(container).paddingLeft) || 0
    map.setPadding({ left: covered, top: 0, right: 0, bottom: 0 })
  }
  updatePadding()
  map.jumpTo({ center })
  map.on('resize', updatePadding)

  map.addControl(new NavigationControl({ showCompass: false }), 'top-right')

  const element = document.createElement('div')
  new Marker({ element }).setLngLat(center).addTo(map)

  try {
    await streetsDrawn(map, signal)
  } catch (error) {
    if (!signal.aborted) map.remove()
    throw error
  }
  return element
}
