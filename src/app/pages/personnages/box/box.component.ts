import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-box',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './box.component.html',
  styleUrl: './box.component.scss'
})

export class BoxComponent {
  @Input() perso!: string;
  @Input() img!: string;
}