# Decisiones técnicas

- **React Router en modo framework con `ssr: false` y `prerender`.** Cada página sale como HTML completo sin necesitar servidor; sirve para buscadores y para Vercel como sitio estático.
- **Fuentes locales con Fontsource.** No se depende de Google Fonts y no se envían datos de las visitas a terceros.
- **`npm run preview` usa `serve` en lugar de `vite preview`.** Vite responde con el inicio cuando la ruta no lleva diagonal final; `serve` entrega el HTML de cada ruta y el 404, como hará Vercel.
- **Si la captura y la referencia HTML difieren, manda la referencia.** Así lo pide DISENO.md; las capturas cortan un par de líneas de texto en otra palabra, y la referencia abierta en el navegador coincide con el sitio.
- **Foco morado sobre fondos claros y aqua sobre noche.** La referencia usa aqua en todo, pero sobre blanco y lila no llega al contraste AA.
- **Encabezado, `main` y pie separados.** En la referencia la portada queda fuera de `main` y el pie dentro; se reordenó sin cambiar cómo se ve.
- **El movimiento de las piezas usa variables CSS (`--x`, `--y`).** El mouse solo cambia dos valores y React no vuelve a dibujar.
- **Sin número de WhatsApp el botón se ve atenuado.** Es la única diferencia visible con las capturas y desaparece al poner el número en `site.js`.
- **robots.txt siempre permite rastrear.** Si se bloqueara, los buscadores no podrían leer el `noindex`.
- **Canonical, sitemap, datos de Dentist e imagen para compartir necesitan `url`.** Con `url: null` se omiten, porque exigen direcciones completas y reales. El horario no va en los datos de Dentist porque schema.org pide un formato propio.
- **`404.html` se genera al compilar y `vercel.json` publica `build/client` como sitio estático.** Así una dirección inexistente responde con la página 404 y código 404. Falta confirmarlo en Vercel.
- **En /servicios la pieza magenta es más chica y sale un poco por la derecha hasta 480 px.** En la referencia su punta tocaba el título en celular; de 481 px en adelante queda igual.
