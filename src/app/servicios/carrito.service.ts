import { afterNextRender, computed, inject, Injectable, signal } from '@angular/core';
import { Linea } from '../modelos/pedido.model';
import { guardar, leer } from '../utilidades/almacenamiento';
import { ProductoService } from './producto.service';

const CLAVE = 'huerto-carrito';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private readonly productos = inject(ProductoService).productos;
  private readonly cantidades = signal<Record<string, number>>({});

  readonly lineas = computed<Linea[]>(() =>
    this.productos()
      .filter((p) => this.cantidad(p.id) > 0)
      .map((producto) => ({
        producto,
        cantidad: this.cantidad(producto.id),
        subtotal: producto.precio * this.cantidad(producto.id),
      })),
  );
  readonly total = computed(() => this.lineas().reduce((suma, l) => suma + l.subtotal, 0));

  constructor() {
    // Después del primer render, para que coincida con el HTML generado en el servidor.
    afterNextRender(() => this.cantidades.set(leer(CLAVE) ?? {}));
  }

  cantidad(id: string): number {
    return this.cantidades()[id] ?? 0;
  }

  cambiar(id: string, diferencia: number): void {
    const cantidad = Math.max(0, this.cantidad(id) + diferencia);
    this.cantidades.update((c) => ({ ...c, [id]: cantidad }));
    guardar(CLAVE, this.cantidades());
  }

  vaciar(): void {
    this.cantidades.set({});
    guardar(CLAVE, {});
  }
}
