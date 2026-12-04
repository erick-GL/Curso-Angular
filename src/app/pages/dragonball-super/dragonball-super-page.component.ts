import { Component, signal } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";
import { Character } from "../../interfaces/character.interface";

@Component({
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterList, CharacterAdd],
  selector: 'dragonball-super',
})

export class DragonballSuperPageComponent {


  characters = signal<Character[]>([
    { id: 1, name: 'Gokú', power: 9001, ability: 'Kame-hame-ha' },
    { id: 2, name: 'Vegetta', power: 8000, ability: 'Big Bang Attack' },
  ]);


  addCharacter(character: Character) {

    // update con spread: crea un array nuevo y así el signal detecta el cambio
    this.characters.update(
      list => [...list, character]);
  }
}
