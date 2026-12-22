import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Cabecera } from '../../componentes/cabecera/cabecera';
import { TIENDA } from '../../configuracion/tienda';
import { CarritoService } from '../../servicios/carrito.service';
import { PedidoService } from '../../servicios/pedido.service';
import { proximoReparto } from '../../utilidades/reparto';
import { enlaceWhatsapp, mensajePedido } from '../../utilidades/whatsapp';

@Component({
  selector: 'app-finalizar-pedido',
  imports: [Cabecera, CurrencyPipe, DatePipe, ReactiveFormsModule, RouterLink],
  templateUrl: './finalizar-pedido.html',
})
export class FinalizarPedido {
  private readonly router = inject(Router);
  protected readonly carrito = inject(CarritoService);
  private readonly pedidos = inject(PedidoService);
  protected readonly despacho = TIENDA.costoDespacho;
  protected readonly reparto = proximoReparto(new Date());
  protected readonly avisoPago = signal(false);

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
    telefono: ['', [Validators.required, Validators.pattern(/^\s*\+?(\d[\s-]*){8,15}$/)]],
    direccion: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  protected readonly campos = [
    { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', auto: 'name', error: 'Escriba su nombre.' },
    {
      id: 'telefono',
      etiqueta: 'Teléfono',
      tipo: 'tel',
      auto: 'tel',
      error: 'Escriba su teléfono, con al menos 8 números.',
    },
    {
      id: 'direccion',
      etiqueta: 'Dirección y comuna',
      tipo: 'text',
      auto: 'street-address',
      error: 'Escriba su dirección y comuna.',
    },
  ] as const;

  protected conError(id: (typeof this.campos)[number]['id']): boolean {
    const control = this.formulario.controls[id];
    return control.touched && control.invalid;
  }

  protected pedirPorWhatsapp(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      document.querySelector<HTMLElement>('input.ng-invalid')?.focus();
      return;
    }
    this.pedidos.crear(this.formulario.getRawValue()).subscribe((pedido) => {
      window.open(enlaceWhatsapp(mensajePedido(pedido)), '_blank', 'noopener');
      this.router.navigateByUrl('/seguimiento');
    });
  }
}
