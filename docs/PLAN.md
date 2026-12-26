# Plan de construcción

Siete etapas, una rama por etapa, en este orden. Cada rama sale de `develop` y vuelve a `develop` con `--no-ff`. Al cerrar cada etapa pasan lint y build, y se compara contra `diseno/capturas`.

## 1. chore/configuracion
**Objetivo:** que el proyecto compile cada página como HTML completo.
- [ ] `.gitignore` con build, .react-router y archivos .env
- [ ] Instalar React Router (modo framework), Tailwind CSS v4 y las fuentes locales
- [ ] Reemplazar index.html, main.jsx y App.jsx por root.jsx, routes.js y una página mínima por ruta
- [ ] Ajustar ESLint a React Router
- [ ] Borrar los archivos de demostración de Vite
- [ ] Iniciar docs/DECISIONES.md

**Terminado cuando:** lint y build pasan y `build/client` tiene un HTML por ruta.

## 2. feat/base-visual
**Objetivo:** todo lo que comparten las páginas.
- [ ] Colores y fuentes como tokens en `@theme`
- [ ] Imágenes del diseño en src/assets
- [ ] Datos del consultorio en src/data/site.js, con lo que falta en null
- [ ] Componentes de interfaz: Piece, PhotoSlot, Button y SplitSection
- [ ] Encabezado, pie y cierre
- [ ] Aviso de privacidad (pendiente) y página 404

**Terminado cuando:** encabezado, cierre y pie coinciden con las capturas.

## 3. feat/inicio
**Objetivo:** página de inicio.
- [ ] Datos de los seis servicios
- [ ] Portada con las cuatro piezas: se arman al cargar y se mueven con el mouse
- [ ] Servicios, cada uno enlazado a su ancla
- [ ] La doctora y el consultorio
- [ ] Cierre

**Terminado cuando:** coincide con inicio-escritorio e inicio-celular.

## 4. feat/servicios
**Objetivo:** página de servicios.
- [ ] Portada con la pieza magenta
- [ ] Seis tratamientos con ancla propia
- [ ] Preguntas frecuentes con `<details>`, la primera abierta
- [ ] Cierre

**Terminado cuando:** coincide con las capturas y las anclas del inicio llegan a su servicio.

## 5. feat/doctora
**Objetivo:** página de la doctora.
- [ ] Portada con retrato y pieza violeta
- [ ] Forma de atender
- [ ] Formación
- [ ] Fotos y cierre

**Terminado cuando:** coincide con las capturas.

## 6. feat/contacto
**Objetivo:** página de contacto.
- [ ] Motivos de contacto y armado del enlace de WhatsApp
- [ ] Portada: el motivo elegido cambia mensaje y nota; sin número, botón deshabilitado
- [ ] Cómo llegar, mapa y pie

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
