import { SITE } from '../data/site';
import { SERVICIOS, INDUSTRIA } from '../data/servicios';

export const abs = (path: string) => new URL(path, SITE.url).href;

export interface Crumb {
  name: string;
  path: string;
}

export const EMPRESA = abs('/#empresa');

/**
 * Kempao como negocio local con zona de servicio (sin dirección postal publicada).
 * Sin legalName hasta confirmar la sociedad, sin AggregateRating (no hay reseñas y Google no admite las autodeclaradas).
 */
export function empresaNode() {
  return {
    '@type': 'LocalBusiness',
    '@id': EMPRESA,
    name: SITE.nombre,
    alternateName: SITE.nombreLargo,
    url: abs('/'),
    logo: abs('/marca/kempao-logo.png'),
    image: [abs('/og/kempao.jpg')],
    description:
      'Empresa de transporte de mercancías por carretera del Gran Bilbao: transporte urgente con vehículo dedicado, regional en Bizkaia y provincias limítrofes, nacional (carga completa y parcial) y reparto de última milla. Mercancía general en seco, no ADR.',
    slogan: 'Hora que damos, hora que cumplimos.',
    telephone: SITE.telefonoIntl,
    ...(SITE.email ? { email: SITE.email } : {}),
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: SITE.horarioSchema.dias, opens: SITE.horarioSchema.abre, closes: SITE.horarioSchema.cierra },
    ],
    areaServed: [
      ...SITE.zonas.map((name) => ({ '@type': 'AdministrativeArea', name })),
      { '@type': 'Country', name: 'España' },
    ],
    knowsLanguage: ['es'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de transporte',
      itemListElement: [...SERVICIOS, INDUSTRIA].map((s) => ({ '@type': 'Offer', itemOffered: { '@id': abs(`/${s.slug}/#servicio`) } })),
    },
    sameAs: [SITE.linkedin],
  };
}

export function websiteNode() {
  return { '@type': 'WebSite', '@id': abs('/#web'), url: abs('/'), name: SITE.nombre, inLanguage: 'es-ES', publisher: { '@id': EMPRESA } };
}

export function webPageNode(o: { path: string; name: string; description: string; type?: string; image?: string; hasBreadcrumb?: boolean }) {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': abs(o.path) + '#pagina',
    url: abs(o.path),
    name: o.name,
    description: o.description,
    inLanguage: 'es-ES',
    isPartOf: { '@id': abs('/#web') },
    about: { '@id': EMPRESA },
    ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(o.image) } } : {}),
    ...(o.hasBreadcrumb ? { breadcrumb: { '@id': abs(o.path) + '#migas' } } : {}),
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(path) + '#migas',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqNode(path: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': abs(path) + '#preguntas',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

const ZONAS = {
  bizkaia: [{ '@type': 'AdministrativeArea', name: 'Bizkaia' }],
  regional: SITE.zonas.map((name) => ({ '@type': 'AdministrativeArea', name })),
  nacional: [...SITE.zonas.map((name) => ({ '@type': 'AdministrativeArea', name })), { '@type': 'Country', name: 'España' }],
};

export function servicioNode(path: string, nombre: string, tipo: string, descripcion: string, zona: keyof typeof ZONAS = 'nacional') {
  return {
    '@type': 'Service',
    '@id': abs(path) + '#servicio',
    name: nombre,
    serviceType: tipo,
    description: descripcion,
    url: abs(path),
    provider: { '@id': EMPRESA },
    areaServed: ZONAS[zona],
  };
}
