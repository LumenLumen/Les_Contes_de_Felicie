import { Component, Input, OnInit } from '@angular/core';
import { Relation, RelationUnique } from '../../../core/relations/relation.model';
import { Galerie } from '../../../core/galerie/galerie.model';
import { RelationsService } from '../../../core/relations/relations.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CoreModule } from '../../../core/core.module';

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

interface RelationOpinionView {
  relation: Relation;
  opinion: RelationUnique;
  galeries: Galerie[];
  images: RelationGalleryItem[];
  randomImage?: RelationGalleryItem;
}

@Component({
  standalone: true,
  imports: [RouterLink, CommonModule, CoreModule],
  selector: 'app-solo-rel',
  templateUrl: './solo-rel.component.html',
  styleUrl: './solo-rel.component.scss',
})

export class SoloRelComponent implements OnInit {
  @Input({ required: true }) char!: string;
  @Input() galeries?: Galerie[];
  @Input() adult ?: boolean = false;

  relationOpinions: RelationOpinionView[] = [];

  readonly heartSlots = [1, 2, 3, 4, 5];

  constructor(private relationsService: RelationsService) {}

  ngOnInit(): void {
    this.relationOpinions = this.relationsService
      .getAllRelation()
      .flatMap((relation) =>
        relation.opinions
          .filter((opinion) => opinion.authorId === this.char)
          .map((opinion) => {
            const images = this.loadRelationGaleries(relation);
            const imagesWithoutSpoilers = images.filter((image) => !image.spoiler);
            const interactionImages = this.loadRelationGaleries(relation, false)
              .filter((image) => !image.spoiler);
            const randomImagePool = interactionImages.length
              ? interactionImages
              : imagesWithoutSpoilers;

            return {
              relation,
              opinion,
              galeries: this.relationsService.getGaleriesForRelation(relation, this.galeries),
              images,
              randomImage: randomImagePool.length
                ? randomImagePool[Math.floor(Math.random() * randomImagePool.length)]
                : undefined,
            };
          })
      );
  }

  private loadRelationGaleries(relation: Relation, includeGroupes = true, includeSpoilers = this.adult): RelationGalleryItem[]{
    return this.relationsService
      .getGaleriesForRelation(relation, this.galeries, {includeGroupes, includeSpoilers})
      .flatMap((galerie) => {
        const count = Math.min(galerie.img?.length ?? 0, galerie.artist?.length ?? 0);
        return Array.from({ length: count }, (_, i) => {
          const artist = galerie.artist[i] ?? '';
          return {
            src: `${galerie.path ?? ''}${galerie.img[i]}`,
            alt: artist || `Image de la galerie ${galerie.id}`,
            artist,
            spoiler: Boolean(galerie.spoiler),
          };
        });
      });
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