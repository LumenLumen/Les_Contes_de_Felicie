import { Component, Input } from '@angular/core';
import { Galerie } from './galerie.model';
import { GALERIES } from './galerie-mock';

@Component({
  standalone : false,
  selector: 'app-galerie',
  styleUrl: './galerie.component.scss',
  templateUrl: './galerie.component.html',
})
export class GalerieComponent {

  @Input() id!: string;

  galerie : Galerie | undefined; 

  ngOnInit(): void {
    if (this.id) {
      this.galerie = GALERIES.find(a => a.id.toLowerCase() === this.id.toLowerCase())
    }
  }
}
