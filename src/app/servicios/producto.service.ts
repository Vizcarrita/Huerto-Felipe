import { Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';
import { Producto } from '../modelos/producto.model';

const PRODUCTOS_DE_PRUEBA: Producto[] = [
  {
    id: 'tomate',
    nombre: 'Tomate',
    categoria: 'Verduras',
    precio: 1500,
    unidad: 'kilo',
    icono: '🍅',
  },
  {
    id: 'lechuga',
    nombre: 'Lechuga',
    categoria: 'Verduras',
    precio: 1000,
    unidad: 'unidad',
    icono: '🥬',
  },
  {
    id: 'manzana',
    nombre: 'Manzana',
    categoria: 'Frutas',
    precio: 1400,
    unidad: 'kilo',
    icono: '🍎',
  },
  { id: 'papa', nombre: 'Papa', categoria: 'Verduras', precio: 1200, unidad: 'kilo', icono: '🥔' },
  {
    id: 'platano',
    nombre: 'Plátano',
    categoria: 'Frutas',
    precio: 1300,
    unidad: 'kilo',
    icono: '🍌',
  },
  {
    id: 'zanahoria',
    nombre: 'Zanahoria',
    categoria: 'Verduras',
    precio: 900,
    unidad: 'kilo',
    icono: '🥕',
  },
];

@Injectable({ providedIn: 'root' })
export class ProductoService {
  readonly productos = toSignal(this.obtenerProductos(), { initialValue: [] });

  // shortcut: datos de prueba, cambiar por HttpClient.get<Producto[]> cuando exista la API.
  private obtenerProductos(): Observable<Producto[]> {
    return of(PRODUCTOS_DE_PRUEBA);
  }
}
