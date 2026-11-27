// ===== Datos del spa =====
// Todo lo que el cliente puede querer cambiar está aquí.

export const SPA = {
  nombre: 'Jessi Spa',
  eslogan: 'Belleza, calma y bienestar',
  whatsapp: '50498288160', // sin espacios ni signos, con código de país
  telefono: '+504 9828-8160',
  // Pendiente: confirmar con la clienta. Mientras sea null, el sitio muestra "Por confirmar".
  direccion: null,
  horario: null, // ejemplo: [['Lunes a viernes', '9:00 a. m. – 6:00 p. m.'], ['Sábado', '9:00 a. m. – 2:00 p. m.']]
  instagram: null, // ejemplo: 'jessispa.hn'
  facebook: null,
};

// Fotos de muestra (Unsplash, uso libre). Cámbialas por fotos reales del spa cuando las tengas:
// guarda la foto en public/fotos/ y usa su ruta, por ejemplo '/fotos/facial.jpg'.
export const unsplash = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
export const FOTOS = {
  portada: unsplash('1598901986949-f593ff2a31a6', 2000),
  ambiente: unsplash('1696841212541-449ca29397cc', 1000),
  vela: unsplash('1772915022472-ffc1df2d6051', 1800),
  piedras: unsplash('1600334089648-b0d9d3028eb2', 1800),
  velas: unsplash('1620733723572-11c53f73a416', 1800),
};

// Categorías para filtrar servicios y galería
export const CATEGORIAS = [
  { id: 'facial', nombre: 'Faciales' },
  { id: 'corporal', nombre: 'Corporales' },
  { id: 'bienestar', nombre: 'Bienestar' },
];

// Servicios (del flyer). precio y duracion en null = "Consultar".
export const SERVICIOS = [
  {
    id: 'limpieza-facial',
    imagen: unsplash('1552693673-1bf958298935', 900),
    nombre: 'Limpieza facial profunda',
    categoria: 'facial',
    icono: 'gota',
    resumen: 'Piel limpia, fresca y luminosa desde la primera sesión.',
    descripcion:
      'Limpieza en varias etapas: desmaquillado, exfoliación suave, vapor, extracción de impurezas y mascarilla según tu tipo de piel. Ideal para poros obstruidos, puntos negros y piel opaca.',
    beneficios: ['Elimina impurezas y puntos negros', 'Afina la textura de la piel', 'Mejora la absorción de tus cremas'],
    duracion: null,
    precio: null,
  },
  {
    id: 'exfoliacion-corporal',
    imagen: unsplash('1544161515-4ab6ce6db874', 900),
    nombre: 'Exfoliación corporal',
    categoria: 'corporal',
    icono: 'hoja',
    resumen: 'Renueva tu piel y siéntela suave como seda.',
    descripcion:
      'Retiramos las células muertas con exfoliantes naturales y terminamos con hidratación profunda. Tu piel queda más suave, uniforme y lista para lucir.',
    beneficios: ['Piel suave e hidratada', 'Tono más uniforme', 'Activa la circulación'],
    duracion: null,
    precio: null,
  },
  {
    id: 'masajes',
    imagen: unsplash('1639162906614-0603b0ae95fd', 900),
    nombre: 'Masajes relajantes y reductores',
    categoria: 'corporal',
    icono: 'manos',
    resumen: 'Libera tensiones o moldea tu figura, tú eliges.',
    descripcion:
      'El masaje relajante alivia el estrés y la tensión muscular con movimientos suaves y aceites aromáticos. El masaje reductor trabaja zonas específicas para ayudar a moldear la figura y reducir medidas.',
    beneficios: ['Alivia el estrés y el cansancio', 'Ayuda a reducir medidas', 'Mejora el descanso'],
    duracion: null,
    precio: null,
  },
  {
    id: 'sueroterapia',
    imagen: unsplash('1515377905703-c4788e51af15', 900),
    nombre: 'Sueroterapia Glutation IV',
    categoria: 'bienestar',
    icono: 'suero',
    resumen: 'Luminosidad y energía desde adentro.',
    descripcion:
      'Aplicación intravenosa de glutatión, un potente antioxidante que ayuda a aclarar y unificar el tono de la piel, y a mejorar tu energía. Se aplica con valoración previa.',
    beneficios: ['Piel más luminosa', 'Acción antioxidante', 'Más energía y vitalidad'],
    duracion: null,
    precio: null,
  },
  {
    id: 'cupping',
    imagen: unsplash('1600334089648-b0d9d3028eb2', 900),
    nombre: 'Ventosaterapia / Cupping',
    categoria: 'bienestar',
    icono: 'ventosa',
    resumen: 'Técnica milenaria para soltar contracturas.',
    descripcion:
      'Las ventosas crean una succión suave que estimula la circulación, relaja la musculatura y ayuda a liberar contracturas. Puede combinarse con masaje.',
    beneficios: ['Libera contracturas', 'Estimula la circulación', 'Alivia dolores musculares'],
    duracion: null,
    precio: null,
  },
  {
    id: 'drenaje-linfatico',
    imagen: unsplash('1757689314932-bec6e9c39e51', 900),
    nombre: 'Drenaje linfático',
    categoria: 'corporal',
    icono: 'ondas',
    resumen: 'Desinflama y aligera tu cuerpo.',
    descripcion:
      'Masaje con movimientos rítmicos y suaves que estimulan el sistema linfático. Ayuda a reducir la retención de líquidos y la inflamación, y es muy recomendado después de cirugías estéticas.',
    beneficios: ['Reduce la retención de líquidos', 'Desinflama', 'Ideal en postoperatorios'],
    duracion: null,
    precio: null,
  },
  {
    id: 'anti-edad',
    imagen: unsplash('1570172619644-dfd03ed5d881', 900),
    nombre: 'Tratamientos anti-edad',
    categoria: 'facial',
    icono: 'brillo',
    resumen: 'Firmeza y juventud para tu rostro.',
    descripcion:
      'Protocolos faciales que estimulan el colágeno, suavizan líneas de expresión y devuelven firmeza al rostro. Te recomendamos el tratamiento ideal después de una valoración.',
    beneficios: ['Suaviza líneas de expresión', 'Devuelve firmeza', 'Rostro descansado y luminoso'],
    duracion: null,
    precio: null,
  },
];

