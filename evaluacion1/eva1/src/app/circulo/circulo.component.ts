import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
} from '@ionic/angular';
import { Circulo } from '../modelosgeometricos/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
  ],
})
export class CirculoComponent {
  radio: number = 0;
  resultado: string = '';

  calcularPerimetro() {
    const figura = new Circulo(Number(this.radio));
    const perimetro = figura.calcularPerimetro();
    this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
  }
}
