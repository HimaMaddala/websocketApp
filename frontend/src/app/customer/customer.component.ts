import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebSocketService } from '../websocket.service';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer.component.html'
})
export class CustomerComponent implements OnInit {
  orders: any[] = [];
  item = '';

  constructor(private ws: WebSocketService) {}

  ngOnInit() {
  this.ws.connect();

  this.ws.messages$.subscribe(msg => {

    if (msg.type === 'INIT') {
      this.orders = msg.orders;
    }

    if (msg.type === 'ORDER_CREATED') {
      this.orders.push(msg.order); // add new
    }

    if (msg.type === 'ORDER_UPDATED') {
      const index = this.orders.findIndex(o => o.id === msg.order.id);
      if (index !== -1) {
        this.orders[index] = msg.order; // update existing
      }
    }

  });
}

  async createOrder() {
    await axios.post('http://localhost:3000/order', {
      item: this.item
    });

    this.item = '';
  }
}