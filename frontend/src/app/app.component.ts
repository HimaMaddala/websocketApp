import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Food Delivery</h1>

    <a routerLink="/customer">Customer</a> |
    <a routerLink="/restaurant">Restaurant</a>

    <hr>

    <router-outlet></router-outlet>
  `
})
export class AppComponent {}