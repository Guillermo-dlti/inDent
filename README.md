# inDent

Sitio web del consultorio dental inDent, Odontología Integral. React, React Router (páginas prerenderizadas), Vite y Tailwind CSS v4.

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

- `site.js`: doctora, número de consultorio, horario, teléfono, WhatsApp, Instagram, estacionamiento, formas de pago, atención a niños y URL del sitio.
- `education.js`: formación de la doctora.
- `photos.js`: fotos. Los archivos van en `src/assets`.

El texto del aviso de privacidad va en `src/pages/Privacy.jsx`.

## Publicar

Mientras `publicado` sea `false` en `site.js`, los buscadores no indexan el sitio. Cuando los datos estén completos, pon `url` y cambia `publicado` a `true`: se quita el `noindex` y se agregan canonical, sitemap y datos estructurados.

Vercel publica desde `main` con la configuración de `vercel.json`.

## Documentos

- `diseno/`: diseño de referencia.
- `docs/PLAN.md`: etapas de construcción.
- `docs/DECISIONES.md`: decisiones técnicas y su motivo.
