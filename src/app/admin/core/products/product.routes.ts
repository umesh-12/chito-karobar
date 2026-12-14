import { Routes } from '@angular/router';

export const productRoutes: Routes = [
  // note lazy loading
  {
    path: 'products-list',
    loadComponent: () =>
      import('./products-list/products-list').then((m) => m.ProductsList),
  },

];
