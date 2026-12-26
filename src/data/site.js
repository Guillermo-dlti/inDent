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

  direccion: null,
  horario: null,
  telefono: null,
  // Con lada de país y solo dígitos, por ejemplo 52 y los 10 números.
  whatsapp: null,
  // Usuario sin @
  instagram: null,
  estacionamiento: null,
  formasDePago: null,
  atencionNinos: null,
  // Dirección src del código para insertar de Google Maps
  mapa: null,
}

// Canonical, sitemap y datos estructurados necesitan la URL real.
export const listoParaBuscadores = Boolean(site.publicado && site.url)

export function oPendiente(valor, etiqueta) {
  return valor ?? `[${etiqueta}]`
}
