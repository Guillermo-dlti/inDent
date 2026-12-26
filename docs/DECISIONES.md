# Decisiones técnicas

- **React Router en modo framework con `ssr: false` y `prerender`.** Cada página sale como HTML completo sin necesitar servidor; sirve para buscadores y para Vercel como sitio estático.
- **Fuentes locales con Fontsource.** No se depende de Google Fonts y no se envían datos de las visitas a terceros.
