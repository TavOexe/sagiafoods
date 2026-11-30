import type { ImageMetadata } from 'astro';

export type Categoria = 'Ensaladas' | 'Hojas verdes' | 'Hortalizas';

export interface Producto {
  /** También es el nombre del archivo de la foto: src/assets/images/productos/<slug>.(png|jpg|jpeg|webp|avif) */
  slug: string;
  nombre: string;
  /** Nombre comercial secundario que aparece en la etiqueta. */
  linea?: string;
  categoria: Categoria;
  descripcion: string;
  caracteristicas: string[];
  /** Color característico de la etiqueta (fondo de la card). */
  color: string;
  /** Color del texto sobre ese fondo (ya validado para contraste AA). */
  tinta: 'clara' | 'oscura';
  /** Producto estrella: aparece en la portada (hero). Si hay varios, se muestran en carrusel. */
  estrella?: boolean;
  /** Texto corto para la portada. */
  titular?: string;
  /** Segunda línea del título en la portada (ej. "fresca del Valle de Lurín"). */
  subtitulo?: string;
  /**
   * La etiqueta del producto dice "Cultivado en el Valle de Lurín, con agua de fuente propia, libre de pesticidas".
   * Solo se muestran esas afirmaciones en su página si es `true`.
   */
  sellosLurin: boolean;
  /** Nombre con el que se busca el producto (se usa en el título de su página). */
  busqueda: string;
  /** Descripción para Google (máx. ~155 caracteres). */
  meta: string;
}

