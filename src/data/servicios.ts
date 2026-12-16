// Contenido de las páginas de servicio y de sector. Todo lo que se afirma sale de lo que la propia Kempao promete en su
// web (vehículo dedicado, ruta directa, pocas manos, POD, gestor asignado, franjas, en seco y no ADR). Nada de cifras,
// flota, plazos garantizados ni clientes.

export interface Faq {
  q: string;
  a: string;
}

export interface Caso {
  icono: string;
  titulo: string;
  texto: string;
}

export interface Grupo {
  titulo: string;
  lugares: string[];
}

export interface Servicio {
  slug: string;
  num: string;
  corto: string;
  nombre: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Ilustración propia de la cabecera y de la fila de la portada */
  dibujo: 'reloj' | 'bizkaia' | 'carga' | 'franja' | 'linea';
  /** Fila de la portada */
  lema: string;
  resumen: string;
  etiquetas: string[];
  cuando: { titulo: string; casos: Caso[] };
  incluye: string[];
  /** Bloque propio de cada página (comparativa, explicación…) */
  explica?: { titulo: string; texto: string; columnas?: { titulo: string; texto: string }[] };
  destinos?: { titulo: string; texto: string; grupos: Grupo[] };
  faqs: Faq[];
  relacionados: string[];
  ancla: string;
  serviceType: string;
  /** Títulos propios de los bloques «Qué incluye» y «Preguntas» */
  incluyeTitulo: string;
  preguntasTitulo: string;
  /** Zona del schema Service */
  zona: 'bizkaia' | 'regional' | 'nacional';
}

