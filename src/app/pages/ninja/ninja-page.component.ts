import { Component, signal } from "@angular/core";
import { Ninja } from "../../interfaces/ninja.interface";



@Component({
  selector: 'ninja-page-component',
  imports: [],
  templateUrl: './ninja-page.component.html',
})

export class NinjaPageComponent {

  ninjasPadre = signal<Ninja[]>([
    {id: 1, nombre: 'Naruto', poder: 'Rasengan'},
    {id: 2, nombre: 'Sasuke', poder: 'Chidori'},
  ]);

}
