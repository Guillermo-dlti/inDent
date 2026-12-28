# inDent

Sitio de un consultorio de odontopediatría en Guadalajara. Textos e interfaz en español de México. Quien lee es la mamá o el papá: frases cortas y cálidas, sin prometer resultados ni publicar precios.

## Stack
React con JavaScript (sin TypeScript), React Router en modo framework (`ssr: false`, prerender), Vite, Tailwind CSS v4 y ESLint. Sin librerías de componentes ni de animación. MapLibre solo para el mapa de `/contacto`, con carga diferida.

## Comandos
`npm run dev`, `npm run lint`, `npm run build`, `npm run preview`.

## Estructura
- `src/pages`: una por ruta (`src/routes.js`). Una ruta nueva también va en `prerender` (`react-router.config.js`) y en `src/data/pages.js`.
- `src/components`: `layout`, `ui`, `home` y `contact`.
- `src/data`: textos y datos. Lo que falta va en `null` y se muestra con `oPendiente`.

## Reglas de diseño
- La fuente de verdad es `diseno/`; si algo no coincide, manda `diseno/referencia/*.html`.
- Los textos de `src/` reemplazan a los de `diseno/`, que eran para adultos.
- Excepción: "Cómo llegar" de `/contacto` (`src/components/contact`) reemplaza a la sección de `diseno/referencia/contacto.html`.
- Colores y fuentes solo como tokens de `@theme` en `src/index.css`.
- Las cuatro piezas del logo son el único adorno. Sin sombras, tarjetas ni degradados. Las piezas no tapan texto.
- No inventar datos, textos legales ni secciones.
- Respetar `prefers-reduced-motion`, foco visible y contraste AA. Las franjas oscuras usan `franja-noche`.

## Ramas
- `main` es lo publicado y no se toca directo. El trabajo sale de `develop` en ramas `feat/`, `fix/`, `chore/` o `docs/` y vuelve con `--no-ff`.
- Un commit por tarea, con Conventional Commits. Lint y build antes de subir.
- `develop` llega a `main` con pull request aprobado.
- Las decisiones importantes se anotan en `docs/DECISIONES.md`.
