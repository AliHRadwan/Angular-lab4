import { Component, DoCheck, OnInit } from '@angular/core';
import { SharedService } from '../../services/shared-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-parent',
  standalone: false,
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent implements OnInit {
  userName:string = "";

  message:string = "";

  handleMessage(value:string) {
    this.message = value;
  }


  messageFromService:string = "";
  constructor(public rout: Router, public _sharedService:SharedService) {

  }
  ngOnInit(): void {
   this.messageFromService = this._sharedService.getServiceMessage();
  }
}