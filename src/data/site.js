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
    nombre: 'Gladys de la Torre',
    especialidad: 'Odontopediatra',
    // De la licenciatura; la de la especialidad va en education.js
    universidad: 'Universidad de Guadalajara',
    cedulas: ['10785365', '12636031'],
    // Usuario sin @
    instagram: 'odontopediatra.gladys',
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
  consultorio: 'Consultorio 201',
  coordenadas: { lat: 20.681367, lng: -103.3981842 },
  googlePlaceId: 'ChIJVR7HxGauKIQRc-DSUMs5GKw',
  // `days` son los nombres que piden los datos estructurados.
  horario: [
    {
      dias: 'Lunes a viernes',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      abre: '9:00',
      cierra: '20:00',
    },
    { dias: 'Sábado', days: ['Saturday'], abre: '9:00', cierra: '14:00' },
    { dias: 'Domingo', days: ['Sunday'], abre: null, cierra: null },
  ],
  // Línea fija: no recibe WhatsApp.
  telefono: '33 3813 1280',
  // Con lada de país y solo dígitos, por ejemplo 52 y los 10 números.
  whatsapp: null,
  // Usuario sin @
  instagram: 'indent.mx',
  estacionamiento: 'En la calle, según disponibilidad',
  formasDePago: null,
  atencionNinos: null,
}

// Canonical, sitemap y datos estructurados necesitan la URL real.
export const listoParaBuscadores = Boolean(site.publicado && site.url)

export function oPendiente(valor, etiqueta) {
  return valor ?? `[${etiqueta}]`
}
