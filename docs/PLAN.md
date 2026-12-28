# Plan de construcción

Quince etapas, una rama por etapa, en este orden. Cada rama sale de `develop` y vuelve a `develop` con `--no-ff`. Al cerrar cada etapa pasan lint y build, y se compara contra `diseno/capturas`.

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
- [x] Título, descripción y Open Graph por página; noindex mientras `publicado` sea false
- [x] Con `publicado: true`: canonical, sitemap y datos estructurados de Dentist
- [x] robots.txt, favicon y 404.html
- [x] Revisión de teclado, foco, contraste, movimiento reducido y anchos de 360 a 1920 px
- [x] README.md y CLAUDE.md
- [x] Verificación final de todas las páginas

**Terminado cuando:** lint y build pasan, cada ruta tiene HTML con contenido real y no hay diferencias con las capturas.

## 8. feat/mapa
**Objetivo:** que "Cómo llegar" tenga un mapa interactivo con la identidad de inDent.
- [x] Dirección por partes, coordenadas y enlaces a Google Maps y Waze
- [x] Panel con los datos, "Abrir en Google Maps", "Abrir en Waze" y "Copiar dirección"
- [x] Mapa con los colores del sitio y la pieza magenta como pin
- [x] Versión de respaldo si el mapa o WebGL falla
- [x] Revisión de 360 a 1920 px, teclado, foco, contraste y movimiento reducido

**Terminado cuando:** la punta de la pieza cae en las coordenadas en todos los anchos y los botones sirven aunque el mapa no cargue.

## 9. feat/datos-reales
**Objetivo:** mostrar los datos confirmados del consultorio y de la doctora.
- [x] Consultorio, teléfono, horario, Instagram y estacionamiento, también en los datos estructurados
- [x] Nombre, cédulas, formación e Instagram de la doctora
- [x] Preguntas sin respuesta ocultas
- [x] Llamar en lugar de WhatsApp mientras no haya número

**Terminado cuando:** los datos se ven en todas las páginas y ningún texto visible promete WhatsApp.

## 10. feat/enfoque-ninos
**Objetivo:** que el sitio le hable a la mamá o al papá.
- [x] Textos del inicio y de la doctora
- [x] Seis servicios de odontopediatría y preguntas frecuentes
- [x] Motivos de contacto, con indicaciones de urgencia
- [x] Títulos y descripciones

**Terminado cuando:** no quedan textos para pacientes adultos.

## 11. feat/mapa-inicio
**Objetivo:** que la ubicación también se vea en el inicio.
- [x] Archivos del mapa en `src/components/location`
- [x] Variante clara y panel corto en el inicio
- [x] Cierre del inicio sin datos repetidos
- [x] Revisión de todas las páginas de 360 a 1920 px

**Terminado cuando:** el mapa funciona en las dos páginas y no entra en la carga inicial.

## 12. feat/menu-fijo
**Objetivo:** que el menú esté siempre a la mano.
- [x] Enlace "Inicio", marcado solo en la portada
- [x] Menú fijo: una fila más delgada desde 640 px y solo los enlaces en celular
- [x] Anclas y foco visibles debajo del menú
- [x] Revisión de todas las páginas de 360 a 1920 px

**Terminado cuando:** nada pasa por encima del menú y cada ancla muestra su título.

## 13. feat/contacto-interactivo
**Objetivo:** que agendar empiece con la edad del peque y termine en WhatsApp.
- [x] Número de WhatsApp del consultorio
- [x] Datos, etiqueta y mensaje de las 13 edades
- [x] Arco de dientes y cepillo: con ratón, dedo, teclado y lector de pantalla
- [x] Franja con las indicaciones de urgencia
- [x] Reemplazo de los motivos de contacto
- [x] Revisión de las 13 edades y de 360 a 1920 px

**Terminado cuando:** coincide con `diseno/referencia/contacto-edad.html` y cada edad abre WhatsApp con su mensaje.

## 14. feat/mas-de-12
**Objetivo:** que también encuentren su lugar los peques de más de 12 años.
- [x] Opción "Más de 12", con su dato y su mensaje
- [x] Catorce dientes en el mismo arco
- [x] Revisión de las 14 opciones y de 360 a 1920 px

**Terminado cuando:** coincide con `diseno/referencia/contacto-edad.html` y la sección mide lo mismo en las 14 opciones.

## 15. feat/fotos
**Objetivo:** que las familias conozcan a la doctora y el consultorio con fotos reales.
- [ ] Cuatro fotos en `src/data/photos.js`, con su tamaño y su encuadre
- [ ] Espacio vertical para la foto del consultorio
- [ ] Frase de la doctora en lugar de "Detalle del consultorio"
- [ ] Limpieza de lo que ya no se usa
- [ ] Revisión de Inicio y La doctora de 360 a 1920 px

**Terminado cuando:** ninguna cara sale cortada ni tapada y las páginas no brincan al cargar.
