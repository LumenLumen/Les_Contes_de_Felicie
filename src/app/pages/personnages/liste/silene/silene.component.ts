import { Component } from '@angular/core';
import { BasePersonnageComponent } from '../personnage.component';

@Component({
  standalone : false,
  selector: 'app-silene',
  styleUrl: './silene.component.scss',
  templateUrl: './silene.component.html',
})
export class SileneComponent extends BasePersonnageComponent {
  themeColor = '#7a9178';
}