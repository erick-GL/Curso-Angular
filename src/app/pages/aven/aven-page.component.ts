import { UpperCasePipe } from "@angular/common";
import { Component, computed, signal } from "@angular/core";


@Component({
  templateUrl: './aven-page.component.html',
  imports: [UpperCasePipe],
  styleUrl: './aven-page.component.css'
})

export class AvenPageComponent{
  name = signal('Hulk');
  hability = signal('Brute strength');

  avenDescription = computed(() => `${this.name()} - ${this.hability()}`)

  changePerson() {
    this.name.set('Captain America');
    this.hability.set('Tireless')
  }

  changeHability() {
    this.hability.set('Fury')
  }

  resetPerson() {
    this.name.set('Hulk');
    this.hability.set('Brute strength');
  }

  capitalizeName = computed(() => this.name().toUpperCase())
}