export const SERVICIOS: Servicio[] = [
  {
    slug: 'transporte-urgente',
    num: '01',
    corto: 'Urgente',
    nombre: 'Transporte urgente',
    title: 'Transporte urgente en Bilbao con vehículo dedicado | Kempao',
    description:
      'Cuando la entrega no puede esperar, un vehículo con conductor lleva solo tu carga: de A a B, sin transbordos y con POD al entregar. Pide precio ahora.',
    h1: 'Transporte urgente en Bilbao y Bizkaia, con un vehículo solo para tu carga',
    intro:
      'Hay envíos que no pueden esperar a la ruta de mañana. Para esos activamos un vehículo y un conductor que llevan solo lo tuyo, de tu puerta a la suya, sin paradas que no hayas pedido.',
    dibujo: 'reloj',
    lema: 'Cuando no puede esperar.',
    resumen: 'Un vehículo y un conductor solo para tu carga. Sale cuando lo activas y va directo, sin desvíos ni consolidaciones.',
    etiquetas: ['Vehículo dedicado', 'Recogida hoy, si hay vehículo', 'De A a B', 'POD'],
    cuando: {
      titulo: 'Cuándo tiene sentido pagar un urgente',
      casos: [
        { icono: 'factory', titulo: 'Una línea parada', texto: 'Falta una pieza, un repuesto o un utillaje, y cada hora sin producir cuesta más que el envío.' },
        { icono: 'calendar-x', titulo: 'Un pedido que se ha ido de fecha', texto: 'Tu cliente lo espera hoy y la paquetería no llega. Lo llevamos directo, sin pasar por ninguna nave.' },
        { icono: 'files', titulo: 'Papeles y muestras con hora', texto: 'Documentación, prototipos o muestras que tienen que estar en otra sede antes de una reunión o de un cierre.' },
        { icono: 'hand-palm', titulo: 'Lo que no debe pasar por cinco manos', texto: 'Mercancía delicada que prefieres que no haga transbordos ni duerma en un almacén.' },
      ],
    },
    incluye: [
      'Vehículo y conductor dedicados a tu carga',
      'Recogida en el día, según disponibilidad',
      'Ruta directa, sin consolidar con otras cargas',
      'Aviso en la recogida y en la entrega',
      'Estiba y amarre correctos',
      'POD al entregar: hora, lugar y quién lo recibe',
    ],
    explica: {
      titulo: 'Urgente no es lo mismo que mensajería urgente',
      texto:
        'Las dos cosas se llaman «urgente», pero funcionan al revés. La diferencia está en cuántas paradas hace tu carga antes de llegar.',
      columnas: [
        {
          titulo: 'Mensajería urgente',
          texto:
            'Tu bulto entra en una red. Lo recogen, pasa por una o varias naves, se clasifica y sale de reparto junto a cientos de envíos más. Es eficiente para paquetes pequeños sin hora crítica.',
        },
        {
          titulo: 'Urgente con vehículo dedicado',
          texto:
            'Tu carga sube a un vehículo que sale solo para ella y no para hasta el destino. Nadie más la toca por el camino y sabes a qué hora llega. Es lo que hacemos.',
        },
      ],
    },
    faqs: [
      {
        q: '¿Cuánto tarda en salir un urgente?',
        a: 'Depende de la disponibilidad de vehículo en ese momento. Llámanos o escríbenos por WhatsApp con origen, destino y qué hay que mover, y te decimos la hora de recogida antes de confirmar nada.',
      },
      {
        q: '¿Qué diferencia hay entre transporte urgente y mensajería urgente?',
        a: 'La mensajería urgente mete tu envío en una red con naves y clasificación, junto a otros muchos. El urgente con vehículo dedicado lleva solo tu carga, de origen a destino, sin transbordos. Es más caro y mucho más predecible.',
      },
      {
        q: '¿Cuánto cuesta un transporte urgente?',
        a: 'Depende sobre todo de la distancia, del vehículo que haga falta, de las esperas en carga y descarga y de la hora del servicio. Te pasamos el precio antes de confirmar el envío, sin sorpresas al final.',
      },
      {
        q: '¿Puedo saber dónde está mi envío?',
        a: 'Sí. Te avisamos en la recogida y en la entrega, y si algo cambia por el camino te llamamos en cuanto lo sabemos.',
      },
    ],
    relacionados: ['sectores/industria', 'transporte-mercancias-bizkaia', 'transporte-nacional'],
    ancla: 'transporte urgente con vehículo dedicado',
    serviceType: 'Transporte urgente de mercancías con vehículo dedicado',
    incluyeTitulo: 'Qué incluye un urgente',
    preguntasTitulo: 'Preguntas sobre el urgente',
    zona: 'nacional',
  },
  {
    slug: 'transporte-mercancias-bizkaia',
    num: '02',
    corto: 'Bizkaia',
    nombre: 'Bizkaia y alrededores',
    title: 'Transporte de mercancías en Bizkaia y alrededores | Kempao',
    description:
      'Rutas directas por Bizkaia y provincias vecinas, con franjas de entrega pactadas y un gestor que coordina accesos y cambios. Pide precio para tu envío.',
    h1: 'Transporte de mercancías en Bizkaia y provincias limítrofes',
    intro:
      'Bizkaia, Araba, Gipuzkoa, Cantabria y Burgos son nuestra distancia corta. Rutas directas, franjas ajustadas y la carga en las mismas manos de la recogida a la entrega.',
    dibujo: 'bizkaia',
    lema: 'Rutas cortas, franjas exactas.',
    resumen:
      'Bizkaia y las cuatro provincias que la rodean, con horarios ajustados, rutas directas y la mercancía en las mismas manos de principio a fin.',
    etiquetas: ['Franjas pactadas', 'Cascos urbanos', 'Muelles y accesos'],
    cuando: {
      titulo: 'Para lo que se mueve cerca y no admite retrasos',
      casos: [
        { icono: 'warehouse', titulo: 'Entre tus centros', texto: 'Mover mercancía entre tu nave, tus almacenes o tus tiendas sin depender de la ruta de una red.' },
        { icono: 'clock-countdown', titulo: 'Entregas con hora de muelle', texto: 'El cliente te da una franja de descarga y hay que entrar en ella, no media hora después.' },
        { icono: 'map-trifold', titulo: 'Cascos urbanos y accesos difíciles', texto: 'Calles estrechas, horarios de carga y descarga, polígonos con control de acceso. Lo resolvemos antes de salir.' },
        { icono: 'trend-up', titulo: 'Picos de trabajo', texto: 'Semanas con más volumen del habitual en las que necesitas refuerzo y no puedes permitirte que llegue tarde.' },
      ],
    },
    incluye: [
      'Ruta directa, sin rodeos',
      'Franja de recogida y de entrega pactada',
      'Coordinación de muelles, accesos y cascos urbanos',
      'Un gestor asignado que conoce tu envío',
      'Verificación en origen y POD en destino',
      'Aviso con alternativa si cambia el guion',
    ],
    destinos: {
      titulo: 'Nuestra distancia corta',
      texto: 'Toda Bizkaia y las cuatro provincias con las que limita. Si la recogida y la entrega están en esta zona, es un regional.',
      grupos: [
        { titulo: 'Bizkaia', lugares: ['Gran Bilbao', 'Margen Izquierda', 'Uribe Kosta', 'Txorierri', 'Duranguesado', 'Busturialdea', 'Lea-Artibai', 'Arratia', 'Encartaciones'] },
        { titulo: 'Araba / Álava', lugares: ['Vitoria-Gasteiz', 'Aiaraldea', 'Llanada alavesa'] },
        { titulo: 'Gipuzkoa', lugares: ['Donostia', 'Debabarrena', 'Goierri', 'Bidasoa'] },
        { titulo: 'Cantabria', lugares: ['Santander', 'Castro Urdiales', 'Laredo', 'Torrelavega'] },
        { titulo: 'Burgos', lugares: ['Burgos', 'Miranda de Ebro', 'Las Merindades'] },
      ],
    },
    faqs: [
      {
        q: '¿Podéis recoger hoy dentro de Bizkaia?',
        a: 'Sí, si hay vehículo disponible. Si la entrega es crítica y no puede depender de la disponibilidad, lo mejor es un urgente con vehículo dedicado.',
      },
      {
        q: '¿Entráis en cascos urbanos y zonas con horario de carga y descarga?',
        a: 'Sí. Antes de salir revisamos los horarios de carga y descarga, las restricciones de acceso y dónde se puede parar, para que la entrega no se quede en la puerta.',
      },
      {
        q: '¿Qué pasa si en destino no hay nadie para recibir?',
        a: 'Te avisamos en el momento y buscamos contigo una alternativa antes de dar la vuelta.',
      },
    ],
    relacionados: ['transporte-urgente', 'reparto-ultima-milla', 'transporte-nacional'],
    ancla: 'transporte de mercancías en Bizkaia',
    serviceType: 'Transporte de mercancías por carretera en Bizkaia y provincias limítrofes',
    incluyeTitulo: 'Qué incluye un regional',
    preguntasTitulo: 'Preguntas sobre el regional',
    zona: 'regional',
  },
  {
    slug: 'transporte-nacional',
    num: '03',
    corto: 'Nacional',
    nombre: 'Nacional',
    title: 'Transporte nacional desde Bilbao: carga completa y parcial',
    description:
      'De Bilbao a cualquier punto de la península con vehículo dedicado o carga parcial, ruta directa y hora estimada de entrega desde que confirmas el servicio.',
    h1: 'Transporte nacional desde Bilbao a toda la península',
    intro:
      'Carga completa o parcial desde Bilbao a cualquier punto de la península, con la ruta definida antes de salir y una hora estimada desde que confirmas el servicio.',
    dibujo: 'carga',
    lema: 'Toda la península, sin sorpresas.',
    resumen: 'Carga completa o parcial a cualquier punto de la península, con ruta directa y el estado del envío siempre a mano.',
    etiquetas: ['Carga completa', 'Carga parcial', 'Hora estimada'],
    cuando: {
      titulo: 'Cuándo te conviene el nacional',
      casos: [
        { icono: 'package', titulo: 'Pedidos a clientes de fuera', texto: 'Mercancía que tiene que llegar entera y a su hora a una nave o una tienda de otra comunidad.' },
        { icono: 'arrows-left-right', titulo: 'Traslados entre sedes', texto: 'Material que va de tu centro de Bizkaia a otro centro tuyo en la península, sin pasar por redes intermedias.' },
        { icono: 'stack', titulo: 'Cargas que no llenan un vehículo', texto: 'Cuando no te compensa pagar un vehículo entero y el plazo permite compartir ruta.' },
      ],
    },
    incluye: [
      'Ruta definida antes de salir',
      'Hora estimada de entrega al confirmar',
      'Un gestor de principio a fin',
      'El estado del envío siempre a mano',
      'Pocas manipulaciones, estiba y amarre correctos',
      'POD al cierre',
    ],
    explica: {
      titulo: 'Carga completa o carga parcial',
      texto: 'Si no sabes cuál te conviene, cuéntanos qué mueves, cuánto ocupa y para cuándo lo necesitas. Te decimos cuál sale mejor y por qué.',
      columnas: [
        {
          titulo: 'Carga completa (FTL)',
          texto: 'El vehículo va solo para ti. Conviene cuando tu carga lo llena, cuando es delicada o cuando el plazo no admite paradas.',
        },
        {
          titulo: 'Carga parcial (LTL)',
          texto: 'Tu mercancía comparte vehículo con otras que van en la misma dirección. Sale más a cuenta cuando no llenas un vehículo y el plazo lo permite.',
        },
      ],
    },
    destinos: {
      titulo: 'Algunos destinos desde Bilbao',
      texto: 'Llegamos a cualquier punto de la península. Estos son solo ejemplos para hacerte una idea del mapa.',
      grupos: [
        { titulo: 'Norte', lugares: ['Santander', 'Oviedo', 'Gijón', 'León', 'A Coruña', 'Vigo'] },
        { titulo: 'Valle del Ebro', lugares: ['Vitoria-Gasteiz', 'Logroño', 'Pamplona', 'Zaragoza'] },
        { titulo: 'Centro', lugares: ['Burgos', 'Valladolid', 'Salamanca', 'Madrid'] },
        { titulo: 'Mediterráneo', lugares: ['Barcelona', 'Tarragona', 'Valencia', 'Alicante', 'Murcia'] },
        { titulo: 'Sur', lugares: ['Sevilla', 'Córdoba', 'Granada', 'Málaga'] },
      ],
    },
    faqs: [
      {
        q: '¿Qué es mejor, carga completa o grupaje?',
        a: 'El grupaje (carga parcial) junta en un vehículo mercancías de varios clientes que van en la misma dirección. Es más barato si no llenas un vehículo, pero hace más paradas. La carga completa va solo para ti: más directa y más predecible. Te recomendamos una u otra según tu carga y tu plazo.',
      },
      {
        q: '¿Cómo sé cuándo llega mi envío?',
        a: 'Al confirmar el servicio te damos una hora estimada de entrega. Después te avisamos en la recogida y en la entrega, y si cambia algo por el camino, te llamamos antes.',
      },
      {
        q: '¿Llegáis a cualquier punto de la península?',
        a: 'Sí. Dinos origen y destino y te confirmamos ruta y hora estimada.',
      },
    ],
    relacionados: ['transporte-urgente', 'transporte-mercancias-bizkaia', 'como-trabajamos'],
    ancla: 'transporte nacional desde Bilbao',
    serviceType: 'Transporte nacional de mercancías por carretera, carga completa y parcial',
    incluyeTitulo: 'Qué incluye un nacional',
    preguntasTitulo: 'Preguntas sobre el nacional',
    zona: 'nacional',
  },
  {
    slug: 'reparto-ultima-milla',
    num: '04',
    corto: 'Última milla',
    nombre: 'Última milla',
    title: 'Reparto de última milla en Bilbao y Bizkaia | Kempao',
    description:
      'Entregas a tienda y a cliente final con cita pactada, aviso previo y prueba de entrega. Y, si lo necesitas, recogemos devoluciones y embalajes.',
    h1: 'Reparto de última milla en Bilbao y Bizkaia',
    intro:
      'La última milla es la única parte del envío que ve tu cliente. Entregamos con cita, avisamos antes de llegar y, si lo necesitas, recogemos devoluciones y embalajes.',
    dibujo: 'franja',
    lema: 'La parte que ve tu cliente.',
    resumen:
      'Entregas a tienda o a domicilio con cita concertada, aviso previo y cuidado en la puerta. Si lo necesitas, también recogemos lo que vuelve.',
    etiquetas: ['Cita y aviso', 'Logística inversa', 'E-commerce'],
    cuando: {
      titulo: 'Cuando la entrega también es tu marca',
      casos: [
        { icono: 'storefront', titulo: 'Tiendas que reponer', texto: 'Reposición dentro de la franja de cada tienda, con los accesos y la descarga resueltos antes de llegar.' },
        { icono: 'shopping-bag-open', titulo: 'Tienda online con pedidos que importan', texto: 'Pedidos voluminosos o delicados que no quieres que viajen en una red de paquetería.' },
        { icono: 'arrow-u-up-left', titulo: 'Devoluciones y embalajes', texto: 'Recogemos lo que vuelve: devoluciones, embalajes o cajas retornables.' },
        { icono: 'puzzle-piece', titulo: 'Integrado con tu operativa', texto: 'Nos adaptamos a tus horas de salida y a tu forma de trabajar, no al revés.' },
      ],
    },
    incluye: [
      'Hora concertada con quien recibe',
      'Aviso antes de llegar',
      'Ruta directa y pocas manos',
      'Cuidado en la puerta',
      'POD al cierre de cada entrega',
      'Logística inversa opcional: retornos y embalajes',
    ],
    explica: {
      titulo: 'Logística inversa: lo que vuelve también cuenta',
      texto:
        'Una devolución mal gestionada es un cliente que no repite. Si tu operación tiene retornos, embalajes o cajas que hay que recuperar, también nos encargamos de recogerlos.',
    },
    faqs: [
      {
        q: '¿Hacéis última milla para tiendas online?',
        a: 'Sí: entregas con cita concertada, aviso previo y, si lo necesitas, recogida de devoluciones y embalajes.',
      },
      {
        q: '¿Qué es la logística inversa?',
        a: 'Es el camino de vuelta de la mercancía: devoluciones de clientes, productos que se cambian y embalajes o cajas que hay que recuperar.',
      },
      {
        q: '¿Avisáis a quien recibe antes de llegar?',
        a: 'Sí. Concertamos la hora y avisamos antes de la entrega para que haya alguien para recibir y no haga falta volver.',
      },
    ],
    relacionados: ['transporte-mercancias-bizkaia', 'transporte-urgente', 'como-trabajamos'],
    ancla: 'reparto de última milla en Bizkaia',
    serviceType: 'Reparto de última milla y logística inversa',
    incluyeTitulo: 'Qué incluye la última milla',
    preguntasTitulo: 'Preguntas sobre la última milla',
    zona: 'bizkaia',
  },
];

