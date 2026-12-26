// Datos del consultorio. Lo que falta va en null y el sitio lo muestra como
// [TEXTO PENDIENTE]. No poner datos sin confirmar.
export const site = {
  nombre: 'inDent',
  lema: 'Odontología Integral',

  // Cambiar a true solo cuando los datos estén completos: quita noindex y
  // agrega canonical, sitemap y datos estructurados.
  publicado: false,
  // Dirección final del sitio, sin diagonal al final: 'https://…'
  url: null,

  doctora: {
    nombre: null,
    especialidad: null,
    universidad: null,
    cedula: null,
    presentacion: null,
  },

  direccion: {
    calle: 'Calle Tarascos 3426',
    colonia: 'Monraz',
    codigoPostal: '44670',
    ciudad: 'Guadalajara',
    estado: 'Jalisco',
    referencia: 'Frente al Hospital Ángeles del Carmen',
  },
  consultorio: null,
  coordenadas: { lat: 20.681367, lng: -103.3981842 },
  googlePlaceId: 'ChIJVR7HxGauKIQRc-DSUMs5GKw',
  horario: null,
  telefono: null,
  // Con lada de país y solo dígitos, por ejemplo 52 y los 10 números.
  whatsapp: null,
  // Usuario sin @
  instagram: null,
  estacionamiento: null,
  formasDePago: null,
  atencionNinos: null,
}

// Canonical, sitemap y datos estructurados necesitan la URL real.
export const listoParaBuscadores = Boolean(site.publicado && site.url)

export function oPendiente(valor, etiqueta) {
  return valor ?? `[${etiqueta}]`
}
