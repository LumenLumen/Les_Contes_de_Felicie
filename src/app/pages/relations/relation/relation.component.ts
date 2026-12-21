import { Component, Input, OnChanges } from '@angular/core';
import { Relation, RelationUnique } from '../../../core/relations/relation.model';
import { Galerie } from '../../../core/galerie/galerie.model';
import { RelationsService } from '../../../core/relations/relations.service';

export type HeartVisualState =
  | 'broken-full' // Cœur brisé plein (notes 0..4)
  | 'intact-full' // Cœur entier plein (notes 6..10)
  | 'empty';      // Cœur non rempli

export interface RelationGalleryItem {
  src: string;
  alt: string;
  artist: string;
  spoiler: boolean;
}

@Component({
  standalone: false,
  selector: 'app-relation',
  templateUrl: './relation.component.html',
  styleUrl: './relation.component.scss',
})
export class RelationComponent implements OnChanges {
  @Input({ required: true }) relation!: Relation;
  @Input() galeries?: Galerie[];
  @Input() langue!: boolean;

  firstOpinion?: RelationUnique;
  secondOpinion?: RelationUnique;

  galeriesRelation: Galerie[] = [];
  standardImages: RelationGalleryItem[] = [];
  spoilerImages: RelationGalleryItem[] = [];
  allImages: RelationGalleryItem[] = [];

  readonly heartSlots = [1, 2, 3, 4, 5];

  constructor(private relationsService: RelationsService) {}

  ngOnChanges(): void {
    this.firstOpinion = this.relation?.opinions?.[0];
    this.secondOpinion = this.relation?.opinions?.[1];

    this.loadRelationGaleries();
  }

  private loadRelationGaleries(): void {
    if (!this.relation) {
      this.galeriesRelation = [];
      this.standardImages = [];
      this.spoilerImages = [];
      this.allImages = [];
      return;
    }

    this.galeriesRelation = this.relationsService.getGaleriesForRelation(
      this.relation,
      this.galeries,
      {includeGroupes : false}
    );

    const items: RelationGalleryItem[] = [];

    for (const galerie of this.galeriesRelation) {
      const basePath = galerie.path ?? '';
      const count = Math.min(galerie.img?.length ?? 0, galerie.artist?.length ?? 0);

      for (let i = 0; i < count; i++) {
        const artist = galerie.artist[i] ?? '';
        items.push({
          src: `${basePath}${galerie.img[i]}`,
          alt: artist || `Image de la galerie ${galerie.id}`,
          artist,
          spoiler: Boolean(galerie.spoiler),
        });
      }
    }

    this.standardImages = items.filter((item) => !item.spoiler);
    this.spoilerImages = items.filter((item) => item.spoiler);
    this.allImages = items;
  }

  /**
   * Calcule l'état de chacun des 5 emplacements de cœurs pour une note de 0 à 10 :
   * - note < 5 : (5 - note) cœurs brisés pleins, le reste vide
   * - note === 5 : aucun cœur rempli (5 vides)
   * - note > 5 : (note - 5) cœurs entiers pleins, le reste vide
   */
  getHearts(note: number): HeartVisualState[] {
    const clampedNote = Math.max(0, Math.min(10, Math.round(Number(note) || 0)));

    if (clampedNote < 5) {
      const brokenFullCount = 5 - clampedNote;
      return this.heartSlots.map((_, index) =>
        index < brokenFullCount ? 'broken-full' : 'empty'
      );
    }

    if (clampedNote > 5) {
      const intactFullCount = clampedNote - 5;
      return this.heartSlots.map((_, index) =>
        index < intactFullCount ? 'intact-full' : 'empty'
      );
    }

    return this.heartSlots.map(() => 'empty');
  }

  /**
   * Détermine si le cœur utilise le tracé brisé (notes < 5) ou entier (notes >= 5).
   */
  isBrokenHeart(note: number): boolean {
    const clampedNote = Math.max(0, Math.min(10, Math.round(Number(note) || 0)));
    return clampedNote < 5;
  }
}