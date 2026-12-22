import { Routes } from '@angular/router';
import { FinalizarPedido } from './finalizar-pedido/finalizar-pedido';
import { Inicio } from './inicio/inicio';
import { Seguimiento } from './seguimiento/seguimiento';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'pedido', component: FinalizarPedido },
  { path: 'seguimiento', component: Seguimiento },
  { path: '**', redirectTo: '' },
];