export const INDUSTRIA: Servicio = {
  slug: 'sectores/industria',
  num: '',
  corto: 'Industria',
  nombre: 'Transporte urgente para la industria',
  title: 'Transporte urgente para la industria en Bizkaia | Kempao',
  description:
    'Repuestos, utillaje o piezas que paran una línea: recogida en el día si hay disponibilidad y viaje directo a planta en vehículo dedicado, con POD.',
  h1: 'Transporte urgente para la industria: cuando la línea no puede esperar',
  intro:
    'Bizkaia fabrica, y cuando una pieza falta, la línea para. Un urgente de Kempao sale con vehículo y conductor solo para esa pieza y la lleva directa a planta.',
  dibujo: 'linea',
  lema: '',
  resumen: '',
  etiquetas: [],
  cuando: {
    titulo: 'Lo que suele llegar con prisa',
    casos: [
      { icono: 'gear-six', titulo: 'Repuestos', texto: 'La pieza que ha fallado y sin la que la máquina no arranca.' },
      { icono: 'wrench', titulo: 'Utillaje y herramientas', texto: 'Herramientas o utillaje que vuelven de reparación o tienen que ir a otra planta.' },
      { icono: 'cpu', titulo: 'Componentes', texto: 'El lote que falta para cerrar un pedido o arrancar un turno.' },
      { icono: 'file-text', titulo: 'Documentación técnica', texto: 'Planos, certificados o papeles que tienen que estar firmados en otra sede hoy.' },
    ],
  },
  incluye: [
    'Recogida en el día, según disponibilidad',
    'Vehículo y conductor solo para tu pieza',
    'Viaje directo, sin naves intermedias',
    'Acceso a planta y muelle coordinados antes de salir',
    'Aviso en la recogida y en la entrega',
    'POD con hora y quién lo recibe',
  ],
  explica: {
    titulo: 'En seco y sin ADR',
    texto:
      'Llevamos mercancía general en seco. No transportamos mercancías peligrosas (ADR) ni carga refrigerada. Si tu pieza va con aceites, químicos o baterías clasificadas, avísanos antes y te decimos si podemos llevarla.',
  },
  faqs: [
    {
      q: '¿Podéis ir a buscar una pieza a otra provincia?',
      a: 'Sí. La recogida puede estar en Bizkaia, en una provincia vecina o en cualquier punto de la península, y la entrega, directa en tu planta.',
    },
    {
      q: '¿Entregáis en muelle o directamente en planta?',
      a: 'Donde nos digáis que se pueda descargar. Antes de salir coordinamos el acceso, el muelle y quién va a recibir.',
    },
    {
      q: '¿Qué hago si la línea está parada ahora mismo?',
      a: 'Llámanos al 662 47 90 17. Dinos dónde está la pieza, a dónde va y cuánto pesa o abulta, y te decimos al momento si hay vehículo y a qué hora puede recoger.',
    },
  ],
  relacionados: ['transporte-urgente', 'transporte-mercancias-bizkaia', 'como-trabajamos'],
  ancla: 'transporte urgente para la industria',
  serviceType: 'Transporte urgente industrial: repuestos, utillaje y componentes',
  incluyeTitulo: 'Qué incluye un urgente para planta',
  preguntasTitulo: 'Preguntas de la industria',
  zona: 'nacional',
};

