import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { enlaceWhatsapp } from '../../utilidades/whatsapp';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink],
  templateUrl: './cabecera.html',
})
export class Cabecera {
  /** Texto del botón para volver al inicio. Sin él se muestra "Mi pedido". */
  readonly volver = input<string>();
  protected readonly whatsapp = enlaceWhatsapp('Hola, tengo una consulta.');
}
