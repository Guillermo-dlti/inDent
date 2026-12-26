# Decisiones técnicas

- **React Router en modo framework con `ssr: false` y `prerender`.** Cada página sale como HTML completo sin necesitar servidor; sirve para buscadores y para Vercel como sitio estático.
- **Fuentes locales con Fontsource.** No se depende de Google Fonts y no se envían datos de las visitas a terceros.
- **`npm run preview` usa `serve` en lugar de `vite preview`.** Vite responde con el inicio cuando la ruta no lleva diagonal final; `serve` entrega el HTML de cada ruta y el 404, como hará Vercel.
