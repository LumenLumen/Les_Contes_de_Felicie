import { Component } from '@angular/core';
import { BasePersonnageComponent } from '../personnage.component';

@Component({
  standalone: false,
  selector: 'app-na',
  styleUrl: './na.component.scss',
  templateUrl: './na.component.html',
})

export class NaComponent  extends BasePersonnageComponent {
  themeColor = '#4d744d';
}