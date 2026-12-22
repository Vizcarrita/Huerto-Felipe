import { Producto } from './producto.model';

export interface Linea {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

export interface Cliente {
  nombre: string;
  telefono: string;
  direccion: string;
}

export interface Pedido {
  numero: string;
  cliente: Cliente;
  lineas: Linea[];
  total: number;
  /** Fecha de reparto en formato ISO. */
  reparto: string;
}

export type Estado = 'Recibido' | 'En camino' | 'Entregado';
