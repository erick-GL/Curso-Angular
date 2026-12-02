import { Component, computed, signal } from "@angular/core";
import { NgClass } from "@angular/common";

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
  imports: [
    // NgClass
  ],
})

export class DragonballPageComponent {
  characters = signal<Character[]>([
    {id:1, name: 'Trunks', power: 9001},
    {id:2, name: 'Vegueta', power: 9000},
    {id:3, name: 'Gohan', power: 3000},
  ]);

// powerClasses =computed(() => {
//   return {
//     'text-danger': true,
//   }
// })

}
