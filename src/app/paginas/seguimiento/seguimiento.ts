import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cabecera } from '../../componentes/cabecera/cabecera';
import { Estado } from '../../modelos/pedido.model';
import { PedidoService } from '../../servicios/pedido.service';
import { estadoReparto } from '../../utilidades/reparto';
import { enlaceWhatsapp, mensajePedido } from '../../utilidades/whatsapp';

@Component({
  selector: 'app-seguimiento',
  imports: [Cabecera, CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './seguimiento.html',
  styleUrl: './seguimiento.css',
})
export class Seguimiento {
  protected readonly pasos: Estado[] = ['Recibido', 'En camino', 'Entregado'];
  protected readonly vista = computed(() => {
    const pedido = this.pedidos.pedido();
    return (
      pedido && {
        pedido,
        estado: estadoReparto(new Date(pedido.reparto), new Date()),
        whatsapp: enlaceWhatsapp(mensajePedido(pedido)),
      }
    );
  });

  private readonly pedidos = inject(PedidoService);
}
