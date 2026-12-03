import { Component, signal } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAddComponent } from "../../components/dragonball/character-add/character-add";

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterList, CharacterAddComponent],
  selector: 'dragonball-super',
})

export class DragonballSuperPageComponent {

  name = signal('');
  power = signal(0);


  characters = signal<Character[]>([
    {id:1, name: 'Gokú', power: 9001},
    {id:2, name: 'Vegetta', power: 8000},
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
