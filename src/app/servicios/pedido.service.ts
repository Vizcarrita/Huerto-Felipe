import { afterNextRender, inject, Injectable, signal } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { TIENDA } from '../configuracion/tienda';
import { Cliente, Pedido } from '../modelos/pedido.model';
import { guardar, leer } from '../utilidades/almacenamiento';
import { proximoReparto } from '../utilidades/reparto';
import { CarritoService } from './carrito.service';

const CLAVE = 'huerto-pedido';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private readonly carrito = inject(CarritoService);
  private readonly ultimoPedido = signal<Pedido | null>(null);

  /** Último pedido confirmado. */
  readonly pedido = this.ultimoPedido.asReadonly();

  constructor() {
    // Después del primer render, para que coincida con el HTML generado en el servidor.
    afterNextRender(() => this.ultimoPedido.set(leer(CLAVE)));
  }

  crear(cliente: Cliente): Observable<Pedido> {
    return this.enviarPedido(cliente).pipe(
      tap((pedido) => {
        this.ultimoPedido.set(pedido);
        guardar(CLAVE, pedido);
        this.carrito.vaciar();
      }),
    );
  }

  // shortcut: respuesta de prueba, cambiar por HttpClient.post<Pedido> cuando exista la API.
  private enviarPedido(cliente: Cliente): Observable<Pedido> {
    return of({
      numero: String(Date.now()).slice(-6),
      cliente,
      lineas: this.carrito.lineas(),
      total: this.carrito.total() + TIENDA.costoDespacho,
      reparto: proximoReparto(new Date()).toISOString(),
    });
  }
}
