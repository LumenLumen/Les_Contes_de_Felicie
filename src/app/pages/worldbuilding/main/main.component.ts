import { Component } from '@angular/core';
import { CoreModule } from '../../../core/core.module';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CoreModule, RouterLink],
  selector: 'app-main',
  styleUrl: './main.component.scss',
  templateUrl: './main.component.html',
})
export class MainComponent {
}
