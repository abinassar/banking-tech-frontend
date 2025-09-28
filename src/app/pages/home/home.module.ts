import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './views/landing/landing.component';
import { CONFIG_ROUTES } from '@core/constants';
import { LandingHeaderComponent } from './components/landing-header/landing-header.component';
import { LandingBodyComponent } from './components/landing-body/landing-body.component';
import { LandingFooterComponent } from './components/landing-footer/landing-footer.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      {
        path: CONFIG_ROUTES.LANDING,
        component: LandingComponent,
      },
      {
        path: '**',
        redirectTo: CONFIG_ROUTES.LANDING,
      }      
    ]
  },
  {
    path: '**',
    redirectTo: '',
  }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
  ]
})
export class HomeModule { }

