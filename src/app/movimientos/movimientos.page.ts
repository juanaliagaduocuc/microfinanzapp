import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';

interface ingreso {
  id: number;
  monto: number;
  desc: string;
  fecha: Date;
}

@Component({
  selector: 'app-movimientos',
  templateUrl: './movimientos.page.html',
  styleUrls: ['./movimientos.page.scss'],
  standalone: false
})
export class MovimientosPage implements OnInit {


  nombreUsuario: string = "";
  nombre: string = "";
  apellido: string = "";
  correo: string = "";
  balance: number = 0;


  monto: number = 0;
  desc: string = "";
  hoy = new Date();
  ingresos: Array<ingreso> = [ ];

  add(){

    this.ingresos.push({
      "id": this.ingresos.length+1,
      "monto": this.monto,
      "desc": this.desc,
      "fecha": this.hoy
    })
  }

  volver(){

    const total = this.ingresos.reduce((accumulator, ingreso) => {
      return accumulator + ingreso.monto;
    }, 0)

    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario,
        nombre: this.nombre,
        apellido: this.apellido,
        correo: this.correo,
        ingresos: this.ingresos,
        balance: total
      }
    }
    this.router.navigate(['/home'], navigationExtras)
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
      addOutline
    })

   }

  ngOnInit() {
  }

}
