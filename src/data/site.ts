// Datos de contacto (NAP) de Kempao: los mismos en el pie, en /contacto/ y en el schema.
// Lo que va a null no se publica.

const telefono = '662 47 90 17';
const telefonoIntl = '+34662479017';
const mensajeWhatsApp = 'Hola, Kempao. Quiero pedir precio para un envío.';

export const SITE = {
  url: 'https://kempao.es',
  nombre: 'Kempao',
  nombreLargo: 'Kempao Logística & Transporte',
  telefono,
  telefonoIntl,
  tel: `tel:${telefonoIntl}`,
  whatsapp: `https://wa.me/34662479017?text=${encodeURIComponent(mensajeWhatsApp)}`,
  whatsappBase: 'https://wa.me/34662479017',
  linkedin: 'https://www.linkedin.com/company/kempao-logistica-transporte',
  // Correo y datos del titular: mientras sean null no se muestran.
  email: null as string | null,
  titular: null as string | null,
  nif: null as string | null,
  domicilio: null as string | null,
  // La base aparece como Bilbao, Basauri o Arrigorriaga según la fuente: las tres son el Gran Bilbao.
  base: 'el Gran Bilbao',
  // Horario de su ficha de Google
  horario: 'Todos los días, de 9:00 a 22:00',
  horarioSchema: { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], abre: '09:00', cierra: '22:00' },
  zonas: ['Bizkaia', 'Araba/Álava', 'Gipuzkoa', 'Cantabria', 'Burgos'],
  // Endpoint del formulario: vacío hasta tener correo en el dominio (el formulario cae entonces a WhatsApp).
  formEndpoint: '',
};

export const NAV = [
  { href: '/transporte-urgente/', texto: 'Urgente', num: '01' },
  { href: '/transporte-mercancias-bizkaia/', texto: 'Bizkaia', num: '02' },
  { href: '/transporte-nacional/', texto: 'Nacional', num: '03' },
  { href: '/reparto-ultima-milla/', texto: 'Última milla', num: '04' },
];

export const MENU = [
  { href: '/como-trabajamos/', texto: 'Cómo trabajamos' },
  { href: '/sectores/industria/', texto: 'Industria' },
  { href: '/empresa/', texto: 'Empresa' },
  { href: '/preguntas-frecuentes/', texto: 'Preguntas' },
];
