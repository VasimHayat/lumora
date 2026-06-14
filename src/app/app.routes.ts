import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

/**
 * Top-level routes. Everything renders inside the MainLayout shell.
 * Feature pages are lazy-loaded so initial bundle stays small.
 */
export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard · Lumora',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'learn',
        title: 'Learn · Lumora',
        loadChildren: () => import('./features/learn/learn.routes').then((m) => m.LEARN_ROUTES),
      },
      {
        path: 'glossary',
        title: 'Glossary · Lumora',
        loadComponent: () =>
          import('./features/glossary/glossary').then((m) => m.Glossary),
      },
      {
        path: 'markets',
        title: 'Markets · Lumora',
        loadComponent: () => import('./features/markets/markets').then((m) => m.Markets),
      },
      {
        path: 'charts-lab',
        title: 'Charts Lab · Lumora',
        loadComponent: () =>
          import('./features/charts-lab/charts-lab').then((m) => m.ChartsLab),
      },
      {
        path: 'calculators',
        title: 'Calculators · Lumora',
        loadComponent: () =>
          import('./features/calculators/calculators').then((m) => m.Calculators),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
