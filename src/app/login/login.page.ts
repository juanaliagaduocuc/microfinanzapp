import { Component, OnInit } from '@angular/core';
import { addIcons } from 'ionicons';
import { helpCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  constructor() {

    addIcons({helpCircleOutline});

  }

  ngOnInit() {
  }


}
