import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

@Injectable({providedIn: 'root'})
export class DragonballSuperService {

  characters = signal<Character[]>([
    { id: 1, name: 'Gokú', power: 9001, ability: 'Kame-hame-ha' },
    { id: 2, name: 'Vegetta', power: 8000, ability: 'Big Bang Attack' },
  ]);

  saveToLocalStorage = effect( () => {
    localStorage.setItem('characters', JSON.stringify(this.characters()))
  })
  addCharacter(character: Character) {
    // update con spread: crea un array nuevo y así el signal detecta el cambio
    this.characters.update(list => [...list, character]);
  }

}
