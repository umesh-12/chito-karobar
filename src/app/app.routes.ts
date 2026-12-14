import { Routes } from '@angular/router';
// import { HomeComponent } from './pages/home/home.component';
// import { ErrorPageComponent } from './pages/error-page/error-page.component';
import { Layout } from './admin/core/shared/components/layouts/layout/layout';
// import { UserLayoutComponent } from './user-admin/core/shared/components/user-layout/user-layout.component';
import {
  adminAuthGuard,
  customerAuthGuard,
} from './shared-services/Authguard/auth.guard';

export const routes: Routes = [
  {
    path: '',
    children: [
      // { path: '', component: HomeComponent },
      // { path: 'home', component: HomeComponent },

      {
        path: 'admin-login',
        loadComponent: () =>
          import('./admin/core/Auth/login/admin-login/admin-login').then(
            (m) => m.AdminLogin,
          ),
      },

      // {
      //   path: 'register',
      //   loadComponent: () =>
      //     import('./user-admin/core/auth/register/register.component').then(
      //       (m) => m.RegisterComponent,
      //     ),
      // },



      {
        path: '',
        component: Layout,
        children: [
          {
            path: 'dashboard',
            loadComponent: () =>
              import('./admin/core/dashboard/dashboard').then(
                (m) => m.Dashboard,
              ),
            // canActivate: [adminAuthGuard],
          },

          {
            path: 'products',
            loadChildren: () =>
              import('./admin/core/products/product.routes').then((m) => m.productRoutes),
          },


          // {
          //   path: 'settings',
          //   loadChildren: () =>
          //     import('./admin/core/settings/settings.routes').then(
          //       (m) => m.settingsRoutes,
          //     ),
          //   canActivate: [adminAuthGuard],
          // },
        ],
      },


      // { path: 'error', component: ErrorPageComponent }, // Define error page route
      { path: '**', redirectTo: 'error' }, // Wildcard route for 404 pages
    ],
  },
];
