import { TIENDA } from './datos';

/** Próximo día de reparto, siempre posterior al día del pedido. */
export function proximoReparto(desde: Date): Date {
  const dia = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + 1);
  while (!TIENDA.diasReparto.includes(dia.getDay())) {
    dia.setDate(dia.getDate() + 1);
  }
  return dia;
}
