import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'cached',
        loadComponent: () => import('./pages/cached-feature/cached-feature').then(m => m.CachedFeature)
    },
    {
        path: 'online',
        loadComponent: () => import('./pages/online-feature/online-feature').then(m => m.OnlineFeature)
    },
];
