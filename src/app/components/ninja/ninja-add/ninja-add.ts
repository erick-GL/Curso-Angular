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
    this.ninjaNuevo.emit({id: Date.now(), nombre: this.nombre(), poder: this.poder()});
    this.resetNinja();
  }

  resetNinja() {
    this.nombre.set('');
    this.poder.set('');
  }
}
