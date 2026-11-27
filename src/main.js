import './styles.css';
import { SPA, CATEGORIAS, SERVICIOS, GALERIA, PRODUCTOS, FOTOS } from './datos.js';

// ===== Utilidades =====
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
const linkWhatsApp = (texto) => `https://wa.me/${SPA.whatsapp}?text=${encodeURIComponent(texto)}`;
const pagina = document.body.dataset.pagina;
const servicioPorId = (id) => SERVICIOS.find((s) => s.id === id);
const nombreCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nombre ?? '';
const porConfirmar = '<span class="pendiente">Por confirmar</span>';
const precioTexto = (p) => (p == null ? 'Consultar precio' : `L ${p.toLocaleString('es-HN')}`);

// Íconos de línea fina dorada
const ICONOS = {
  gota: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  hoja: '<path d="M5 19c0-8 5-14 15-15 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
  manos: '<path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V10M10 9.5v-5a1.5 1.5 0 0 1 3 0V10M13 9V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.3-2.2L7 14"/>',
  suero: '<rect x="8" y="2.5" width="8" height="10" rx="2"/><path d="M8 7h8M12 12.5V16M12 16c0 3 4 3 4 5.5"/>',
  ventosa: '<path d="M7 9a5 5 0 0 1 10 0v4H7z"/><path d="M5 13h14M8 17h8M10 20.5h4"/>',
  ondas: '<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 13c3-3 6 3 9 0s6 3 9 0M3 18c3-3 6 3 9 0s6 3 9 0"/>',
  brillo: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/><circle cx="12" cy="12" r="2"/>',
  tarro: '<rect x="5" y="9" width="14" height="11" rx="2.5"/><path d="M6 9V6.5A1.5 1.5 0 0 1 7.5 5h9A1.5 1.5 0 0 1 18 6.5V9M9 14.5h6"/>',
  kit: '<rect x="3" y="10" width="18" height="10" rx="2"/><path d="M7 10V6.5a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1V10M13.5 10V4a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v6M3 14h18"/>',
  gotero: '<path d="M10 2.5h4M11 2.5v3M13 2.5v3"/><rect x="8" y="5.5" width="8" height="4" rx="1"/><path d="M8.5 9.5h7v9a2.5 2.5 0 0 1-2.5 2.5h-2a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M12 13s1.5 1.6 1.5 2.6a1.5 1.5 0 0 1-3 0c0-1 1.5-2.6 1.5-2.6z"/>',
  frasco: '<path d="M9 3h6v3H9z"/><path d="M8 6h8l1 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9z"/><circle cx="10.5" cy="14" r=".6"/><circle cx="13.5" cy="12.5" r=".6"/><circle cx="13" cy="16" r=".6"/>',
  tubo: '<path d="M8 3h8l-1 13H9z"/><path d="M9.5 16h5v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2zM10 7.5h4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.7L16.5 9"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  ubicacion: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  camara: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  bolsa: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  loto: '<path d="M12 20c-3-2-4-6-4-9 2 1 3.5 3 4 5 .5-2 2-4 4-5 0 3-1 7-4 9z"/><path d="M12 20c-4 0-8-2-9-6 3 0 5 1 6.5 3M12 20c4 0 8-2 9-6-3 0-5 1-6.5 3"/><path d="M12 16c-.6-3 0-7 0-11 0 4 .6 8 0 11"/>',
};
const icono = (n, clase = 'icono') =>
  `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n]}</svg>`;

const divisor = () => `<div class="divisor" aria-hidden="true"><span></span>${icono('loto')}<span></span></div>`;

// ===== Encabezado y pie (compartidos) =====
const enlacesNav = [
  ['inicio', './', 'Inicio'],
  ['servicios', 'servicios.html', 'Servicios'],
  ['productos', 'productos.html', 'Productos'],
  ['galeria', 'galeria.html', 'Galería'],
  ['contacto', 'contacto.html', 'Contacto'],
];
const logoHTML = `<img src="logo-loto.webp" alt="" width="46" height="40"><span class="logo__texto">${SPA.nombre}</span>`;

