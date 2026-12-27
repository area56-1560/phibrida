import { TrianguloEscaleno } from './trianguloescaleno';

export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    // Al heredar de TrianguloEscaleno, le pasamos el mismo lado 3 veces
    super(ladoA, ladoA, ladoA);
  }
}
