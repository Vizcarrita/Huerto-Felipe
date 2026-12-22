import { formatCurrency, formatDate } from '@angular/common';
import { TIENDA } from '../configuracion/tienda';
import { Pedido } from '../modelos/pedido.model';

export function enlaceWhatsapp(texto: string): string {
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

/** Texto del pedido que se envía por WhatsApp. */
export function mensajePedido({ numero, cliente, lineas, total, reparto }: Pedido): string {
  const precio = (valor: number) => formatCurrency(valor, 'es-CL', '$', 'CLP');
  return [
    `Hola, quiero hacer el pedido N° ${numero}:`,
    ...lineas.map((l) => `- ${l.producto.nombre} x ${l.cantidad}: ${precio(l.subtotal)}`),
    `Total con despacho: ${precio(total)}`,
    `Reparto: ${formatDate(reparto, "EEEE d 'de' MMMM", 'es-CL')}`,
    `Nombre: ${cliente.nombre}`,
    `Teléfono: ${cliente.telefono}`,
    `Dirección: ${cliente.direccion}`,
  ].join('\n');
}
