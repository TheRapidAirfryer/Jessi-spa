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

// Galería: fotos de clientas.
// Para agregar una foto real: guárdala en public/galeria/ y pon su ruta en "foto", por ejemplo '/galeria/facial-1.jpg'.
// Mientras "foto" sea null se muestra un marcador elegante.
export const GALERIA = [
  { foto: null, servicio: 'limpieza-facial', texto: 'Limpieza facial profunda', alto: 'alto' },
  { foto: null, servicio: 'masajes', texto: 'Masaje relajante' },
  { foto: null, servicio: 'sueroterapia', texto: 'Sueroterapia Glutation IV' },
  { foto: null, servicio: 'exfoliacion-corporal', texto: 'Exfoliación corporal' },
  { foto: null, servicio: 'anti-edad', texto: 'Tratamiento anti-edad', alto: 'alto' },
  { foto: null, servicio: 'cupping', texto: 'Ventosaterapia' },
  { foto: null, servicio: 'drenaje-linfatico', texto: 'Drenaje linfático', alto: 'alto' },
  { foto: null, servicio: 'limpieza-facial', texto: 'Antes y después: facial' },
  { foto: null, servicio: 'masajes', texto: 'Masaje reductor' },
  { foto: null, servicio: 'anti-edad', texto: 'Antes y después: anti-edad' },
  { foto: null, servicio: 'exfoliacion-corporal', texto: 'Piel renovada' },
  { foto: null, servicio: 'cupping', texto: 'Sesión de cupping', alto: 'alto' },
];
