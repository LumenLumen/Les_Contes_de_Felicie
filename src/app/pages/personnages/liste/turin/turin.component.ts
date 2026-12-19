import { Component } from '@angular/core';
import { BasePersonnageComponent } from '../personnage.component';

@Component({
  standalone :false,
  selector: 'app-turin',
  styleUrl: './turin.component.scss',
  templateUrl: './turin.component.html',
})
export class TurinComponent extends BasePersonnageComponent{
  themeColor = '#433d38';
}
