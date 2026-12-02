import { Component, signal } from "@angular/core";

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
})

export class DragonballPageComponent {
  characters = signal<Character[]>([
    {id:1, name: 'Trunks', power: 9001},
    {id:2, name: 'Vegueta', power: 8000},
    {id:3, name: 'Gohan', power: 10000},
  ]);
}
