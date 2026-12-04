import { Component, output, signal } from '@angular/core';
import { Ninja } from '../../../interfaces/ninja.interface';

@Component({
  selector: 'ninja-add',
  imports: [],
  templateUrl: './ninja-add.html',
})
export class NinjaAdd {
  nombre = signal('');
  poder = signal('');


  ninjaNuevo = output<Ninja>();

  agregarNinja() {
    console.log(`${Date.now()} ${this.nombre()} ${this.poder()}`)
  }
}
