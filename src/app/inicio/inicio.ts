import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cabecera } from '../cabecera/cabecera';
import { Carrito } from '../carrito';
import { PRODUCTOS, TIENDA } from '../datos';

@Component({
  selector: 'app-inicio',
  imports: [Cabecera, CurrencyPipe, RouterLink],
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly carrito = inject(Carrito);
  protected readonly tienda = TIENDA;
  protected readonly categorias = ['Todo', 'Verduras', 'Frutas'] as const;
  protected readonly categoria = signal<(typeof this.categorias)[number]>('Todo');
  protected readonly productos = computed(() =>
    PRODUCTOS.filter((p) => this.categoria() === 'Todo' || p.categoria === this.categoria()),
  );
}
