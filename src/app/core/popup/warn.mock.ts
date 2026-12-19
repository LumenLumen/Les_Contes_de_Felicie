import { Warn } from "./warn.model";

export const WARNS : Warn[] = [
    {
        id : 1,
        libelle : "Illustration contenant un personnage nu.",
        label : "Depiction featuring a nude character.",
        adultOnly : true
    },
    {
        id : 2,
        libelle : "Illustration contenant un personnage en train de fumer ou de boire.",
        label : "Depiction featuring a character smoking or drinking.",
        adultOnly : true
    },
    {
        id : 3,
        libelle : "Illustration contenant du sang",
        label : "Depiction of blood",
        adultOnly : true 
    },
    {
        id : 4,
        libelle : "Illustration contenant des couleurs vives ou des flashs.",
        label : "Depiction of eyestraining content that may include bright colours or flashing lights.",
        adultOnly : false 
    },
    {
        id : 5,
        libelle : "Mentions d'esclavagisme.",
        label : "Mentions of slavery."
    },
    {
        id : 6,
        libelle : "Mentions de traumatismes liés à la guerre.",
        label : "Mentions of traumas caused by war."
    },
    {
        id : 7,
        libelle : "Mentions d'usage de drogues.",
        label : "Mentions of drug use."
    },
    {
        id : 8,
        libelle : "Mentions de violence physique sur mineur.",
        label : "Mentions of physical abuse against a minor."
    },
    {
        id : 9,
        libelle : "Mentions de la mort d'un personnage.",
        label : "Mentions of death of a character.",
        adultOnly : false
    },
    {
        id : 10,
        libelle : "Mentions de violence psychologique.",
        label : "Mentions of mental abuse."
    },
    {
        id : 11,
        libelle : "Mentions de dépression.",
        label : "Mentions of depression."
    },
    {
        id : 12,
        libelle : "Mentions d'auto-mutilation.",
        label : "Mentions of self harm."
    },
    {
        id : 13,
        libelle : "Mentions de LGBTphobie.",
        label : "Mentions of LGBTphobia."
    },
    {
        id : 14,
        libelle : "Mentions d'un incendie.",
        label : "Mentions of fire, arson or blaze."
    },
    {
        id : 15,
        libelle : "Mentions de suicide.",
        label : "Mentions of suicide."
    },
    {
        id : 16,
        libelle : "Mentions d'abus sexuel.",
        label : "Mentions of sexual abuse."
    },
    {
        id : 17,
        libelle : "Mentions de travail du sexe.",
        label : "Mentions of sex work."
    },
    {
        id : 17,
        libelle : "Mentions de trouble du comportement alimentaire.",
        label : "Mentions of disordered eating."
    },
]