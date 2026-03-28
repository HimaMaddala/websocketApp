import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WebSocketService {
  private socket!: WebSocket;

  // 🔥 single stream for all events
  public messages$ = new Subject<any>();

  connect() {
    this.socket = new WebSocket('ws://localhost:3000');

    //receive messages from server and push to subscribers
    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      //push everything to subscribers
      this.messages$.next(data);
    };

    this.socket.onopen = () => {
      console.log('WebSocket connected');
    };

    this.socket.onclose = () => {
      console.log('WebSocket disconnected');
    };
  }
}