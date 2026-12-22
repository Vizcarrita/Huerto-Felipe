import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  // El resto depende de datos guardados en el navegador del cliente.
  { path: '**', renderMode: RenderMode.Client },
];
