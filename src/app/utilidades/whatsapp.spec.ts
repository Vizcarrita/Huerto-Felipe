import '../app.config';
import { mensajePedido } from './whatsapp';

describe('mensajePedido', () => {
  it('incluye productos, total, día de reparto y datos del cliente', () => {
    const texto = mensajePedido({
      numero: '123456',
      cliente: { nombre: 'Rosa', telefono: '900000000', direccion: 'Calle 1, Comuna' },
      lineas: [
        {
          producto: {
            id: 'tomate',
            nombre: 'Tomate',
            categoria: 'Verduras',
            precio: 1500,
            unidad: 'kilo',
            icono: '🍅',
          },
          cantidad: 2,
          subtotal: 3000,
        },
      ],
      total: 5000,
      reparto: new Date(2026, 11, 25).toISOString(),
    });

    expect(texto).toContain('N° 123456');
    expect(texto).toContain('Tomate x 2: $3.000');
    expect(texto).toContain('Total con despacho: $5.000');
    expect(texto).toContain('viernes 25 de diciembre');
    expect(texto).toContain('Calle 1, Comuna');
  });
});
