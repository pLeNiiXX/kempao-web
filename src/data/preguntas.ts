// Preguntas frecuentes de /preguntas-frecuentes/, agrupadas. Incluyen las de la web actual y las «Más preguntas»
// que Google enseña para estas búsquedas (seo/AUDITORIA-SEO.md). Nada de plazos, tarifas ni flota sin confirmar.
import type { Faq } from './servicios';

export const GRUPOS: { titulo: string; id: string; faqs: Faq[] }[] = [
  {
    titulo: 'Servicios y zonas',
    id: 'servicios',
    faqs: [
      {
        q: '¿Qué zonas cubrís?',
        a: 'Bizkaia y las cuatro provincias que la rodean (Araba, Gipuzkoa, Cantabria y Burgos) en transporte regional, y cualquier punto de la península en nacional.',
      },
      {
        q: '¿Podéis recoger hoy?',
        a: 'Sí, si hay vehículo disponible. Si el envío es crítico, activamos un urgente: un vehículo y un conductor solo para tu carga, que salen en cuanto lo confirmas.',
      },
      {
        q: '¿Qué diferencia hay entre transporte urgente, express y mensajería?',
        a: 'La mensajería urgente mete tu envío en una red: pasa por naves, se clasifica y sale de reparto con muchos otros. El express o urgente dedicado lleva solo tu carga, de origen a destino, sin transbordos. Es más caro y mucho más predecible.',
      },
      {
        q: '¿Hacéis carga completa y parcial?',
        a: 'Las dos. Carga completa (FTL) con vehículo dedicado, o carga parcial (LTL) cuando tu mercancía puede compartir vehículo con otras que van en la misma dirección sin retrasarse. En ambos casos te damos una hora estimada.',
      },
      {
        q: '¿Qué es el grupaje?',
        a: 'Es la carga parcial: juntar en un mismo vehículo mercancías de varios clientes que van hacia la misma zona. Sale más barato que pagar un vehículo entero, a cambio de más paradas. Si tu plazo es justo, te conviene carga completa o un urgente.',
      },
      {
        q: '¿Hacéis última milla para tiendas online?',
        a: 'Sí: entregas con cita concertada, aviso previo y, si lo necesitas, recogida de devoluciones y embalajes.',
      },
      {
        q: '¿Qué es la logística inversa?',
        a: 'Es el camino de vuelta de la mercancía: devoluciones de clientes, cambios y embalajes o cajas que hay que recuperar.',
      },
    ],
  },
  {
    titulo: 'Mercancía',
    id: 'mercancia',
    faqs: [
      {
        q: '¿Qué mercancía transportáis?',
        a: 'Mercancía general en seco: cajas, bultos, piezas, material y documentación. Si tienes dudas con tu carga, pregúntanos antes de reservar.',
      },
      {
        q: '¿Hacéis transporte refrigerado o de mercancías peligrosas?',
        a: 'No. No transportamos carga refrigerada ni mercancías peligrosas (ADR). Preferimos decirlo claro antes de que tengas un problema en destino.',
      },
    ],
  },
  {
    titulo: 'Durante el envío',
    id: 'envio',
    faqs: [
      {
        q: '¿Trabajáis con franjas horarias y accesos complicados?',
        a: 'Sí. Ajustamos la franja de recogida y de entrega y coordinamos antes de salir los muelles, los cascos urbanos y las restricciones de acceso.',
      },
      {
        q: '¿Cómo sé dónde está mi envío?',
        a: 'Tienes un gestor asignado que te avisa en la recogida y en la entrega. Si algo cambia por el camino, te llama en cuanto lo sabe y te propone una alternativa.',
      },
      {
        q: '¿Qué es una POD?',
        a: 'Son las siglas de proof of delivery, la prueba de entrega: el comprobante de cuándo se entregó, dónde y quién lo recibió. La cerramos en cada servicio.',
      },
    ],
  },
  {
    titulo: 'Precio y contratación',
    id: 'precio',
    faqs: [
      {
        q: '¿Cuánto cuesta un transporte urgente?',
        a: 'Depende sobre todo de la distancia, del vehículo que haga falta, de las esperas en carga y descarga y de la hora del servicio. Te pasamos el precio antes de confirmar el envío.',
      },
      {
        q: '¿Qué IVA lleva el transporte de mercancías?',
        a: 'En la península y Baleares, el transporte de mercancías tributa al tipo general del IVA, el 21 %. En Canarias se aplica el IGIC, y los envíos a otros países tienen reglas propias.',
      },
      {
        q: '¿Cómo pido precio?',
        a: 'Por WhatsApp, por teléfono al 662 47 90 17 o con el formulario de contacto. Dinos origen, destino, qué hay que mover y para cuándo, y te respondemos en minutos.',
      },
    ],
  },
];

export const TODAS: Faq[] = GRUPOS.flatMap((g) => g.faqs);
