import { Routes } from '@angular/router';
import { CustomerComponent } from './customer/customer.component';
import { RestaurantComponent } from './restaurant/restaurant.component';

export const routes: Routes = [
  { path: 'customer', component: CustomerComponent },
  { path: 'restaurant', component: RestaurantComponent },
  { path: '', redirectTo: 'customer', pathMatch: 'full' }
];