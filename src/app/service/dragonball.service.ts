import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters')
  return characters ? JSON.parse(characters) : []
}

@Injectable({providedIn: 'root'})
export class DragonballSuperService {

  characters = signal<Character[]>(loadFromLocalStorage())
  saveToLocalStorage = effect( () => {
    localStorage.setItem('characters', JSON.stringify(this.characters()))
  })

  addCharacter(character: Character) {
    // update con spread: crea un array nuevo y así el signal detecta el cambio
    this.characters.update(list => [...list, character]);
  }

}
