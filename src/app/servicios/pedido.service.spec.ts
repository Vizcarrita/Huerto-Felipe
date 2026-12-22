import { TestBed } from '@angular/core/testing';
import { TIENDA } from '../configuracion/tienda';
import { Pedido } from '../modelos/pedido.model';
import { CarritoService } from './carrito.service';
import { PedidoService } from './pedido.service';

describe('PedidoService', () => {
  it('crea el pedido con el despacho incluido y vacía el carrito', () => {
    const guardado = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (clave: string) => guardado.get(clave) ?? null,
      setItem: (clave: string, valor: string) => guardado.set(clave, valor),
    });
    const carrito = TestBed.inject(CarritoService);
    const pedidos = TestBed.inject(PedidoService);
    const cliente = { nombre: 'Rosa', telefono: '900000000', direccion: 'Calle 1, Comuna' };
    carrito.cambiar('tomate', 2);
    const productos = carrito.total();

    let creado!: Pedido;
    pedidos.crear(cliente).subscribe((pedido) => (creado = pedido));

    expect(productos).toBeGreaterThan(0);
    expect(creado.total).toBe(productos + TIENDA.costoDespacho);
    expect(creado.lineas[0].cantidad).toBe(2);
    expect(pedidos.pedido()).toEqual(creado);
    expect(JSON.parse(guardado.get('huerto-pedido')!)).toEqual(creado);
    expect(carrito.lineas()).toEqual([]);
  });
});
