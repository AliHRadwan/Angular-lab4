import { Component, EventEmitter, Input, input, OnInit, Output, output } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child implements OnInit {
  @Input() userName:string = "";

  message:string = "";
  @Output() parentMessage = new EventEmitter<string>();

  sendMessage() {
    this.parentMessage.emit(this.message);
  }


  messageFromService:string = "";
  constructor(public rout: Router, public _sharedService:SharedService) {

  }
  ngOnInit(): void {
   this.messageFromService = this._sharedService.getServiceMessage();
  }
}