function pintarEncabezado() {
  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `
    <div class="container header__inner">
      <a href="./" class="logo" aria-label="${SPA.nombre}, inicio">${logoHTML}</a>
      <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
      <nav class="nav" id="nav">
        <ul>${enlacesNav.map(([id, href, t]) => `<li><a href="${href}"${id === pagina ? ' class="activo" aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
        <a class="btn btn--oro nav__cta" href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera reservar una cita.`)}" target="_blank" rel="noopener">Reservar cita</a>
      </nav>
    </div>`;
  document.body.prepend(header);
  const toggle = $('.nav-toggle', header);
  const nav = $('#nav', header);
  toggle.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    header.classList.toggle('menu-abierto', abierto);
    toggle.setAttribute('aria-expanded', abierto);
    toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  const alScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', alScroll, { passive: true });
  alScroll();
}

function pintarPie() {
  const horario = SPA.horario ? SPA.horario.map(([d, h]) => `${d}: ${h}`).join('<br>') : porConfirmar;
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container footer__top">
      <img src="logo-loto.webp" alt="" width="70" height="61">
      <div class="footer__nombre">${SPA.nombre}</div>
      <p>${SPA.eslogan}</p>
    </div>
    <div class="container footer__grid">
      <div><h4>Páginas</h4><ul>${enlacesNav.map(([, h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
      <div><h4>Servicios</h4><ul>${SERVICIOS.slice(0, 5).map((s) => `<li><a href="servicios.html#${s.id}">${s.nombre}</a></li>`).join('')}</ul></div>
      <div><h4>Contacto</h4>
        <ul class="footer__contacto">
          <li>${icono('chat')} <a href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera información.`)}" target="_blank" rel="noopener">WhatsApp ${SPA.telefono}</a></li>
          <li>${icono('ubicacion')} <span>${SPA.direccion ?? porConfirmar}</span></li>
          <li>${icono('reloj')} <span>${horario}</span></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom"><div class="container">© ${new Date().getFullYear()} ${SPA.nombre}. Todos los derechos reservados.</div></div>`;
  document.body.append(footer);

  const flotante = document.createElement('a');
  flotante.className = 'wa-flotante';
  flotante.href = linkWhatsApp(`Hola ${SPA.nombre}, quisiera reservar una cita.`);
  flotante.target = '_blank';
  flotante.rel = 'noopener';
  flotante.setAttribute('aria-label', 'Reservar por WhatsApp');
  flotante.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.4 3.4 14.8 14.8 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4z"/></svg>';
  document.body.append(flotante);
}

// ===== Piezas reutilizables =====
const tarjetaServicio = (s, i) => `
  <a class="servicio" href="servicios.html#${s.id}">
    <img src="${s.imagen}" alt="${s.nombre}" loading="lazy">
    <div class="servicio__capa">
      <span class="servicio__num">${String(i + 1).padStart(2, '0')}</span>
      <h3>${s.nombre}</h3>
      <p>${s.resumen}</p>
      <span class="link-flecha">Descubrir ${icono('flecha')}</span>
    </div>
  </a>`;

const tarjetaProducto = (p) => `
  <article class="producto" id="${p.id}">
    <div class="producto__img">
      ${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy">` : `${icono(p.icono, 'icono producto__icono')}<span class="producto__aviso">Foto próximamente</span>`}
    </div>
    <div class="producto__info">
      <span class="producto__tipo">${p.tipo}</span>
      <h3>${p.nombre}</h3>
      <p>${p.resumen}</p>
      <div class="producto__pie">
        <span class="precio">${precioTexto(p.precio)}</span>
        <a class="btn btn--borde btn--chico" href="${linkWhatsApp(`Hola ${SPA.nombre}, me interesa el producto: ${p.nombre}.`)}" target="_blank" rel="noopener">${icono('bolsa')} Pedir</a>
      </div>
    </div>
  </article>`;

function itemGaleria(g, i) {
  const s = servicioPorId(g.servicio);
  const media = g.foto
    ? `<img src="${g.foto}" alt="${g.texto}" loading="lazy">`
    : `<div class="marcador">${icono('camara')}<span>Foto de clienta</span></div>`;
  return `
    <figure class="foto${g.alto ? ' foto--alta' : ''}" data-cat="${s?.categoria ?? ''}" data-indice="${i}" tabindex="0" role="button" aria-label="Ver ${g.texto}">
      ${media}
      <figcaption><span>${nombreCategoria(s?.categoria)}</span>${g.texto}</figcaption>
    </figure>`;
}

function filtrosChips(cont, items, onCambio, todos = 'Todos') {
  let cat = 'todos';
  cont.innerHTML = [{ id: 'todos', nombre: todos }, ...items].map((c) => `<button class="chip" data-cat="${c.id}">${c.nombre}</button>`).join('');
  const pintar = () => {
    $$('.chip', cont).forEach((b) => b.classList.toggle('activo', b.dataset.cat === cat));
    onCambio(cat);
  };
  cont.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    cat = b.dataset.cat;
    pintar();
  });
  pintar();
}

function decorar() {
  $$('[data-divisor]').forEach((el) => el.insertAdjacentHTML('beforeend', divisor()));
  $$('[data-fondo]').forEach((el) => el.style.setProperty('--foto', `url("${FOTOS[el.dataset.fondo]}")`));
  $$('.js-whatsapp').forEach((a) => {
    a.href = linkWhatsApp(a.dataset.mensaje || `Hola ${SPA.nombre}, quisiera reservar una cita.`);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const obs = new IntersectionObserver(
    (entradas) => entradas.forEach((e) => e.isIntersecting && (e.target.classList.add('visible'), obs.unobserve(e.target))),
    { threshold: 0.12 }
  );
  $$('.aparecer').forEach((el) => obs.observe(el));
  document.documentElement.classList.add('con-animacion');
}

// ===== Páginas =====
function paginaInicio() {
  $('#img-ambiente').src = FOTOS.ambiente;
  $('#servicios-destacados').innerHTML = SERVICIOS.map(tarjetaServicio).join('');
  $('#productos-destacados').innerHTML = PRODUCTOS.slice(0, 4).map(tarjetaProducto).join('');
  $('#galeria-previa').innerHTML = GALERIA.slice(0, 5).map((g, i) => itemGaleria(g, i)).join('');
  const lista = SERVICIOS.map((s) => `<span>${s.nombre}</span>${icono('loto')}`).join('');
  $('#cinta').innerHTML = `<div class="cinta__pista">${lista}${lista}</div>`;
}

function paginaServicios() {
  const lista = $('#lista-servicios');
  lista.innerHTML = SERVICIOS.map(
    (s, i) => `
    <article class="detalle aparecer" id="${s.id}" data-cat="${s.categoria}">
      <div class="detalle__img"><img src="${s.imagen}" alt="${s.nombre}" loading="lazy"><span class="detalle__num">${String(i + 1).padStart(2, '0')}</span></div>
      <div class="detalle__info">
        <span class="kicker">${icono(s.icono)} ${nombreCategoria(s.categoria)}</span>
        <h2>${s.nombre}</h2>
        <p>${s.descripcion}</p>
        <ul class="beneficios">${s.beneficios.map((b) => `<li>${icono('check')} ${b}</li>`).join('')}</ul>
        <div class="detalle__pie">
          <div class="detalle__datos"><span>${icono('reloj')} ${s.duracion ?? 'Duración: consultar'}</span><span class="precio">${precioTexto(s.precio)}</span></div>
          <a class="btn btn--oro" href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera reservar: ${s.nombre}.`)}" target="_blank" rel="noopener">${icono('calendario')} Reservar</a>
        </div>
      </div>
    </article>`
  ).join('');
  filtrosChips($('#filtros'), CATEGORIAS, (cat) => $$('.detalle', lista).forEach((d) => (d.hidden = cat !== 'todos' && d.dataset.cat !== cat)));
}

function paginaProductos() {
  $('#lista-productos').innerHTML = PRODUCTOS.map(tarjetaProducto).join('');
}

function paginaGaleria() {
  const rejilla = $('#rejilla');
  rejilla.innerHTML = GALERIA.map(itemGaleria).join('');
  filtrosChips($('#filtros'), CATEGORIAS, (cat) => $$('.foto', rejilla).forEach((f) => (f.hidden = cat !== 'todos' && f.dataset.cat !== cat)), 'Todas');

  const visor = $('#visor');
  let actual = 0;
  const visibles = () => $$('.foto:not([hidden])', rejilla).map((f) => Number(f.dataset.indice));
  function mostrar(i) {
    actual = i;
    const g = GALERIA[i];
    $('.visor__media', visor).innerHTML = g.foto
      ? `<img src="${g.foto.replace(/w=\d+/, 'w=1600')}" alt="${g.texto}">`
      : `<div class="marcador">${icono('camara')}<span>Aquí irá la foto real</span></div>`;
    $('.visor__texto', visor).textContent = g.texto;
    if (!visor.open) visor.showModal();
  }
  const mover = (d) => {
    const v = visibles();
    mostrar(v[(v.indexOf(actual) + d + v.length) % v.length]);
  };
  rejilla.addEventListener('click', (e) => {
    const f = e.target.closest('.foto');
    if (f) mostrar(Number(f.dataset.indice));
  });
  rejilla.addEventListener('keydown', (e) => {
    const f = e.target.closest('.foto');
    if (f && (e.key === 'Enter' || e.key === ' ')) (e.preventDefault(), mostrar(Number(f.dataset.indice)));
  });
  $('.visor__cerrar', visor).addEventListener('click', () => visor.close());
  $('.visor__ant', visor).addEventListener('click', () => mover(-1));
  $('.visor__sig', visor).addEventListener('click', () => mover(1));
  visor.addEventListener('click', (e) => e.target === visor && visor.close());
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mover(-1);
    if (e.key === 'ArrowRight') mover(1);
  });
}

