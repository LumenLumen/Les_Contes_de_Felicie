import { Component } from '@angular/core';
import { BasePersonnageComponent } from '../personnage.component';

@Component({
  standalone: false,
  selector: 'app-alex',
  styleUrl: './alex.component.scss',
  templateUrl: './alex.component.html',
})
export class AlexComponent extends BasePersonnageComponent{
  themeColor = '#b7c6c5';
}
