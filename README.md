# Jessi Spa: sitio web

Sitio de varias páginas para Jessi Spa (Honduras), hecho con HTML, CSS y JavaScript sin frameworks, con Vite.

## Páginas
- `index.html`: inicio (portada con foto, bienvenida, servicios, por qué elegirnos, productos, galería)
- `servicios.html`: los 7 servicios con descripción, beneficios y botón "Reservar" por WhatsApp
- `productos.html`: productos de ejemplo con botón "Pedir" por WhatsApp (por ahora con ícono en vez de foto)
- `galeria.html`: fotos de clientas con filtros y visor
- `contacto.html`: WhatsApp, ubicación, horario y formulario que abre WhatsApp con la cita lista

## Dónde se cambia cada cosa
- `src/datos.js`: WhatsApp, dirección, horario, redes, fotos (`FOTOS`), **servicios**, **productos** y **galería**.
- Las fotos actuales son de muestra (Unsplash, uso libre). Cámbialas por fotos reales del spa cuando las tengas.
- Fotos de la galería: guárdalas en `public/galeria/` y pon la ruta en `foto` dentro de `GALERIA` (por ejemplo `'/galeria/facial-1.jpg'`). Mientras `foto` sea `null` se muestra un marcador.
- `src/styles.css`: colores y fuentes (en `:root`).
- Logo: `public/logo-loto.webp` (sacado del flyer).

## Cómo correrlo
```bash
npm install
npm run dev
```
Abre http://localhost:5173. `npm run build` genera la versión final en `dist/`.

## Pendiente
- Fotos reales del spa y de clientas (las actuales son de muestra)
- Fotos y precios de los productos
- Dirección, horario y mapa
- Precios y duración de cada servicio
- Redes sociales
