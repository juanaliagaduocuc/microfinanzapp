import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AnimationController, IonCard, IonText } from '@ionic/angular';
import type { Animation } from '@ionic/angular';

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.page.html',
  styleUrls: ['./calculadora.page.scss'],
  standalone: false
})
export class CalculadoraPage implements OnInit {

  @ViewChild(IonCard, { read: ElementRef }) card!: ElementRef<HTMLIonCardElement>
  
  private animation!: Animation;

  valor: string = "";
  ctdaA: number = 0;
  precioA: number = 0;
  ctdaB: number = 0;
  precioB: number = 0;
  precioCtdaA: number = 0;
  precioCtdaB: number = 0;
 
  valorA(){
    this.precioCtdaA = (this.precioA)/(this.ctdaA);
  }
  valorB(){
    this.precioCtdaB = (this.precioB)/(this.ctdaB) ;
  }


  constructor(
    private animationCtrl: AnimationController
  ) { }

  ngOnInit() { }

  ngAfterViewInit() {
    this.animation = this.animationCtrl
      .create()
      .addElement(this.card.nativeElement)
      .duration(1500)
      .iterations(1)
      .keyframes([
        { offset: 0, transform: 'translateX(10px)'},
        { offset: .2, transform: 'translateX(-10px)'},
        { offset: .4, transform: 'translateX(10px)'},
        { offset: .6, transform: 'translateX(-10px)'},
        { offset: .8, transform: 'translateX(10px)'},
        { offset: 1, transform: 'translateX(0px)'}
      ])
  }
  comparar(){
    if ( this.precioCtdaA < this.precioCtdaB){
      this.animation.play()
      return this.valor = "A es mas conveniente"
    }
    if ( this.precioCtdaA > this.precioCtdaB){
      this.animation.play()
      return this.valor = "B es mas conveniente"
    }
    else{
      return this.valor = "Ingresa los datos para comparar"
    }
  }
}
