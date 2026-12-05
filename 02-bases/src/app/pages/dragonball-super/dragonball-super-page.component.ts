import { Component, inject } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";
import { DragonballSuperService } from '../../service/dragonball.service';

@Component({
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterList, CharacterAdd],
  selector: 'dragonball-super',
})

export class DragonballSuperPageComponent {
  public DragonballSuperService = inject(DragonballSuperService);
}
