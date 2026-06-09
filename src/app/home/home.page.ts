import { Component } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { calculatorOutline, fileTrayFullOutline, person, personCircleOutline } from 'ionicons/icons';

interface ingreso {
  id: number;
  monto: number;
  desc: string;
  fecha: Date;
}
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})


export class HomePage {

  nombreUsuario: string = "";
  nombre: string = "";
  apellido: string = "";
  correo: string = "";
  balance: number = 0;

  ingresos: Array<ingreso> = [ ];

  cerrar(){
    this.nombreUsuario = "";
  }

  finalizarRegistro(){
    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario 
      }
    };
    this.router.navigate(['/details'], navigationExtras)
  }
  perfil(){
    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario,
        nombre: this.nombre,
        apellido: this.apellido,
        correo: this.correo
      }
    };
    this.router.navigate(['/details'], navigationExtras)
  }
  movimientos(){
    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario,
        nombre: this.nombre,
        apellido: this.apellido,
        correo: this.correo,
        ingresos: this.ingresos
      }
    };
    this.router.navigate(['/movimientos'], navigationExtras)
  }
  calculadora(){
    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario,
        nombre: this.nombre,
        apellido: this.apellido,
        correo: this.correo,
        ingresos: this.ingresos
      }
    };
    this.router.navigate(['/calculadora'], navigationExtras)
  }



  constructor(
    private activeroute: ActivatedRoute,
    private router: Router
  ) {
    this.activeroute.queryParams.subscribe ( params => {
      if (this.router.currentNavigation()?.extras?.state){
        this.nombre = this.router.currentNavigation()?.extras?.state?.['nombre']
        this.apellido = this.router.currentNavigation()?.extras?.state?.['apellido']
        this.correo = this.router.currentNavigation()?.extras?.state?.['correo']
        this.nombreUsuario = this.router.currentNavigation()?.extras?.state?.['nombreUsuario']
        this.balance = this.router.currentNavigation()?.extras?.state?.['balance']
        this.ingresos = this.router.currentNavigation()?.extras?.state?.['ingresos'] || []
      }
    });

    addIcons({
      calculatorOutline,
      fileTrayFullOutline,
      personCircleOutline
    })


  }
  
  

}
