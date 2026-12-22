import { TIENDA } from './datos';

/** Próximo día de reparto, siempre posterior al día del pedido. */
export function proximoReparto(desde: Date): Date {
  const dia = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + 1);
  while (!TIENDA.diasReparto.includes(dia.getDay())) {
    dia.setDate(dia.getDate() + 1);
  }
  return dia;
}

export type Estado = 'Recibido' | 'En camino' | 'Entregado';

// shortcut: estado deducido solo de la fecha, usar el estado real cuando exista el back-end.
export function estadoReparto(reparto: Date, hoy: Date): Estado {
  const dia = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime();
  if (dia < reparto.getTime()) return 'Recibido';
  return dia === reparto.getTime() ? 'En camino' : 'Entregado';
}
