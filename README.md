# inDent

Sitio web de inDent, consultorio de odontopediatría en Guadalajara. Le habla a la mamá o al papá. React, React Router (páginas prerenderizadas), Vite y Tailwind CSS v4.

## Verlo en la computadora

Necesita Node 22.22 o más reciente.

```sh
npm install
npm run dev
```

Abre http://localhost:5173.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila el sitio en `build/client` |
| `npm run preview` | Muestra el sitio compilado en http://localhost:3000 (descarga `serve` la primera vez) |
| `npm run lint` | Revisa el código |

## Completar los datos

Todo lo que se ve entre [CORCHETES] falta. Se llena en `src/data`:

- `site.js`: presentación de la doctora, formas de pago y URL del sitio.
- `education.js`: universidad de la especialidad y años (opcionales).
- `photos.js`: fotos. Los archivos van en `src/assets`.

En `/contacto`, la edad elegida arma el mensaje de WhatsApp; los textos de las 14 opciones (de 0 a 12 años y "+12") están en `ages.js`. Si `whatsapp` fuera `null` en `site.js`, el botón llama al consultorio.

Las preguntas frecuentes sin respuesta no se muestran.

La dirección, el teléfono y el horario se cambian solo en `site.js`; de ahí los toman el mapa, los enlaces y los datos para buscadores.

El texto del aviso de privacidad va en `src/pages/Privacy.jsx`.

## Publicar

Mientras `publicado` sea `false` en `site.js`, los buscadores no indexan el sitio. Cuando los datos estén completos, pon `url` y cambia `publicado` a `true`: se quita el `noindex` y se agregan canonical, sitemap y datos estructurados.

Vercel publica desde `main` con la configuración de `vercel.json`.

## Documentos

- `diseno/`: diseño de referencia.
- `docs/PLAN.md`: etapas de construcción.
- `docs/DECISIONES.md`: decisiones técnicas y su motivo.
