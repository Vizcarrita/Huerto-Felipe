import { Routes } from '@angular/router';
import { FinalizarPedido } from './finalizar-pedido/finalizar-pedido';
import { Inicio } from './inicio/inicio';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'pedido', component: FinalizarPedido },
  { path: '**', redirectTo: '' },
];
