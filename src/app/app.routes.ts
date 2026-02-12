import { Routes } from '@angular/router';
import { SubscriptionPageComponent } from './subscription-page/subscription-page.component';

export const routes: Routes = [
  {
    path: '',
    component: SubscriptionPageComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
