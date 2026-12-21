import { Injectable } from '@angular/core';
import { Galerie } from '../galerie/galerie.model';
import { GALERIES_GROUPES } from './galerie-grp-mock'; // adapte le chemin selon ton arborescence
import { GALERIES_RELATIONS } from './galerie-rel-mock';
import { RELATIONS } from './relation.mock';
import { Relation } from './relation.model';

export interface RelationFilterCriteria {
    /** 1 ID pour filtrer sur un personnage, ou 2 IDs pour filtrer sur un duo précis */
    characterIds?: string[];
    /** Nombre minimum d'images dans la galerie associée */
    minImages?: number;
    /** Nombre maximum d'images dans la galerie associée */
    maxImages?: number;
    /** Note minimum (sur 10) */
    minNote?: number;
    /** Note maximum (sur 10) */
    maxNote?: number;
    /**
     * false (par défaut) : au moins une des 2 opinions respecte minNote / maxNote.
     * true : les 2 opinions doivent respecter minNote / maxNote.
     */
    matchAllOpinions?: boolean;
}

export interface GalerieQueryOptions {
    includeSpoilers?: boolean;
    includeGroupes?: boolean;
}

@Injectable({ providedIn: 'root' })
export class RelationsService {
    getAllRelation(): Relation[] {
        return RELATIONS;
    }

    getAllRelationGaleries(): Galerie[] {
        return GALERIES_RELATIONS;
    }

    getAllGroupGaleries(): Galerie[] {
        return GALERIES_GROUPES;
    }

    // Récupère les personages ID
    private extractCharacterIdsFromGalerieId(galerieId: string): string[] {
        return galerieId
            .toLowerCase()
            .split('-')
            .map((part) => part.trim())
            .filter(Boolean);
    }

    /**
     * Retourne les galeries de groupe contenant TOUS les personnages indiqués.
     */
    getGroupGaleriesContainingCharacters(
        characterIds: string[],
        groupGaleries: Galerie[] = GALERIES_GROUPES,
        options?: { includeSpoilers?: boolean }
    ): Galerie[] {
        const includeSpoilers = options?.includeSpoilers ?? true;
        const normalizedTargets = Array.from(
            new Set(characterIds.map((id) => id.trim().toLowerCase()).filter(Boolean))
        );

        if (normalizedTargets.length === 0) {
            return [];
        }

        return groupGaleries.filter((galerie) => {
            if (!includeSpoilers && galerie.spoiler) {
                return false;
            }
            const galleryCharacters = this.extractCharacterIdsFromGalerieId(galerie.id);
            return normalizedTargets.every((targetId) => galleryCharacters.includes(targetId));
        });
    }

    getImageCountForRelation(
        relation: Relation,
        galeries: Galerie[] = GALERIES_RELATIONS,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): number {
        return this.getGaleriesForRelation(relation, galeries, { includeGroupes: true }, groupGaleries)
            .reduce((total, galerie) => total + (galerie.img?.length ?? 0), 0);
    }

    /**
     * Récupère la première galerie associée à une relation (par correspondance d'id).
     */
    getGalerieForRelation(
        relation: Relation,
        galeries: Galerie[] = GALERIES_RELATIONS
    ): Galerie | undefined {
        return galeries.find((galerie) => galerie.id === relation.id);
    }

    /**
     * Récupère les galeries de la relation ainsi que, par défaut, les galeries de groupe
     * contenant tous les personnages de la relation.
     */
    getGaleriesForRelation(
        relation: Relation,
        galeries: Galerie[] = GALERIES_RELATIONS,
        options?: GalerieQueryOptions,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): Galerie[] {
        const includeSpoilers = options?.includeSpoilers ?? true;
        const includeGroupes = options?.includeGroupes ?? true;

        const relationGaleries = galeries.filter((galerie) => {
            if (galerie.id !== relation.id) {
                return false;
            }
            if (!includeSpoilers && galerie.spoiler) {
                return false;
            }
            return true;
        });

        if (!includeGroupes) {
            return relationGaleries;
        }

        const matchingGroupGaleries = this.getGroupGaleriesContainingCharacters(
            relation.characterIds,
            groupGaleries,
            { includeSpoilers }
        );

        return [...relationGaleries, ...matchingGroupGaleries];
    }

    /**
     * Récupère toutes les galeries (relations et/ou groupes) contenant un personnage donné.
     */
    getGaleriesByCharacter(
        characterId: string,
        options?: GalerieQueryOptions,
        relationGaleries: Galerie[] = GALERIES_RELATIONS,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): Galerie[] {
        const targetId = characterId.trim().toLowerCase();
        if (!targetId) {
            return [];
        }

        const includeSpoilers = options?.includeSpoilers ?? true;
        const includeGroupes = options?.includeGroupes ?? true;

        const matchedRelationGaleries = relationGaleries.filter((galerie) => {
            if (!includeSpoilers && galerie.spoiler) {
                return false;
            }
            return this.extractCharacterIdsFromGalerieId(galerie.id).includes(targetId);
        });

        if (!includeGroupes) {
            return matchedRelationGaleries;
        }

        const matchedGroupGaleries = this.getGroupGaleriesContainingCharacters(
            [targetId],
            groupGaleries,
            { includeSpoilers }
        );

        return [...matchedRelationGaleries, ...matchedGroupGaleries];
    }