// Catálogo tomado de las etiquetas de los empaques.
export const productos: Producto[] = [
  {
    slug: 'complete-mix-salad',
    nombre: 'Complete Mix Salad',
    linea: 'Fresca y saludable',
    categoria: 'Ensaladas',
    descripcion: 'Mezcla de lechugas verdes y moradas con hojas de espinaca y arúgula.',
    caracteristicas: ['Lechugas verdes y moradas', 'Hojas de espinaca y arúgula', 'Lista para servir'],
    sellosLurin: true,
    busqueda: 'Ensalada Complete Mix',
    meta: 'Ensalada Complete Mix de Sagia Foods: lechugas verdes y moradas con espinaca y arúgula, lista para servir. Delivery a domicilio en Lima.',
    color: '#1c7aa6',
    tinta: 'clara',
  },
  {
    slug: 'spring-mix-salad',
    nombre: 'Spring Mix Salad',
    linea: 'Fresca y tierna',
    categoria: 'Ensaladas',
    descripcion: 'Mezcla primaveral de lechugas verdes y moradas.',
    caracteristicas: ['Mezcla primaveral', 'Lechugas verdes y moradas', 'Lista para servir'],
    sellosLurin: true,
    busqueda: 'Ensalada Spring Mix',
    meta: 'Ensalada Spring Mix de Sagia Foods: mezcla de lechugas verdes y moradas, lavada y lista para servir. Pídela con delivery a domicilio en Lima.',
    color: '#237a49',
    tinta: 'clara',
  },
  {
    slug: 'fortified-roman-salad',
    nombre: 'Fortified Roman Salad',
    linea: 'Fresca y poderosa',
    categoria: 'Ensaladas',
    descripcion: 'Mezcla única de lechuga romana con hojas de espinaca y arúgula.',
    caracteristicas: ['Lechuga romana', 'Hojas de espinaca y arúgula', 'Lista para servir'],
    sellosLurin: true,
    busqueda: 'Ensalada Fortified Roman',
    meta: 'Ensalada Fortified Roman de Sagia Foods: lechuga romana con espinaca y arúgula, lista para servir. Delivery a domicilio en Lima.',
    color: '#f2c230',
    tinta: 'oscura',
  },
  {
    slug: 'espinaca',
    nombre: 'Espinaca',
    linea: 'Iron rich food',
    categoria: 'Hojas verdes',
    descripcion: 'Hojas de espinaca frescas: superalimento bajo en calorías y fuente de hierro.',
    caracteristicas: ['Fuente de hierro', 'Vitaminas y minerales', 'Bajo en calorías'],
    sellosLurin: true,
    busqueda: 'Espinaca fresca',
    meta: 'Espinaca fresca Sagia Foods del Valle de Lurín: lavada, empacada y libre de pesticidas. Fuente de hierro. Pídela con delivery a domicilio en Lima.',
    color: '#93552f',
    tinta: 'clara',
    estrella: true,
    subtitulo: 'fresca del Valle de Lurín',
    titular: 'Hojas tiernas seleccionadas, lavadas y empacadas, listas para tus ensaladas y preparaciones.',
  },
  {
    slug: 'lechuga-crespa',
    nombre: 'Lechuga Crespa',
    linea: 'Green fitness lettuce',
    categoria: 'Hojas verdes',
    descripcion: 'Lechuga crespa entera, fresca y crocante.',
    caracteristicas: ['Planta entera', 'Hojas crespas', 'Empacada fresca'],
    sellosLurin: true,
    busqueda: 'Lechuga crespa',
    meta: 'Lechuga crespa fresca Sagia Foods, cultivada en el Valle de Lurín y libre de pesticidas. Entera y crocante. Delivery a domicilio en Lima.',
    color: '#0f6b55',
    tinta: 'clara',
  },
  {
    slug: 'lechuga-romana',
    nombre: 'Lechuga Romana',
    linea: 'Roman fitness lettuce',
    categoria: 'Hojas verdes',
    descripcion: 'Hojas de lechuga romana seleccionadas y empacadas.',
    caracteristicas: ['Hojas seleccionadas', 'Textura firme', 'Empacada fresca'],
    sellosLurin: true,
    busqueda: 'Lechuga romana',
    meta: 'Lechuga romana fresca Sagia Foods: hojas seleccionadas del Valle de Lurín, libres de pesticidas. Pídela con delivery a domicilio en Lima.',
    color: '#c9db3f',
    tinta: 'oscura',
  },
  {
    slug: 'tomate-cherry',
    nombre: 'Tomate Cherry',
    linea: 'Cerasi',
    categoria: 'Hortalizas',
    descripcion: 'Tomates cherry seleccionados, presentados en bandeja.',
    caracteristicas: ['Rico en licopeno', 'Antioxidante natural', 'Presentación en bandeja'],
    sellosLurin: true,
    busqueda: 'Tomate cherry',
    meta: 'Tomate cherry Sagia Foods en bandeja, del Valle de Lurín y libre de pesticidas. Rico en licopeno. Pídelo con delivery a domicilio en Lima.',
    color: '#cf2f25',
    tinta: 'clara',
  },
  {
    slug: 'pepino-holandes',
    nombre: 'Pepino Holandés',
    linea: 'Haarlem',
    categoria: 'Hortalizas',
    descripcion: 'Pepino holandés entero, empacado de forma individual.',
    caracteristicas: ['Variedad Haarlem', 'Pieza entera', 'Empacado individual'],
    sellosLurin: true,
    busqueda: 'Pepino holandés',
    meta: 'Pepino holandés Haarlem Sagia Foods, del Valle de Lurín y empacado individualmente. Pídelo con delivery a domicilio en Lima.',
    color: '#21473a',
    tinta: 'clara',
  },
  {
    slug: 'papa-cocktail',
    nombre: 'Papa Cocktail',
    linea: 'Blanca',
    categoria: 'Hortalizas',
    descripcion: 'Papas cocktail blancas seleccionadas.',
    caracteristicas: ['Papa blanca', 'Tamaño cocktail', 'Presentación en malla'],
    sellosLurin: false,
    busqueda: 'Papa cocktail blanca',
    meta: 'Papa cocktail blanca Sagia Foods: papas seleccionadas en malla, ideales para tus preparaciones. Pídelas con delivery a domicilio en Lima.',
    color: '#b8873f',
    tinta: 'oscura',
  },
  {
    slug: 'bastones-de-apio',
    nombre: 'Bastones de Apio',
    categoria: 'Hortalizas',
    descripcion: 'Apio lavado y cortado en bastones, listo para comer, picar o cocinar.',
    caracteristicas: ['Lavados y cortados', 'Listos para comer', 'Empacados frescos'],
    sellosLurin: false,
    busqueda: 'Bastones de apio',
    estrella: true,
    subtitulo: 'listos para comer',
    titular: 'Apio fresco, lavado y cortado en bastones: un snack saludable listo en segundos.',
    meta: 'Bastones de apio Sagia Foods: apio fresco lavado y cortado, listo para comer o cocinar. Snack saludable con delivery a domicilio en Lima.',
    color: '#9cc84a',
    tinta: 'oscura',
  },
  {
    slug: 'zanahoria',
    nombre: 'Zanahoria',
    categoria: 'Hortalizas',
    descripcion: 'Zanahorias frescas seleccionadas, lavadas y empacadas.',
    caracteristicas: ['Seleccionadas', 'Lavadas', 'Empacadas frescas'],
    sellosLurin: false,
    busqueda: 'Zanahoria fresca',
    meta: 'Zanahoria fresca Sagia Foods: zanahorias seleccionadas, lavadas y empacadas. Pídelas con delivery de verduras a domicilio en Lima.',
    color: '#f08a24',
    tinta: 'oscura',
  },
];

// Producto estrella: `estrella: true`. Solo aparece en la portada si tiene foto en
// src/assets/images/productos/<slug>.png (por eso el apio aparecerá cuando subas su foto).

// Busca automáticamente la foto de cada producto por su slug.
const fotos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/productos/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export function urlDe(slug: string): string {
  return `/productos/${slug}/`;
}

export function fotoDe(slug: string): ImageMetadata | undefined {
  const entrada = Object.entries(fotos).find(
    ([ruta]) => ruta.split('/').pop()?.replace(/\.[^.]+$/, '') === slug,
  );
  return entrada?.[1].default;
}
