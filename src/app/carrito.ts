import { afterNextRender, computed, Injectable, signal } from '@angular/core';
import { Producto, PRODUCTOS, TIENDA } from './datos';
import { proximoReparto } from './reparto';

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

const CLAVE_CARRITO = 'huerto-carrito';
const CLAVE_PEDIDO = 'huerto-pedido';

@Injectable({ providedIn: 'root' })
export class Carrito {
  private readonly cantidades = signal<Record<string, number>>({});

  readonly lineas = computed<Linea[]>(() =>
    PRODUCTOS.filter((p) => this.cantidad(p.id) > 0).map((producto) => ({
      producto,
      cantidad: this.cantidad(producto.id),
      subtotal: producto.precio * this.cantidad(producto.id),
    })),
  );
  /** Último pedido confirmado. */
  readonly pedido = signal<Pedido | null>(null);
  readonly total = computed(() => this.lineas().reduce((suma, l) => suma + l.subtotal, 0));

  constructor() {
    // Después del primer render, para que coincida con el HTML generado en el servidor.
    afterNextRender(() => {
      this.cantidades.set(leer(CLAVE_CARRITO) ?? {});
      this.pedido.set(leer(CLAVE_PEDIDO));
    });
  }

  cantidad(id: string): number {
    return this.cantidades()[id] ?? 0;
  }

  cambiar(id: string, diferencia: number): void {
    const cantidad = Math.max(0, this.cantidad(id) + diferencia);
    this.cantidades.update((c) => ({ ...c, [id]: cantidad }));
    guardar(CLAVE_CARRITO, this.cantidades());
  }

  confirmar(cliente: Cliente): Pedido {
    const pedido: Pedido = {
      // shortcut: número según la hora, puede repetirse; asignarlo en el back-end cuando exista.
      numero: String(Date.now()).slice(-6),
      cliente,
      lineas: this.lineas(),
      total: this.total() + TIENDA.costoDespacho,
      reparto: proximoReparto(new Date()).toISOString(),
    };
    this.pedido.set(pedido);
    guardar(CLAVE_PEDIDO, pedido);
    this.cantidades.set({});
    guardar(CLAVE_CARRITO, {});
    return pedido;
  }
}

function leer<T>(clave: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(clave) ?? 'null');
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: unknown): void {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento disponible, el pedido sigue funcionando hasta cerrar la página.
  }
}
