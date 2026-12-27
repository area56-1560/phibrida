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
import { FiguraGeometrica } from '../modelosgeometricos/figura-geometrica';
import { TrianguloEscaleno } from '../modelosgeometricos/trianguloescaleno';
import { TrianguloEquilatero } from '../modelosgeometricos/trianguloequilatero';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
export class TrianguloComponent {
  ladoA: number = 0;
  ladoB: number = 0;
  ladoC: number = 0;
  resultado: string = '';
  imagenActual: string = 'assets/escaleno.png';

  calcularPerimetro() {
    const a = Number(this.ladoA);
    const b = Number(this.ladoB);
    const c = Number(this.ladoC);

    let triangulo: FiguraGeometrica;

    if (a === b && b === c) {
      triangulo = new TrianguloEquilatero(a);
      this.imagenActual = 'assets/equilatero.png';
    } else {
      triangulo = new TrianguloEscaleno(a, b, c);
      this.imagenActual = 'assets/escaleno.png';
    }

    const perimetro = triangulo.calcularPerimetro();
    this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
  }
}