function paginaContacto() {
  const horario = SPA.horario
    ? `<ul class="horario">${SPA.horario.map(([d, h]) => `<li><span>${d}</span><strong>${h}</strong></li>`).join('')}</ul>`
    : `<p>${porConfirmar}</p>`;
  $('#tarjetas-contacto').innerHTML = `
    <a class="dato" href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera información.`)}" target="_blank" rel="noopener">
      ${icono('chat', 'icono icono--circulo')}<div><h3>WhatsApp</h3><p>${SPA.telefono}</p><span class="link-flecha">Escríbenos ${icono('flecha')}</span></div>
    </a>
    <div class="dato">${icono('ubicacion', 'icono icono--circulo')}<div><h3>Ubicación</h3><p>${SPA.direccion ?? porConfirmar}</p></div></div>
    <div class="dato">${icono('reloj', 'icono icono--circulo')}<div><h3>Horario</h3>${horario}</div></div>`;

  const select = $('#servicio');
  select.innerHTML =
    '<option value="">Elige un servicio</option>' +
    SERVICIOS.map((s) => `<option>${s.nombre}</option>`).join('') +
    '<option>Aún no sé, quiero una recomendación</option>';
  const pre = servicioPorId(new URLSearchParams(location.search).get('servicio'));
  if (pre) select.value = pre.nombre;
  $('#fecha').min = new Date().toISOString().slice(0, 10);

  $('#form-reserva').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const lineas = [
      `Hola ${SPA.nombre}, quisiera reservar una cita.`,
      `Nombre: ${d.get('nombre')}`,
      `Servicio: ${d.get('servicio')}`,
      d.get('fecha') && `Fecha preferida: ${new Date(d.get('fecha') + 'T12:00').toLocaleDateString('es-HN', { weekday: 'long', day: 'numeric', month: 'long' })}`,
      d.get('hora') && `Horario preferido: ${d.get('hora')}`,
      d.get('mensaje') && `Comentario: ${d.get('mensaje')}`,
    ].filter(Boolean);
    window.open(linkWhatsApp(lineas.join('\n')), '_blank', 'noopener');
  });
}

// ===== Arranque =====
pintarEncabezado();
({ inicio: paginaInicio, servicios: paginaServicios, productos: paginaProductos, galeria: paginaGaleria, contacto: paginaContacto })[pagina]?.();
pintarPie();
decorar();