export const PAGINAS: Record<string, { nombre: string; href: string }> = {
  ...Object.fromEntries(SERVICIOS.map((s) => [s.slug, { nombre: s.nombre, href: `/${s.slug}/` }])),
  'sectores/industria': { nombre: 'Industria y línea parada', href: '/sectores/industria/' },
  'como-trabajamos': { nombre: 'Cómo trabajamos', href: '/como-trabajamos/' },
};

/** Las seis preguntas de la web actual, con sus respuestas reescritas (en Framer solo estaban en el JavaScript). */
export const FAQ_PORTADA: Faq[] = [
  {
    q: '¿Qué zonas cubrís?',
    a: 'Bizkaia y las cuatro provincias que la rodean (Araba, Gipuzkoa, Cantabria y Burgos) en regional, y cualquier punto de la península en nacional.',
  },
  {
    q: '¿Podéis recoger hoy?',
    a: 'Sí, si hay vehículo disponible. Si es crítico, activamos un urgente: vehículo y conductor solo para tu carga.',
  },
  {
    q: '¿Trabajáis con franjas horarias y accesos complicados?',
    a: 'Sí. Ajustamos la franja y coordinamos antes de salir los muelles, los cascos urbanos y las restricciones de acceso.',
  },
  {
    q: '¿Hacéis carga completa y parcial?',
    a: 'Las dos: carga completa con vehículo dedicado, o parcial cuando tu mercancía puede compartir ruta sin retrasarse. En ambos casos te damos una hora estimada.',
  },
  {
    q: '¿Qué mercancía transportáis?',
    a: 'Mercancía general en seco. No hacemos refrigerado ni mercancías peligrosas (ADR). Si tienes dudas con tu carga, pregúntanos antes.',
  },
  {
    q: '¿Hacéis última milla para tiendas online?',
    a: 'Sí: entregas con cita concertada, aviso previo y, si lo necesitas, recogida de devoluciones y embalajes.',
  },
];
