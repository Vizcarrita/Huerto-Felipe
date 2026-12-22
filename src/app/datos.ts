export interface Producto {
  id: string;
  nombre: string;
  categoria: 'Verduras' | 'Frutas';
  precio: number;
  unidad: 'kilo' | 'unidad';
  icono: string;
}

// shortcut: datos de ejemplo fijos en el código, reemplazar cuando exista el back-end.
export const TIENDA = {
  whatsapp: '', // Solo dígitos con código de país. Vacío: WhatsApp pide elegir el contacto.
  telefono: 'por definir',
  horario: 'por definir',
  zonas: 'por definir',
  costoDespacho: 2000,
  diasReparto: [2, 5], // 0 = domingo, 2 = martes, 5 = viernes.
};

export const PRODUCTOS: Producto[] = [
  {
    id: 'tomate',
    nombre: 'Tomate',
    categoria: 'Verduras',
    precio: 1500,
    unidad: 'kilo',
    icono: '🍅',
  },
  {
    id: 'lechuga',
    nombre: 'Lechuga',
    categoria: 'Verduras',
    precio: 1000,
    unidad: 'unidad',
    icono: '🥬',
  },
  {
    id: 'manzana',
    nombre: 'Manzana',
    categoria: 'Frutas',
    precio: 1400,
    unidad: 'kilo',
    icono: '🍎',
  },
  { id: 'papa', nombre: 'Papa', categoria: 'Verduras', precio: 1200, unidad: 'kilo', icono: '🥔' },
  {
    id: 'platano',
    nombre: 'Plátano',
    categoria: 'Frutas',
    precio: 1300,
    unidad: 'kilo',
    icono: '🍌',
  },
  {
    id: 'zanahoria',
    nombre: 'Zanahoria',
    categoria: 'Verduras',
    precio: 900,
    unidad: 'kilo',
    icono: '🥕',
  },
];

export function enlaceWhatsapp(texto: string): string {
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(texto)}`;
}
