import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NavigationExtras, Router } from '@angular/router';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
  standalone: false
})
export class UserFormComponent  implements OnInit {

  nombreUsuario: string="";
  passUsuario: string="";

  userForm = new FormGroup({
    usuario: new FormControl(this.nombreUsuario,[
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9]{4,16}/),
    ]),
    pass: new FormControl(this.passUsuario,[
      Validators.required,
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d.-_@]{8,16}/),
    ])
  })

  get usuario(){
    return this.userForm.get('usuario');
  }
  get  pass(){
    return this.userForm.get('pass')
  }

  ingresar(){
    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario
      }
    };
    this.router.navigate(['/home'], navigationExtras)
  }

  constructor(private router: Router) {}

  ngOnInit() {}

}
