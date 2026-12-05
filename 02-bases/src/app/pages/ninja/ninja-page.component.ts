import { Component, signal } from "@angular/core";
import { Ninja } from "../../interfaces/ninja.interface";
import { NinjaLista } from "../../components/ninja/ninja-lista/ninja-lista";
import { NinjaAdd } from "../../components/ninja/ninja-add/ninja-add";



@Component({
  selector: 'ninja-page-component',
  imports: [NinjaLista, NinjaAdd],
  templateUrl: './ninja-page.component.html',
})

export class NinjaPageComponent {

  ninjasPadre = signal<Ninja[]>([
    {id: 1, nombre: 'Naruto', poder: 'Rasengan'},
    {id: 2, nombre: 'Sasuke', poder: 'Chidori'},
  ]);

    agregarNinja(ninja: Ninja) {
      this.ninjasPadre.update(lista => [...lista, ninja])
    }
}
