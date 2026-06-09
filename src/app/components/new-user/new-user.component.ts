import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.scss'],
  standalone: false
})
export class NewUserComponent  implements OnInit {

nombreUsuario: string = "";

constructor( ) { }

  ngOnInit() { }

}
