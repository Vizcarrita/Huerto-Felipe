import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cabecera } from '../cabecera/cabecera';
import { Carrito } from '../carrito';
import { enlaceWhatsapp } from '../datos';
import { mensajePedido } from '../mensaje';
import { Estado, estadoReparto } from '../reparto';

@Component({
  selector: 'app-seguimiento',
  imports: [Cabecera, CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './seguimiento.html',
  styleUrl: './seguimiento.css',
})
export class Seguimiento {
  protected readonly pasos: Estado[] = ['Recibido', 'En camino', 'Entregado'];
  protected readonly vista = computed(() => {
    const pedido = this.carrito.pedido();
    return (
      pedido && {
        pedido,
        estado: estadoReparto(new Date(pedido.reparto), new Date()),
        whatsapp: enlaceWhatsapp(mensajePedido(pedido)),
      }
    );
  });

  private readonly carrito = inject(Carrito);
}
