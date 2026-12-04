import { Component, output, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-add',
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  name = signal('');
  power = signal(0);
  ability = signal('');

  newCharacter = output<Character>()

  addCharacter() {
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }

    const newCharacter: Character = {
      id: Math.floor(Math.random() * 1000),
      name: this.name(),
      power: this.power(),
      ability: this.ability(),
    };
    this.newCharacter.emit(newCharacter);
    this.resetFields();

  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
    this.ability.set('');
  }

}
