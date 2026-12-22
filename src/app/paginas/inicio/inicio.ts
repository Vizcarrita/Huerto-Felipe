import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Banner } from '../../componentes/banner/banner';
import { Cabecera } from '../../componentes/cabecera/cabecera';
import { TIENDA } from '../../configuracion/tienda';
import { CarritoService } from '../../servicios/carrito.service';
import { PedidoService } from '../../servicios/pedido.service';
import { ProductoService } from '../../servicios/producto.service';

@Component({
  selector: 'app-inicio',
  imports: [Banner, Cabecera, CurrencyPipe, RouterLink],
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly carrito = inject(CarritoService);
  protected readonly pedido = inject(PedidoService).pedido;
  private readonly catalogo = inject(ProductoService).productos;
  protected readonly tienda = TIENDA;
  protected readonly categorias = ['Todo', 'Verduras', 'Frutas'] as const;
  protected readonly categoria = signal<(typeof this.categorias)[number]>('Todo');
  protected readonly productos = computed(() =>
    this.catalogo().filter((p) => this.categoria() === 'Todo' || p.categoria === this.categoria()),
  );
}
