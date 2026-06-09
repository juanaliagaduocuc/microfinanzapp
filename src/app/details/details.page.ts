import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationExtras, Router, RouteReuseStrategy } from '@angular/router';
import { AnimationController, IonItem } from '@ionic/angular';
import type { Animation } from '@ionic/angular';
@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: false
})
export class DetailsPage implements OnInit {
  
  @ViewChildren(IonItem, {read: ElementRef}) items!: QueryList<ElementRef<HTMLIonItemElement>>

  private animation!: Animation

  nombreUsuario: string = "";
  nombreU: string = "";
  apellidoU: string = "";
  correoU: string = "";
  nom: string = "";
  ape: string = "";
  cor: string = "";

  detailsForm = new FormGroup({
    nombre: new FormControl(this.nombreU,[
      Validators.required,
      Validators.pattern(/[a-zA-Z]{1,20}/)
    ]),
    apellido: new FormControl(this.apellidoU,[
      Validators.required,
      Validators.pattern(/[a-zA-Z]{1,20}/)
    ]),
    correo: new FormControl(this.correoU,[
      Validators.required,
      Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    ])
  })

  get nombre(){
    return this.detailsForm.get('nombre');
  }
  get apellido(){
    return this.detailsForm.get('apellido')
  }
  get correo(){
    return this.detailsForm.get('apellido')
  }

  ingresar(){
    this.nombreU = this.nom;
    this.apellidoU = this.ape;
    this.correoU = this.cor;
  }

  editar(){
    this.animation.play();
    this.nombreU = "";
    this.apellidoU = "";
    this.correoU = "";
  }


  constructor(
    private activeroute: ActivatedRoute,
    private router: Router,
    private animationCtrl: AnimationController
  ) { }

  home(){
    let navigationExtras: NavigationExtras = {
      state: {
        nombreUsuario: this.nombreUsuario,
        nombre: this.nombreU,
        apellido: this.apellidoU,
        correo: this.correoU
      }
    }
    this.router.navigate(['/home'], navigationExtras)
  }

  ngOnInit() {  
  
    this.activeroute.queryParams.subscribe ( params => {
      if (this.router.currentNavigation()?.extras?.state){
        this.nombreUsuario = this.router.currentNavigation()?.extras?.state?.['nombreUsuario'];
        this.nombreU = this.router.currentNavigation()?.extras?.state?.['nombre'];
        this.apellidoU = this.router.currentNavigation()?.extras?.state?.['apellido'];
        this.correoU = this.router.currentNavigation()?.extras?.state?.['correo'];
      }
    })
  }
  ngAfterViewInit() {
    const cardA = this.animationCtrl
      .create()
      .addElement(this.items.get(0)!.nativeElement)
      .keyframes([
        { offset: 0, transform: 'scale(1)', opacity: '1' },
        { offset: 0.5, transform: 'scale(1.5)', opacity: '0.3' },
        { offset: 1, transform: 'scale(1)', opacity: '1' },
      ]);

    this.animation = this.animationCtrl
      .create()
      .duration(700)
      .iterations(1)
      .addAnimation([cardA].filter(Boolean) as Animation[]);
  }

}
