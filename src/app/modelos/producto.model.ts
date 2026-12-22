export interface Producto {
  id: string;
  nombre: string;
  categoria: 'Verduras' | 'Frutas';
  precio: number;
  unidad: 'kilo' | 'unidad';
  icono: string;
}
