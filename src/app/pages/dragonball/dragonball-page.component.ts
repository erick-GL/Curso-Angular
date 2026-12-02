import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";


@Component({
  templateUrl: './dragonball-page.component.html',
})

export class DragonballPageComponent {
  name = signal('Kakarot');
  power =signal('Kame-hame-ha')
}
