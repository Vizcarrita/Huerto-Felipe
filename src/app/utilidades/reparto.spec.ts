import { estadoReparto, proximoReparto } from './reparto';

describe('proximoReparto', () => {
  it('elige el siguiente martes o viernes', () => {
    const lunes = new Date(2026, 11, 21, 23, 59);
    const martes = new Date(2026, 11, 22);
    const viernes = new Date(2026, 11, 25);

    expect(proximoReparto(lunes)).toEqual(martes);
    expect(proximoReparto(martes)).toEqual(viernes);
    expect(proximoReparto(viernes)).toEqual(new Date(2026, 11, 29));
  });
});

describe('estadoReparto', () => {
  it('cambia según el día', () => {
    const reparto = new Date(2026, 11, 25);

    expect(estadoReparto(reparto, new Date(2026, 11, 24, 23))).toBe('Recibido');
    expect(estadoReparto(reparto, new Date(2026, 11, 25, 15))).toBe('En camino');
    expect(estadoReparto(reparto, new Date(2026, 11, 26))).toBe('Entregado');
  });
});
