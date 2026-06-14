import { Routes } from '@angular/router';

export const LEARN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/module-list/module-list').then((m) => m.ModuleList),
  },
  {
    path: 'lesson/:lessonId',
    loadComponent: () => import('./pages/lesson-view/lesson-view').then((m) => m.LessonView),
  },
];
