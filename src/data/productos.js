// src/data/productos.js
const slugify = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const baseProductos = [
  {
    id: 1,
    slug: 'sombrero-paja-toquilla',
    nombre: 'Sombrero de Paja Toquilla',
    categoria: 'Textiles',
    precio: 48.0,
    taller: 'Artesanías Paja y Sol (Sígsig)',
    imagen: '/img/sombrero.svg',
    material: 'Fibra natural de Carludovica palmata',
    origen: 'Sígsig, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Tejido fino a mano con ventilación natural y ala flexible.',
    detalles: ['Tejido grado fino', 'Cinta interior absorbente', 'Incluye funda protectora']
  },
  {
    id: 2,
    slug: 'ceramica-cuenca',
    nombre: 'Cerámica de Cuenca',
    categoria: 'Cerámica',
    precio: 24.0,
    taller: 'Cerámica Sur Andino (Cuenca)',
    imagen: '/img/ceramica.jpg',
    material: 'Arcilla roja esmaltada libre de plomo',
    origen: 'Cuenca, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Pieza decorativa y utilitaria con esmaltado brillante de alta temperatura.',
    detalles: ['Cocción a 1050 °C', 'Acabado artesanal único', 'Fácil limpieza']
  },
  {
    id: 3,
    slug: 'filigrana-chordeleg',
    nombre: 'Filigrana de Chordeleg',
    categoria: 'Joyería',
    precio: 55.0,
    taller: 'Taller Chordeleg Plata Viva (Chordeleg)',
    imagen: '/img/filigrana.jpg',
    material: 'Plata 950',
    origen: 'Chordeleg, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Hilos finos de plata entrelazados a mano formando motivos florales.',
    detalles: ['Certificación ley 950', 'Elaboración 100% manual', 'Estuche de presentación']
  },
  {
    id: 4,
    slug: 'poncho-gualaceo',
    nombre: 'Poncho de Gualaceo',
    categoria: 'Textiles',
    precio: 62.0,
    taller: 'Telares del Gualaceo',
    imagen: '/img/poncho.svg',
    material: 'Lana de oveja hilada',
    origen: 'Gualaceo, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Prenda abrigada con guardas tradicionales teñidas con tintes naturales.',
    detalles: ['Tejido en telar de pedal', 'Abrigo térmico', 'Edición por lote']
  },
  {
    id: 5,
    slug: 'macana-tradicional',
    nombre: 'Macana Tradicional',
    categoria: 'Textiles',
    precio: 70.0,
    taller: 'Maestras Tejedoras del Austro',
    imagen: '/img/Macana.jpg',
    material: 'Algodón y técnica ikat',
    origen: 'Gualaceo / Chordeleg',
    disponibilidad: 'Bajo pedido',
    descripcion: 'Chal icat de alto valor patrimonial con flecos anudados a mano.',
    detalles: ['Técnica ikat ancestral', 'Flecos manuales', 'Ideal para eventos']
  },
  {
    id: 6,
    slug: 'joyas-plata-950',
    nombre: 'Joyas de Plata 950',
    categoria: 'Joyería',
    precio: 42.0,
    taller: 'Taller Chordeleg Plata Viva (Chordeleg)',
    imagen: '/img/joyas.jpg',
    material: 'Plata 950',
    origen: 'Chordeleg, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Conjunto de joyería artesanal pensado para uso diario o regalo.',
    detalles: ['Hipoalergénica', 'Pulido espejo parcial', 'Garantía de taller']
  },
  {
    id: 7,
    slug: 'cestas-mimbre',
    nombre: 'Cestas de Mimbre',
    categoria: 'Hogar',
    precio: 19.5,
    taller: 'Cestería Río Tomebamba',
    imagen: '/img/mimbre.jpg',
    material: 'Mimbre natural trenzado',
    origen: 'Cuenca, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Canastos resistentes para organización del hogar, pan o frutas.',
    detalles: ['Estructura reforzada', 'Asas laterales', 'Peso ligero']
  },
  {
    id: 8,
    slug: 'alfareria-barro',
    nombre: 'Alfarería de Barro',
    categoria: 'Cerámica',
    precio: 16.0,
    taller: 'Cerámica Sur Andino (Cuenca)',
    imagen: '/img/alfareria.jpg',
    material: 'Barro refractario',
    origen: 'San Bartolomé / Cuenca',
    disponibilidad: 'En stock',
    descripcion: 'Ollas y fuentes tradicionales que distribuyen el calor de forma uniforme.',
    detalles: ['Apta para horno suave', 'Curado previo recomendado', 'Sabor tradicional']
  },
  {
    id: 9,
    slug: 'tallado-madera',
    nombre: 'Tallado en Madera',
    categoria: 'Hogar',
    precio: 34.0,
    taller: 'Carpintería San Antonio',
    imagen: '/img/madera.jpg',
    material: 'Madera secada al horno con cera natural',
    origen: 'Cuenca, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Relieves y piezas decorativas talladas con formón y acabado satinado.',
    detalles: ['Acabado no tóxico', 'Veta natural visible', 'Base estable']
  },
  {
    id: 10,
    slug: 'jarron-ceramica-cuencana',
    nombre: 'Jarrón de Cerámica Cuencana',
    categoria: 'Cerámica',
    precio: 28.0,
    taller: 'Cerámica Sur Andino (Cuenca)',
    imagen: '/img/jarron.svg',
    material: 'Cerámica esmaltada',
    origen: 'Cuenca, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Jarrón estilizado para arreglos secos o centros de mesa.',
    detalles: ['Cuello estrecho', 'Base antideslizante', 'Pieza numerada']
  },
  {
    id: 11,
    slug: 'taza-barro-esmaltado',
    nombre: 'Taza de Barro Esmaltado',
    categoria: 'Cerámica',
    precio: 12.5,
    taller: 'Cerámica Sur Andino (Cuenca)',
    imagen: '/img/taza.svg',
    material: 'Barro esmaltado',
    origen: 'Cuenca, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Taza ergonómica de 300 ml con interior vidriado.',
    detalles: ['Capacidad 300 ml', 'Mango cómodo', 'Conserva temperatura']
  },
  {
    id: 12,
    slug: 'aretes-filigrana-plata',
    nombre: 'Aretes de Filigrana en Plata 950',
    categoria: 'Joyería',
    precio: 35.0,
    taller: 'Taller Chordeleg Plata Viva (Chordeleg)',
    imagen: '/img/aretes.svg',
    material: 'Plata 950',
    origen: 'Chordeleg, Azuay',
    disponibilidad: 'En stock',
    descripcion: 'Aretes ligeros con cierre seguro y diseño calado.',
    detalles: ['Peso liviano', 'Gancho de plata', 'Hecho en Chordeleg']
  }
];

export const productos = baseProductos.map((p) => ({
  ...p,
  slug: p.slug || slugify(p.nombre),
  categoriaSlug: p.categoriaSlug || slugify(p.categoria),
  detalles: p.detalles || []
}));

export function obtenerCategorias() {
  const mapa = new Map();
  for (const p of productos) {
    if (!mapa.has(p.categoriaSlug)) {
      mapa.set(p.categoriaSlug, { nombre: p.categoria, slug: p.categoriaSlug });
    }
  }
  return Array.from(mapa.values());
}