    /**
     * Retourne les chemins complets des images de toutes les galeries associées à la relation
     * (galeries de relation + galeries de groupe correspondantes).
     */
    getImagePathsForRelation(
        relation: Relation,
        galeries: Galerie[] = GALERIES_RELATIONS,
        options?: GalerieQueryOptions,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): string[] {
        const targetGaleries = this.getGaleriesForRelation(relation, galeries, options, groupGaleries);

        return targetGaleries.flatMap((galerie) => {
            if (!galerie?.img?.length) {
                return [];
            }
            const basePath = galerie.path ?? '';
            return galerie.img.map((fileName) => `${basePath}${fileName}`);
        });
    }

    /**
     * Retourne les chemins complets des images (relations et/ou groupes) contenant un personnage.
     */
    getImagePathsByCharacter(
        characterId: string,
        options?: GalerieQueryOptions,
        relationGaleries: Galerie[] = GALERIES_RELATIONS,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): string[] {
        const targetGaleries = this.getGaleriesByCharacter(
            characterId,
            options,
            relationGaleries,
            groupGaleries
        );

        return targetGaleries.flatMap((galerie) => {
            if (!galerie?.img?.length) {
                return [];
            }
            const basePath = galerie.path ?? '';
            return galerie.img.map((fileName) => `${basePath}${fileName}`);
        });
    }

    /**
     * Filtre sur un personnage (1 ID) ou un duo exact de personnages (2 IDs).
     */
    filterByCharacters(characterIds: string[], relations: Relation[] = RELATIONS): Relation[] {
        const cleanedIds = characterIds
            .map((id) => id.trim())
            .filter((id) => id.length > 0);

        if (cleanedIds.length === 0) {
            return relations;
        }

        const normalizedIds = Array.from(new Set(cleanedIds.map((id) => id.toLowerCase())));

        if (normalizedIds.length === 1) {
            const targetId = normalizedIds[0];
            return relations.filter((relation) =>
                relation.characterIds.map((id) => id.toLowerCase()).includes(targetId)
            );
        }

        return relations.filter((relation) => {
            const relIds = relation.characterIds.map((id) => id.toLowerCase());
            return normalizedIds.every((id) => relIds.includes(id));
        });
    }

    /**
     * Filtre selon le nombre d'images présentes dans les galeries associées.
     */
    filterByImageCount(
        options: { min?: number; max?: number; includeGroupes?: boolean },
        relations: Relation[] = RELATIONS,
        galeries: Galerie[] = GALERIES_RELATIONS,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): Relation[] {
        const { min, max, includeGroupes = false } = options;

        return relations.filter((relation) => {
            const matchingGaleries = this.getGaleriesForRelation(
                relation,
                galeries,
                { includeGroupes },
                groupGaleries
            );
            const count = matchingGaleries.reduce(
                (total, gal) => total + (gal.img?.length ?? 0),
                0
            );

            if (min !== undefined && min !== null && count < min) {
                return false;
            }
            if (max !== undefined && max !== null && count > max) {
                return false;
            }
            return true;
        });
    }

    /**
     * Filtre selon une note minimum et/ou maximum (sur 10) dans `opinions`.
     */
    filterByNote(
        options: { minNote?: number; maxNote?: number; matchAllOpinions?: boolean },
        relations: Relation[] = RELATIONS
    ): Relation[] {
        const { minNote, maxNote, matchAllOpinions = false } = options;

        const hasMin = minNote !== undefined && minNote !== null;
        const hasMax = maxNote !== undefined && maxNote !== null;

        if (!hasMin && !hasMax) {
            return relations;
        }

        return relations.filter((relation) => {
            const notes = (relation.opinions ?? []).map((opinion) => opinion.note);
            if (notes.length === 0) {
                return false;
            }

            const checkNote = (note: number): boolean => {
                if (hasMin && note < minNote!) {
                    return false;
                }
                if (hasMax && note > maxNote!) {
                    return false;
                }
                return true;
            };

            return matchAllOpinions ? notes.every(checkNote) : notes.some(checkNote);
        });
    }

    /**
     * Combine tous les critères en un seul appel.
     */
    filterRelations(
        criteria: RelationFilterCriteria,
        relations: Relation[] = RELATIONS,
        galeries: Galerie[] = GALERIES_RELATIONS,
        groupGaleries: Galerie[] = GALERIES_GROUPES
    ): Relation[] {
        let result = [...relations];

        if (criteria.characterIds?.length) {
            result = this.filterByCharacters(criteria.characterIds, result);
        }

        if (criteria.minImages !== undefined || criteria.maxImages !== undefined) {
            result = this.filterByImageCount(
                { min: criteria.minImages, max: criteria.maxImages },
                result,
                galeries,
                groupGaleries
            );
        }

        if (criteria.minNote !== undefined || criteria.maxNote !== undefined) {
            result = this.filterByNote(
                {
                    minNote: criteria.minNote,
                    maxNote: criteria.maxNote,
                    matchAllOpinions: criteria.matchAllOpinions,
                },
                result
            );
        }

        return result;
    }
}