# Jessi Spa: sitio web

Sitio de varias páginas para Jessi Spa (Honduras), hecho con HTML, CSS y JavaScript sin frameworks, con Vite.

## Páginas
- `index.html`: inicio (portada, servicios, por qué elegirnos, vista de galería, cómo reservar)
- `servicios.html`: los 7 servicios con descripción, beneficios y botón "Reservar" por WhatsApp
- `galeria.html`: fotos de clientas con filtros y visor
- `contacto.html`: WhatsApp, ubicación, horario y formulario que abre WhatsApp con la cita lista

## Dónde se cambia cada cosa
- `src/datos.js`: WhatsApp, dirección, horario, redes, **servicios** (precio y duración) y **galería**.
- Fotos de la galería: guárdalas en `public/galeria/` y pon la ruta en `foto` dentro de `GALERIA` (por ejemplo `'/galeria/facial-1.jpg'`). Mientras `foto` sea `null` se muestra un marcador.
- `src/styles.css`: colores y fuentes (en `:root`).
- Logo: `public/logo-loto.png` (sacado del flyer).

## Cómo correrlo
```bash
npm install
npm run dev
```
Abre http://localhost:5173. `npm run build` genera la versión final en `dist/`.

## Pendiente
- Fotos de clientas para la galería
- Dirección, horario y mapa
- Precios y duración de cada servicio
- Redes sociales
