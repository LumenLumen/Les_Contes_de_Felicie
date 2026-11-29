import { Relation } from "./relation.model";

export const RELATIONS: Relation[] = [
    {
        id: 'buster-verveine',
        characterIds: ['buster', 'verveine'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'verveine',
                note: 10,
                description: 'Buster aime Verveine et souhaite passer le restant de ses jours avec. Ils doivent cependant cacher leur couple aux yeux des autres, ce que Buster ne vit pas toujours très bien. Au fond, il aimerait partager plus à quel point il trouve Verveine génial.\nBuster est très attentif à Verveine et à sa santé (notamment celle de sa plante). Il aime lui accorder des attentions discrètes. Il est très tendre avec lui et fait en sorte de lui offrir la vie la plus paisible possible. Buster a donc tendance à ne pas se confier sur ses propres problèmes « pour le préserver », ce que Verveine lui reproche parfois.',
                iconPath: 'assets/Buster/newni6.png'
            },
            {
                authorId: 'verveine',
                targetId: 'buster',
                note: 9.5,
                description: 'Malgré son amour pour Buster, Verveine a eu du mal à accepter à être en couple avec Buster pour les nombreuses conséquences que cela entraînerait si cela se savait. Leurs débuts ont été agités. Verveine est encore un peu timide dans cette relation, mais il adore leur moment passé ensemble. Il aime les contacts physiques et le réconfort apporté par la présence de Buster. Il se sent important dans ses yeux, et cela booste sa confiance en lui. Ils sont très tendres entre eux en privé.\nVerveine n’apprécie cependant pas quand Buster essaie de le mettre en avant devant les autres, et cela est parfois un sujet de discussion tendu entre eux. Verveine souhaite à tout prix éviter de se faire remarquer ou qu\'on les remarque.',
                iconPath: 'assets/Verveine/Felin/MaRuCatss.png'
            },
        ]
    },
    {
        id: 'kerme-medien',
        characterIds: ['kerme', 'medien'],
        opinions: [
            {
                authorId: 'kerme',
                targetId: 'medien',
                note: 8,
                description: 'Kerme s\'entend bien avec Médien, qui est toujours plutôt prévenant avec lui. Il essaie de faire attention à lui en retour, mais Médien reste plutôt vague sur sa vie et ne parle pas beaucoup de ses émotions. La tâche est donc peu aisée, mais Kerme aime aussi juste passer du temps en sa compagnie.',
                iconPath: 'assets/Kerme/newni2.png'
            },
            {
                authorId: 'medien',
                targetId: 'kerme',
                note: 8,
                description: 'Médien sait que Kerme est un ancien soldat et qu\'il en garde des séquelles, c\'est le premier à réagir quand il voit que Kerme souffre de ses traumatismes. Il est très empathique envers Kerme et l\'apprécie pour son humour et sa façon de mettre les gens autour de lui à l\'aise. Ils communiquent plutôt bien ensemble.',
                iconPath: 'assets/Medien/newni2.png'
            },
        ]
    },
    {
        id: 'linja-verveine',
        characterIds: ['linja', 'verveine'],
        opinions: [
            {
                authorId: 'verveine',
                targetId: 'linja',
                note: 10,
                description: 'Linja est comme une deuxième mère pour Verveine et il lui est infiniment reconnaissant de l\'avoir recueilli et bien traité. Il a même reçu une éducation, une chose inespérée pour les demi-vivants comme lui.\nIl aime profondément Linja et est réceptif à ses conseils. Sa relation avec elle est teintée de respect et d\'admiration pour cette vieille dame qui s\'est battu toute sa vie pour que chacun ait une place.',
                iconPath: 'assets/Verveine/Felin/Temere.png'
            },
            {
                authorId: 'linja',
                targetId: 'verveine',
                note: 10,
                description: 'Linja aime Verveine comme son enfant. Elle a toujours fait de son mieux pour l\'aider à surmonter les épreuves de la vie, pour lui montrer qu\'un meilleur avenir est possible.\nVerveine est souvent le premier à l\'aider dans ses tâches quotidiennes. Ils sont très attentifs l\'un à l\'autre.',
                iconPath: 'assets/Linja/oceanseas.png'
            },
        ]
    },
    {
        id: 'pigne-thoo',
        characterIds: ['pigne', 'thoo'],
        opinions: [
            {
                authorId: 'pigne',
                targetId: 'thoo',
                note: 8,
                description: 'Pigné a été attiré par ce petit quelque chose de draconique qu\'il a tout de suite ressenti chez Thoo. Il s\'entend bien avec elle et ils passent beaucoup de temps ensemble.',
                iconPath: 'assets/Pigne/newni12.png'
            },
            {
                authorId: 'thoo',
                targetId: 'pigne',
                note: 9,
                description: 'Thoo adore Pigné ! Ils jouent souvent ensemble et sont très proches. Il n\'est pas rare que Thoo se réfugie auprès de Pigné lorsqu\'elle est contrariée ou énervée. Pigné est son plus gros soutien émotionnel depuis que Thoo vit à l\'orphelinat.',
                iconPath: 'assets/Thoo/MadPixelle.gif'
            },
        ]
    },
    {
        id: 'milo-thoo',
        characterIds: ['milo', 'thoo'],
        opinions: [
            {
                authorId: 'milo',
                targetId: 'thoo',
                note: 7,
                description: 'Milo est ami avec Thoo. Il l\'apprécie même si elle se montre parfois fatiguante, notamment en duo avec Azken. Il voit bien qu\'elle est un peu instable et qu\'elle a grandi avec une éducation un peu particulière alors il fait de son mieux pour l\'aider. Il n\'aime pas quand elle part au quart de tour.',
                iconPath: 'assets/Milo/barntaroo.png'
            },
            {
                authorId: 'thoo',
                targetId: 'milo',
                note: 7,
                description: 'Thoo apprécie Milo, ils font partis du même groupe d\'amis. Parfois, elle le trouve un peu pénible car il s\'alarme du moindre mot plus haut que les autres. Milo apaise régulièrement les tensions entre Thoo et Azken. \nIl est naïf et faible aux yeux de Thoo, alors elle ressent parfois le besoin de le ménager ou de l\'aider. Cela lui est déjà arrivé de se confier à lui sur des petits désagréments. Elle a une certaine confiance en lui. ',
                iconPath: 'assets/Thoo/MadPixelle.gif'
            },
        ]
    }
];