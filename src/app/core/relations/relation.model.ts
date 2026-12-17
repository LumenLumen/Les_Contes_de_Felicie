export interface RelationUnique {
    authorId: string;
    targetId: string;
    note: number;         // de 0 à 10
    type: string;
    type_en: string;
    description: string;
    description_en:string;
    iconPath: string;
}

export interface Relation {
    id: string;
    characterIds: [string, string];
    opinions: [RelationUnique, RelationUnique];
}