import { afterNextRender, computed, Injectable, signal } from '@angular/core';
import { Producto, PRODUCTOS } from './datos';

export interface Linea {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

const CLAVE_CARRITO = 'huerto-carrito';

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
  readonly total = computed(() => this.lineas().reduce((suma, l) => suma + l.subtotal, 0));

  constructor() {
    // Después del primer render, para que coincida con el HTML generado en el servidor.
    afterNextRender(() => this.cantidades.set(leer(CLAVE_CARRITO) ?? {}));
  }

  cantidad(id: string): number {
    return this.cantidades()[id] ?? 0;
  }

  cambiar(id: string, diferencia: number): void {
    const cantidad = Math.max(0, this.cantidad(id) + diferencia);
    this.cantidades.update((c) => ({ ...c, [id]: cantidad }));
    guardar(CLAVE_CARRITO, this.cantidades());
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
