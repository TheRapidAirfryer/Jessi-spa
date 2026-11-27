import './styles.css';
import { SPA, CATEGORIAS, SERVICIOS, GALERIA } from './datos.js';

// ===== Utilidades =====
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
const linkWhatsApp = (texto) => `https://wa.me/${SPA.whatsapp}?text=${encodeURIComponent(texto)}`;
const pagina = document.body.dataset.pagina;
const servicioPorId = (id) => SERVICIOS.find((s) => s.id === id);
const nombreCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nombre ?? '';
const porConfirmar = '<span class="pendiente">Por confirmar</span>';

// Íconos de línea fina (estilo dorado del flyer)
const ICONOS = {
  gota: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  hoja: '<path d="M5 19c0-8 5-14 15-15 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
  manos: '<path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V10M10 9.5v-5a1.5 1.5 0 0 1 3 0V10M13 9V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.3-2.2L7 14"/>',
  suero: '<rect x="8" y="2.5" width="8" height="10" rx="2"/><path d="M8 7h8M12 12.5V16M12 16c0 3 4 3 4 5.5"/>',
  ventosa: '<path d="M7 9a5 5 0 0 1 10 0v4H7z"/><path d="M5 13h14M8 17h8M10 20.5h4"/>',
  ondas: '<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 13c3-3 6 3 9 0s6 3 9 0M3 18c3-3 6 3 9 0s6 3 9 0"/>',
  brillo: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/><circle cx="12" cy="12" r="2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.7L16.5 9"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  ubicacion: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  telefono: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  camara: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  corazon: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.5 4.5 4.5 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  escudo: '<path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  loto: '<path d="M12 20c-3-2-4-6-4-9 2 1 3.5 3 4 5 .5-2 2-4 4-5 0 3-1 7-4 9z"/><path d="M12 20c-4 0-8-2-9-6 3 0 5 1 6.5 3M12 20c4 0 8-2 9-6-3 0-5 1-6.5 3"/><path d="M12 16c-.6-3 0-7 0-11 0 4 .6 8 0 11"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  izquierda: '<path d="m15 6-6 6 6 6"/>',
  derecha: '<path d="m9 6 6 6-6 6"/>',
};
export const icono = (n, clase = 'icono') =>
  `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n]}</svg>`;

// Rama de eucalipto decorativa (SVG generado), como las del flyer
function rama({ hojas = 9, voltear = false, clase = '' } = {}) {
  let piezas = '';
  for (let i = 0; i < hojas; i++) {
    const t = (i + 0.6) / (hojas + 0.4);
    const x = 30 + 110 * t + Math.sin(t * 3) * 12;
    const y = 390 - 360 * t;
    const lado = i % 2 ? 1 : -1;
    const tam = 26 - t * 10;
    const ang = lado * 55 - 30;
    const tono = ['#8fa08a', '#a3b29d', '#7c8f78'][i % 3];
    piezas += `<ellipse cx="${x + lado * tam * 0.9}" cy="${y}" rx="${tam}" ry="${tam * 0.72}" transform="rotate(${ang} ${x + lado * tam * 0.9} ${y})" fill="${tono}"/>`;
  }
  return `<svg class="rama ${clase}" viewBox="0 0 200 400" aria-hidden="true"${voltear ? ' style="transform:scaleX(-1)"' : ''}>
    <path d="M20 400 Q90 250 150 20" fill="none" stroke="#8a9a83" stroke-width="2"/>${piezas}</svg>`;
}

// Divisor dorado con loto pequeño (como la línea al pie del flyer)
const divisor = () => `<div class="divisor" aria-hidden="true"><span></span>${icono('loto')}<span></span></div>`;

// ===== Encabezado y pie (compartidos por todas las páginas) =====
const enlacesNav = [
  ['inicio', '/', 'Inicio'],
  ['servicios', '/servicios.html', 'Servicios'],
  ['galeria', '/galeria.html', 'Galería'],
  ['contacto', '/contacto.html', 'Contacto'],
];

