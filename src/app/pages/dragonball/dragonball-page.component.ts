import { Component, signal } from "@angular/core";

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
  imports: [],
})

export class DragonballPageComponent {

  name = signal('Gohan');
  power = signal(100);


  characters = signal<Character[]>([
    {id:1, name: 'Gokú', power: 9001},
    {id:2, name: 'Vegetta', power: 8000},
    {id:3, name: 'Piccolo', power: 3000},
    {id:4, name: 'Yamcha', power: 500},
  ]);


  addCharacter () {
    console.log(`${this.name()} - ${this.power()}`);
  }

}
