import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CONFIG_ROUTES } from './core/constants';

const routes: Routes = [
  {
    path: CONFIG_ROUTES.HOME,
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule),
  },
  {
    path: '',
    redirectTo: CONFIG_ROUTES.HOME,
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: CONFIG_ROUTES.HOME,
    pathMatch: 'full'
  },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
