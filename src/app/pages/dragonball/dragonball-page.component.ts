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
    if( !this.name() || !this.power () || this.power() <= 0 ) {
      return;
    }

    const newCharacter: Character = {
      id: this.characters().length +1,
      name: this.name(),
      power: this.power(),
    };

    // update con spread: crea un array nuevo y así el signal detecta el cambio
    this.characters.update((list) => [... list, newCharacter]);
    this.resetFields();

  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
