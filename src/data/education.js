import { site } from './site'

// Formación de la doctora. Lo que falta va en null: la universidad se muestra
// como pendiente y el año se omite.
export const education = [
  {
    year: null,
    title: 'Licenciatura en Odontología',
    school: site.doctora.universidad,
  },
  {
    year: null,
    title: 'Especialidad en Odontopediatría',
    school: null,
  },
]
