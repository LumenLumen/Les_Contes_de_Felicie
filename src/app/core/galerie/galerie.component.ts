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
  imageIndices: number[] = [];

  ngOnInit(): void {
    if (this.id) {
      this.galerie = GALERIES.find(
        a => a.id.toLowerCase() === this.id.toLowerCase()
      );

      if (this.galerie) {
        this.imageIndices = this.galerie.img.map((_, index) => index);

        for (let i = this.imageIndices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [this.imageIndices[i], this.imageIndices[j]] =
            [this.imageIndices[j], this.imageIndices[i]];
        }
      }
    }
  }
}