// Galería: fotos de clientas (ahora con fotos de muestra hasta tener las reales).
// Para agregar una foto real: guárdala en public/galeria/ y pon su ruta en "foto", por ejemplo '/galeria/facial-1.jpg'.
// Por ahora son fotos de muestra. Si "foto" es null se muestra un marcador.
export const GALERIA = [
  { foto: unsplash('1570172619644-dfd03ed5d881', 900), servicio: 'limpieza-facial', texto: 'Limpieza facial profunda', alto: 'alto' },
  { foto: unsplash('1639162906614-0603b0ae95fd', 900), servicio: 'masajes', texto: 'Masaje relajante' },
  { foto: unsplash('1515377905703-c4788e51af15', 900), servicio: 'sueroterapia', texto: 'Sueroterapia Glutation IV' },
  { foto: unsplash('1544161515-4ab6ce6db874', 900), servicio: 'exfoliacion-corporal', texto: 'Exfoliación corporal' },
  { foto: unsplash('1761718209835-c8586b7dcac0', 900), servicio: 'anti-edad', texto: 'Tratamiento anti-edad', alto: 'alto' },
  { foto: unsplash('1696841212541-449ca29397cc', 900), servicio: 'cupping', texto: 'Ventosaterapia' },
  { foto: unsplash('1757689314932-bec6e9c39e51', 900), servicio: 'drenaje-linfatico', texto: 'Drenaje linfático', alto: 'alto' },
  { foto: unsplash('1616394584738-fc6e612e71b9', 900), servicio: 'limpieza-facial', texto: 'Antes y después: facial' },
  { foto: unsplash('1741522509438-a120c0bb5e88', 900), servicio: 'masajes', texto: 'Masaje reductor' },
  { foto: unsplash('1552693673-1bf958298935', 900), servicio: 'anti-edad', texto: 'Antes y después: anti-edad' },
  { foto: unsplash('1600334089648-b0d9d3028eb2', 900), servicio: 'exfoliacion-corporal', texto: 'Piel renovada' },
  { foto: unsplash('1598901986949-f593ff2a31a6', 900), servicio: 'cupping', texto: 'Sesión de cupping', alto: 'alto' },
];

// Productos de ejemplo. imagen en null = se muestra un ícono.
// Para poner la foto real: guárdala en public/productos/ y pon la ruta, por ejemplo '/productos/crema-cartone.webp'.
export const PRODUCTOS = [
  {
    id: 'crema-cartone',
    nombre: 'Crema Cartoné',
    tipo: 'Cuidado facial',
    icono: 'tarro',
    resumen: 'Crema hidratante para una piel suave, nutrida y luminosa todos los días.',
    precio: null,
    imagen: null,
  },
  {
    id: 'kit-arroz',
    nombre: 'Kit de arroz',
    tipo: 'Kit facial',
    icono: 'kit',
    resumen: 'Rutina completa a base de arroz que ayuda a aclarar, unificar el tono y dar brillo natural.',
    precio: null,
    imagen: null,
  },
  {
    id: 'control-acne',
    nombre: 'Control de acné',
    tipo: 'Tratamiento facial',
    icono: 'gotero',
    resumen: 'Ayuda a controlar granitos, grasa y marcas para una piel más limpia y uniforme.',
    precio: null,
    imagen: null,
  },
  {
    id: 'exfoliante-corporal',
    nombre: 'Exfoliante corporal',
    tipo: 'Cuidado corporal',
    icono: 'frasco',
    resumen: 'Elimina células muertas y deja la piel del cuerpo suave como seda.',
    precio: null,
    imagen: null,
  },
  {
    id: 'exfoliante-facial',
    nombre: 'Exfoliante facial',
    tipo: 'Cuidado facial',
    icono: 'tubo',
    resumen: 'Exfoliación suave que limpia los poros y renueva la piel del rostro.',
    precio: null,
    imagen: null,
  },
];
