import { Component, signal } from "@angular/core";
import { Ninja } from "../../interfaces/ninja.interface";
import { NinjaLista } from "../../components/ninja-lista/ninja-lista";



@Component({
  selector: 'ninja-page-component',
  imports: [NinjaLista],
  templateUrl: './ninja-page.component.html',
})

export class NinjaPageComponent {

  ninjasPadre = signal<Ninja[]>([
    {id: 1, nombre: 'Naruto', poder: 'Rasengan'},
    {id: 2, nombre: 'Sasuke', poder: 'Chidori'},
  ]);

}
