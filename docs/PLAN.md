# Plan de construcción

Siete etapas, una rama por etapa, en este orden. Cada rama sale de `develop` y vuelve a `develop` con `--no-ff`. Al cerrar cada etapa pasan lint y build, y se compara contra `diseno/capturas`.

## 1. chore/configuracion
**Objetivo:** que el proyecto compile cada página como HTML completo.
- [x] `.gitignore` con build, .react-router y archivos .env
- [x] Instalar React Router (modo framework), Tailwind CSS v4 y las fuentes locales
- [x] Reemplazar index.html, main.jsx y App.jsx por root.jsx, routes.js y una página mínima por ruta
- [x] Ajustar ESLint a React Router
- [x] Borrar los archivos de demostración de Vite
- [x] Iniciar docs/DECISIONES.md

**Terminado cuando:** lint y build pasan y `build/client` tiene un HTML por ruta.

## 2. feat/base-visual
**Objetivo:** todo lo que comparten las páginas.
- [x] Colores y fuentes como tokens en `@theme`
- [x] Imágenes del diseño en src/assets
- [x] Datos del consultorio en src/data/site.js, con lo que falta en null
- [x] Componentes de interfaz: Piece, PhotoSlot, Button y SplitSection
- [x] Encabezado, pie y cierre
- [x] Aviso de privacidad (pendiente) y página 404

**Terminado cuando:** encabezado, cierre y pie coinciden con las capturas.

## 3. feat/inicio
**Objetivo:** página de inicio.
- [x] Datos de los seis servicios
- [x] Portada con las cuatro piezas: se arman al cargar y se mueven con el mouse
- [x] Servicios, cada uno enlazado a su ancla
- [x] La doctora y el consultorio
- [x] Cierre

**Terminado cuando:** coincide con inicio-escritorio e inicio-celular.

## 4. feat/servicios
**Objetivo:** página de servicios.
- [x] Portada con la pieza magenta
- [x] Seis tratamientos con ancla propia
- [x] Preguntas frecuentes con `<details>`, la primera abierta
- [x] Cierre

**Terminado cuando:** coincide con las capturas y las anclas del inicio llegan a su servicio.

## 5. feat/doctora
**Objetivo:** página de la doctora.
- [x] Portada con retrato y pieza violeta
- [x] Forma de atender
- [x] Formación
- [x] Fotos y cierre

**Terminado cuando:** coincide con las capturas.

## 6. feat/contacto
**Objetivo:** página de contacto.
- [x] Motivos de contacto y armado del enlace de WhatsApp
- [x] Portada: el motivo elegido cambia mensaje y nota; sin número, botón deshabilitado
- [x] Cómo llegar, mapa y pie

**Terminado cuando:** coincide con las capturas y el enlace de WhatsApp sale bien codificado.

## 7. feat/seo-accesibilidad
**Objetivo:** dejar el sitio listo para publicarse.
- [ ] Título, descripción y Open Graph por página; noindex mientras `publicado` sea false
- [ ] Con `publicado: true`: canonical, sitemap y datos estructurados de Dentist
- [ ] robots.txt, favicon y 404.html
- [ ] Revisión de teclado, foco, contraste, movimiento reducido y anchos de 360 a 1920 px
- [ ] README.md y CLAUDE.md
- [ ] Verificación final de todas las páginas

**Terminado cuando:** lint y build pasan, cada ruta tiene HTML con contenido real y no hay diferencias con las capturas.
