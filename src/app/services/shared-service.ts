import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private serviceMessage:string = "Hello from my Shared-Service Service"
    

  getServiceMessage() {
    return this.serviceMessage;
  }

  setServiceMessage(message:string) {
    this.serviceMessage = message;
  }
} 
