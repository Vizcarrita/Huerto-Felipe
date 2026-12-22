import { formatCurrency, formatDate } from '@angular/common';
import { Pedido } from './carrito';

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