const logoHTML = `<img src="/logo-loto.png" alt="" width="48" height="42"><span class="logo__texto">${SPA.nombre}</span>`;

function pintarEncabezado() {
  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `
    <div class="container header__inner">
      <a href="/" class="logo" aria-label="${SPA.nombre}, inicio">${logoHTML}</a>
      <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">
        <span></span><span></span><span></span>
      </button>
      <nav class="nav" id="nav">
        <ul>
          ${enlacesNav
            .map(([id, href, texto]) => `<li><a href="${href}"${id === pagina ? ' class="activo" aria-current="page"' : ''}>${texto}</a></li>`)
            .join('')}
        </ul>
        <a class="btn btn--oro nav__cta" href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera reservar una cita.`)}" target="_blank" rel="noopener">Reservar cita</a>
      </nav>
    </div>`;
  document.body.prepend(header);

  const toggle = $('.nav-toggle', header);
  const nav = $('#nav', header);
  toggle.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', abierto);
    toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  const alScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', alScroll, { passive: true });
  alScroll();
}

function pintarPie() {
  const horario = SPA.horario ? SPA.horario.map(([d, h]) => `${d}: ${h}`).join('<br>') : porConfirmar;
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container footer__grid">
      <div class="footer__marca">
        <a href="/" class="logo">${logoHTML}</a>
        <p>${SPA.eslogan}. Un espacio pensado para que te consientas y te sientas renovada.</p>
      </div>
      <div>
        <h4>Páginas</h4>
        <ul>${enlacesNav.map(([, href, texto]) => `<li><a href="${href}">${texto}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Servicios</h4>
        <ul>${SERVICIOS.slice(0, 5).map((s) => `<li><a href="/servicios.html#${s.id}">${s.nombre}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Contacto</h4>
        <ul class="footer__contacto">
          <li>${icono('chat')} <a href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera información.`)}" target="_blank" rel="noopener">WhatsApp ${SPA.telefono}</a></li>
          <li>${icono('ubicacion')} <span>${SPA.direccion ?? porConfirmar}</span></li>
          <li>${icono('reloj')} <span>${horario}</span></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <div class="container">© ${new Date().getFullYear()} ${SPA.nombre}. Todos los derechos reservados.</div>
    </div>`;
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
function tarjetaServicio(s) {
  return `
    <a class="servicio" href="/servicios.html#${s.id}">
      ${icono(s.icono, 'icono icono--circulo')}
      <h3>${s.nombre}</h3>
      <p>${s.resumen}</p>
      <span class="link-flecha">Ver más ${icono('flecha')}</span>
    </a>`;
}

function itemGaleria(g, i) {
  const s = servicioPorId(g.servicio);
  const media = g.foto
    ? `<img src="${g.foto}" alt="${g.texto}" loading="lazy">`
    : `<div class="marcador marcador--${i % 4}">${icono('camara')}<span>Foto de clienta</span></div>`;
  return `
    <figure class="foto${g.alto ? ' foto--alta' : ''}" data-cat="${s?.categoria ?? ''}" data-indice="${i}" tabindex="0" role="button" aria-label="Ver ${g.texto}">
      ${media}
      <figcaption><span>${nombreCategoria(s?.categoria)}</span>${g.texto}</figcaption>
    </figure>`;
}

// Marcar decoraciones y aparición suave al hacer scroll
function decorar() {
  $$('[data-rama]').forEach((el) => {
    const [lado, hojas] = el.dataset.rama.split(':');
    el.insertAdjacentHTML('afterbegin', rama({ hojas: Number(hojas) || 9, voltear: lado === 'der', clase: `rama--${lado}` }));
  });
  $$('[data-divisor]').forEach((el) => el.insertAdjacentHTML('beforeend', divisor()));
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
  $('#menu-flyer').innerHTML = SERVICIOS.map((s) => `<li>${icono('check')}<span>${s.nombre}</span></li>`).join('');
  $('#servicios-destacados').innerHTML = SERVICIOS.map(tarjetaServicio).join('');
  $('#galeria-previa').innerHTML = GALERIA.slice(0, 4).map((g, i) => itemGaleria({ ...g, alto: false }, i)).join('');
}

function paginaServicios() {
  const filtros = $('#filtros');
  const lista = $('#lista-servicios');
  let cat = 'todos';
  filtros.innerHTML = [{ id: 'todos', nombre: 'Todos' }, ...CATEGORIAS]
    .map((c) => `<button class="chip" data-cat="${c.id}">${c.nombre}</button>`)
    .join('');

  lista.innerHTML = SERVICIOS.map(
    (s, i) => `
    <article class="detalle aparecer" id="${s.id}" data-cat="${s.categoria}">
      <div class="detalle__visual detalle__visual--${i % 4}">
        ${icono(s.icono, 'icono icono--grande')}
        <span class="detalle__num">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div class="detalle__info">
        <span class="kicker">${nombreCategoria(s.categoria)}</span>
        <h2>${s.nombre}</h2>
        <p>${s.descripcion}</p>
        <ul class="beneficios">${s.beneficios.map((b) => `<li>${icono('check')} ${b}</li>`).join('')}</ul>
        <div class="detalle__pie">
          <div class="detalle__datos">
            <span>${icono('reloj')} ${s.duracion ?? 'Duración: consultar'}</span>
            <span class="precio">${s.precio != null ? `L ${s.precio.toLocaleString('es-HN')}` : 'Precio: consultar'}</span>
          </div>
          <a class="btn btn--oro" href="${linkWhatsApp(`Hola ${SPA.nombre}, quisiera reservar: ${s.nombre}.`)}" target="_blank" rel="noopener">${icono('calendario')} Reservar</a>
        </div>
      </div>
    </article>`
  ).join('');

  function pintar() {
    $$('.chip', filtros).forEach((b) => b.classList.toggle('activo', b.dataset.cat === cat));
    $$('.detalle', lista).forEach((d) => (d.hidden = cat !== 'todos' && d.dataset.cat !== cat));
  }
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    cat = b.dataset.cat;
    pintar();
  });
  pintar();
}

function paginaGaleria() {
  const filtros = $('#filtros');
  const rejilla = $('#rejilla');
  let cat = 'todos';
  filtros.innerHTML = [{ id: 'todos', nombre: 'Todas' }, ...CATEGORIAS]
    .map((c) => `<button class="chip" data-cat="${c.id}">${c.nombre}</button>`)
    .join('');
  rejilla.innerHTML = GALERIA.map(itemGaleria).join('');

  const pintar = () => {
    $$('.chip', filtros).forEach((b) => b.classList.toggle('activo', b.dataset.cat === cat));
    $$('.foto', rejilla).forEach((f) => (f.hidden = cat !== 'todos' && f.dataset.cat !== cat));
  };
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    cat = b.dataset.cat;
    pintar();
  });
  pintar();

  // Visor de fotos (lightbox)
  const visor = $('#visor');
  let actual = 0;
  const visibles = () => $$('.foto:not([hidden])', rejilla).map((f) => Number(f.dataset.indice));
  function mostrar(i) {
    actual = i;
    const g = GALERIA[i];
    $('.visor__media', visor).innerHTML = g.foto
      ? `<img src="${g.foto}" alt="${g.texto}">`
      : `<div class="marcador marcador--${i % 4}">${icono('camara')}<span>Aquí irá la foto real</span></div>`;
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
  // Si viene ?servicio=id desde otra página, se preselecciona
  const pre = servicioPorId(new URLSearchParams(location.search).get('servicio'));
  if (pre) select.value = pre.nombre;

  const fecha = $('#fecha');
  fecha.min = new Date().toISOString().slice(0, 10);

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
({ inicio: paginaInicio, servicios: paginaServicios, galeria: paginaGaleria, contacto: paginaContacto })[pagina]?.();
pintarPie();
decorar();
