import { Routes } from '@angular/router';
import { FinalizarPedido } from './paginas/finalizar-pedido/finalizar-pedido';
import { Inicio } from './paginas/inicio/inicio';
import { Seguimiento } from './paginas/seguimiento/seguimiento';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'pedido', component: FinalizarPedido },
  { path: 'seguimiento', component: Seguimiento },
  { path: '**', redirectTo: '' },
];
