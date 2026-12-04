import { Component, input } from '@angular/core';
import { Ninja } from '../../../interfaces/ninja.interface';

@Component({
  selector: 'ninja-lista',
  imports: [],
  templateUrl: './ninja-lista.html',
})
export class NinjaLista {
  ninjasHijo = input.required<Ninja[]>();
}
