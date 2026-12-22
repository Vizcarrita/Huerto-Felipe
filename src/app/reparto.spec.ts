import { proximoReparto } from './reparto';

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
