import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { CommonModule } from '@angular/common';
import { WebSocketService } from '../websocket.service';

@Component({
  selector: 'app-restaurant',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant.component.html'
})
export class RestaurantComponent implements OnInit {
  orders: any[] = [];

  constructor(private ws: WebSocketService) {}

  ngOnInit() {
  this.ws.connect();

  this.ws.messages$.subscribe(msg => {

    if (msg.type === 'INIT') {
      this.orders = msg.orders;
    }

    if (msg.type === 'ORDER_CREATED') {
      this.orders.push(msg.order);
    }

    if (msg.type === 'ORDER_UPDATED') {
      const index = this.orders.findIndex(o => o.id === msg.order.id);
      if (index !== -1) {
        this.orders[index] = msg.order;
      }
    }

  });
}

  async updateStatus(id: number, status: string) {
    await axios.put(`http://localhost:3000/order/${id}`, {
      status
    });
  }
}