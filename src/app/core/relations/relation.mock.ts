import { Relation } from "./relation.model";

export const RELATIONS: Relation[] = [

    /* BUSTER - GRIMGRIM */
    {
        id: 'buster-grimgrim',
        characterIds: ['buster', 'grimgrim'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'grimgrim',
                note: 8,
                description: 'Buster est protecteur avec Grimgrim, notamment quand elle interagit avec les clients. Ceux-ci ne sont pas toujours agréables avec elle, et il n\'hésite pas à les renvoyer chez eux s\'ils ne coopèrent pas. Ainsi, Buster et Grimgrim ont développé une relation de confiance et apprécient plaisanter ensemble. ',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'grimgrim',
                targetId: 'buster',
                note: 8,
                description: 'Grimgrim a une grande confiance en Buster. Elle est reconnaissante de l\'avoir accueillie dans l\'équipe sans jamais l\'avoir traitée comme une esclave. Elle sait qu\'il la protège et elle vint travailler confiante. Elle apprécie l\'avoir pour collègue, ils travaillent bien en équipe.',
                iconPath: 'assets/Grimgrim/sugarcube.png'
            },
        ]
    },

    /* BUSTER - KAOSA */
    {
        id: 'buster-kaosa',
        characterIds: ['buster', 'kaosa'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'kaosa',
                note: 7,
                description: 'Buster apprécie Kaosa pour sa vigueur et sa bonne humeur à toute épreuve. Il lui fait pleinement confiance pour s\'occuper des griffons et des livraisons. Il apprécie également l\'avoir autour d\'un repas d\'équipe, elle est le genre à mettre l\'ambiance.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'kaosa',
                targetId: 'buster',
                note: 7,
                description: 'Buster est l\'employeur de Kaosa. Kaosa l\'apprécie pour son sérieux et la facilité avec laquelle ils peuvent s\'arranger.',
                iconPath: 'assets/Kaosa/Hadari.gif'
            },
        ]
    },

    /* BUSTER - KERME */
    {
        id: 'buster-kerme',
        characterIds: ['buster', 'kerme'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'kerme',
                note: 7,
                description: 'Buster aime beaucoup Kerme pour sa droiture et sa bonne humeur. Il apprécie plaisanter avec et passer du temps en sa présence. Il tend à le trouver rassurant. Pendant longtemps, il a préparé des calmants pour Kerme, pour l\'aider avec son hyper-vigilance et ses crises d\'angoisse.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'kerme',
                targetId: 'buster',
                note: 8,
                description: 'Kerme aime Buster pour son sérieux et sa compréhensivité. Il a le regard de ceux qui travaillent durs pour atteindre leurs objectifs. Il lui est également reconnaissait de s\'être occupé de ses médicaments pour calmer ses syndrômes post-traumatiques et de l\'avoir écouté à ce sujet à l\'occassion. Il admire son professionnalisme.\nKerme considère Buster comme un ami.',
                iconPath: 'assets/Kerme/Daily/newni2.png'
            },
        ]
    },

    /* BUSTER - LINJA */
    {
        id: 'buster-linja',
        characterIds: ['buster', 'linja'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'linja',
                note: 10,
                description: 'Linja est la grand-mère de Buster. Buster considère Linja comme une figure maternelle et sa confidente. Ils sont très proches et s\'entraident dans la gestion de l\'herboristerie. Buster sait cependant que Linja détient des secrets de famille et il se doute qu\'elle est la raison pour laquelle il ne connait pas sa famille éloignée. ',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'linja',
                targetId: 'buster',
                note: 10,
                description: 'Buster est le fils d\'Olin, la fille de Linja. Olin était décédée lorsque Buster était enfant, c\'est Linja qui a servi de figure parentale à Buster. Linja aime Buster du plus profond de son cœur, c\'est sa dernière famille depuis qu\'elle a coupé le pont avec sa famille éloignée lorsqu\'elle était jeune.\nElle a énormément aidé Buster à reprendre l\'herboristerie et lui a appris la majorité de ce qu\'il sait en médecine. Aujourd\'hui encore, elle aide dans l\'ombre en réalisant des petits travaux.\nElle est fusionnelle avec Buster et ils n\'ont jamais un mot plus haut que l\'autre. Ils sont confidents l\'un de l\'autre sur de nombreux sujets.\nElle supporte la relation entre Verveine et Buster de tout son cœur et leur souhaite d\'être les plus heureux possibles. Elle essaie de leur transmettre ses espoirs et ses combats passés.\nElle cache à Buster l\'identité de son père qu\'elle déteste, ainsi que du reste de sa famille éloignée. Elle le fait surtout car elle n\'a pas envie d\'y penser plutôt que par malice.',
                iconPath: 'assets/Linja/oceanseas.png'
            },
        ]
    },

    /* BUSTER - MÉDIEN */
    {
        id: 'buster-medien',
        characterIds: ['buster', 'medien'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'medien',
                note: 7,
                description: 'Buster apprécie Médien, même s\'il le trouve très étrange parfois. Médien est un client régulier au vue de la qualité de son système immunitaire, donc Buster a appris à le connaître. À l\'aise en apparence, anxieux au fond, souvent malade mais guérit très vite de ses blessures, possède une magie singulière, jeune mais très cultivé, capable d\'être au fond du trou un jour et comme une fleur au printemps le lendemain, un drôle d\'énergumène. Malgré les surprises qu\'il réserve, Buster aime discuter avec lui, Médien a quelque chose de très humain, quelque chose qui donne envie de passer du temps avec lui. ',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'medien',
                targetId: 'buster',
                note: 7.5,
                description: 'Médien a beaucoup d\'affection pour Buster car il l\'a largement vu grandir. Son regard est tendre quand il repense au jeune garçon qui accompagnait sa grand-mère faire la tournée des malades.\nIls s\'entendent bien. Entre esprits réfléchis, ils coopérent facilement, notamment lorsqu\'il s\'agit d\'organisation pour l\'orphelinat. Ils font généralement les emplois du temps des adolescents qui viennent aider à l\'herboristerie ensemble.\nMédien apprécie également la patience que lui porte Buster. Il n\'a pas encore la même confiance en lui que celle qu\'il porte à Linja, mais il n\'a pas de doute sur sa bienveillance et son professionnalisme.',
                iconPath: 'assets/Medien/newni2.png'
            },
        ]
    },

    /* BUSTER - THOO */
    {
        id: 'buster-thoo',
        characterIds: ['buster', 'thoo'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'thoo',
                note: 7,
                description: 'Buster apprécie Thoo malgré quelques crises de colère. Il a rapidement compris que la patience et le calme étaient la clé. Il a donc pris le temps de gagner la confiance de Thoo, non sans se servir de la curiosité insatiable de Thoo. Il apprécie ses questions, même si elles sont parfois fatigantes. Même si leur relation est bien cadrée aujourd\'hui, Thoo a tout même représenté une sacrée charge émotionnelle pour Buster au début de son mentorat.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'thoo',
                targetId: 'buster',
                note: 7,
                description: 'Thoo apprécie Buster. Il est son principal mentor à l\'herboristerie. Elle fascinée par sa minutie et son organisation. Malgré les crises occasionnelles de Thoo, Buster n\'a jamais monté la voix, et leur relation est posée. Thoo aime le fait de pouvoir lui poser tout plein de questions sans jamais qu\'il ne semble s\'en lasser. Elle laisse sa curiosité s\'exprimer avec lui.',
                iconPath: 'assets/Thoo/newni2.png'
            },
        ]
    },

    /* BUSTER - SILÈNE */
    {
        id: 'buster-silene',
        characterIds: ['buster', 'silene'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'silene',
                note: 4,
                description: 'Buster entretient une relation souvent compliquée avec Silène. S\'il cherche la paix avec lui, le félin ronchon n\'est pas toujours de cet avis. Gérer les remarques de Silène est épuisant. La plupart du temps, il fait mine de ne pas les entendre. Il suppose que Silène finira par se lasser.\nBuster sait que Silène et Verveine sont très proches et il essait de respecter au mieux leur proximité, même s\'il a souvent l\'impression que c\'est un moment propice pour que Silène crache sur lui dans son dos.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'silene',
                targetId: 'buster',
                note: 2,
                description: 'Silène déteste Buster depuis qu\'il sait qu\'il a des sentiments pour Verveine, son protégé. Cela vient sans doute de son côté territorial et surprotecteur. Il juge Buster trop faible pour protéger Verveine et le met en danger (de par leur couple homosexuel) alors que Verveine pourrait avoir une petite vie tranquille sans lui. Ainsi, il se défoule régulièrement sur lui et ne manque pas une occassion de lui faire une remarque. Avec le temps, il tends à se calmer. Peut-être qu\'il se rassure ?\nSa loyauté envers Verveine le pousse à tolérer Buster et malgré la défiance qu\'il lui porte et à ne pas le mettre en danger (en le dénonçant par exemple).',
                iconPath: 'assets/Silene/Calia.png'
            },
        ]
    },

    /* BUSTER - VERVEINE */
    {
        id: 'buster-verveine',
        characterIds: ['buster', 'verveine'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'verveine',
                note: 10,
                description: 'Buster aime Verveine et souhaite passer le restant de ses jours avec. Ils doivent cependant cacher leur couple aux yeux des autres, ce que Buster ne vit pas toujours très bien. Au fond, il aimerait partager plus à quel point il trouve Verveine génial.\nBuster est très attentif à Verveine et à sa santé (notamment celle de sa plante). Il aime lui accorder des attentions discrètes. Il est très tendre avec lui et fait en sorte de lui offrir la vie la plus paisible possible. Buster a donc tendance à ne pas se confier sur ses propres problèmes « pour le préserver », ce que Verveine lui reproche parfois.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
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

    /* BUSTER - ZORIGAITZA */
    {
        id: 'buster-zorigaitza',
        characterIds: ['buster', 'zorigaitza'],
        opinions: [
            {
                authorId: 'buster',
                targetId: 'zorigaitza',
                note: 4,
                description: 'Buster a entendu beaucoup de bien de Zorigaitza par le biais de Linja, sa grand-mère étant donné que les deux sont amis. Cependant, il laisse volontairement une certaine distance entre lui et le maire. Leur relation est donc très professionnelle, Buster discute assez peu avec Zorigaitza de la pluie et du beau temps.\nSa méfiance vient sans doute de la position d\'autorité de Zorigaitza. Il sait que si la relation entre Verveine et lui est découverte, Zorigaitza ne fera probablement rien pour les aider malgré son amitié pour Linja et ses valeurs sociales.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'zorigaitza',
                targetId: 'buster',
                note: 6,
                description: 'Zorigaitza connait Buster comme le petit-fils de Linja. Pendant longtemps, ils ont très peu interagi. Depuis que Buster est adulte et propriétaire de l\'herboristerie, ils leur arrivent de discuter. Zorigaitza apprécie ce jeune homme sérieux et posé, il se sent plutôt à l\'aise avec lui.',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
        ]
    },

    /* GRIMGRIM - KAOSA */
    {
        id: 'grimgrim-kaosa',
        characterIds: ['grimgrim', 'kaosa'],
        opinions: [
            {
                authorId: 'kaosa',
                targetId: 'grimgrim',
                note: 7,
                description: 'Kaosa aime Grimgrim pour sa vivacité et son répondant. Elles ne s\'ennuient jamais ensemble même si elles ne travaillent pas souvent sur les mêmes tâches. Elles se retrouvent surtout aux pauses déjeuners. Elles parlent de tout et de rien.',
                iconPath: 'assets/Kaosa/Hadari.gif'
            },
            {
                authorId: 'grimgrim',
                targetId: 'kaosa',
                note: 7,
                description: 'Kaosa et Grimgrim s\'entendent bien, même si elles ne sont pas particulièrement proches. En tant que personne pleine d\'énergie, elles animent régulièrement les repas d\'équipe de leurs discussions. Grimgrim voit Kaosa comme une amie.',
                iconPath: 'assets/Grimgrim/sugarcube.png'
            },
        ]
    },

    /* GRIMGRIM - LINJA */
    {
        id: 'grimgrim-linja',
        characterIds: ['grimgrim', 'linja'],
        opinions: [
            {
                authorId: 'linja',
                targetId: 'grimgrim',
                note: 8,
                description: 'Linja adore Grimgrim pour son énergie et sa vivacité. Elle revoit parfois sa jeunesse dans la fougue de la demi-vivante. Elle aime donc lui raconter ses anectes de manifestations et de révolutions, ses luttes contre les violences.',
                iconPath: 'assets/Linja/oceanseas.png'
            },
            {
                authorId: 'grimgrim',
                targetId: 'linja',
                note: 7,
                description: 'Grimgrim considère Linja comme une figure maternelle et un modèle à suivre. Elle adore entendre ses histoires et anecdotes sur sa vie. Grimgrim apprécie également sa grande gentillesse.',
                iconPath: 'assets/Grimgrim/sugarcube.png'
            },
        ]
    },

    /* GRIMGRIM - SILENE */
    {
        id: 'grimgrim-silene',
        characterIds: ['grimgrim', 'silene'],
        opinions: [
            {
                authorId: 'silene',
                targetId: 'grimgrim',
                note: 6,
                description: 'Silène apprécie Grimgrim notamment parce qu\'elle a vécu des expériences similaires à Verveine et qu\'il a de l\'empathie. Il est plus tolérant avec elle que la plupart des autres personnes et daignerait même l\'aider si elle en a besoin, en bon seigneur.\nIl ne la connaît pas si bien autrement, ils discutent peu.',
                iconPath: 'assets/Silene/MadPixelle.gif'
            },
            {
                authorId: 'grimgrim',
                targetId: 'silene',
                note: 4,
                description: 'Grimgrim évite autant que possible de se retrouver dans le chemin de ce vieux grincheux de Silène. Elle ne le déteste pas, mais après avoir vu comment il pouvait se montrer hargneux avec Buster, elle préfère le laisser tranquille. Étant tous les deux des fortes têtes, elle juge plus sage d\'éviter tout conflit.',
                iconPath: 'assets/Grimgrim/sugarcube.png'
            },
        ]
    },

    /* GRIMGRIM - VERVEINE */
    {
        id: 'grimgrim-verveine',
        characterIds: ['grimgrim', 'verveine'],
        opinions: [
            {
                authorId: 'verveine',
                targetId: 'grimgrim',
                note: 9,
                description: 'Verveine apprécie Grimgrim, ils ont traversé des épreuves et des traumatismes similaires. Ils se reconnaissent dans ces expériences, certains mots n\'ont pas besoin d\'être dits. Ils sont donc des amis qui se supportent dans le quotidien. Verveine apprécie l\'esprit de battante de Grimgrim, cela lui donne de l\'espoir. ',
                iconPath: 'assets/Verveine/Felin/Temere.png'
            },
            {
                authorId: 'grimgrim',
                targetId: 'verveine',
                note: 9,
                description: 'Grimgrim considère Verveine comme son meilleur ami. Leurs expériences similaires et la compréhension de leurs traumatismes respectifs les a vite rapprochés. Grimgrim aime parler de ses idées pour un monde sans discrimination à l\'encontre des demi-vivants avec Verveine. Elle tend aussi à lui parler des moments difficiles, même si elle garde parfois le plus dur pour elle. Verveine est un îlot de calme et de sécurité pour Grimgrim. ',
                iconPath: 'assets/Grimgrim/sugarcube.png'
            },
        ]
    },

    /* KERME - MÉDIEN*/
    {
        id: 'kerme-medien',
        characterIds: ['kerme', 'medien'],
        opinions: [
            {
                authorId: 'kerme',
                targetId: 'medien',
                note: 8,
                description: 'Kerme s\'entend bien avec Médien, qui est toujours plutôt prévenant avec lui. Il essaie de faire attention à lui en retour, mais Médien reste plutôt vague sur sa vie et ne parle pas beaucoup de ses émotions. La tâche est donc peu aisée, mais Kerme aime aussi juste passer du temps en sa compagnie.',
                iconPath: 'assets/Kerme/Daily/newni2.png'
            },
            {
                authorId: 'medien',
                targetId: 'kerme',
                note: 8,
                description: 'Médien sait que Kerme est un ancien soldat et qu\'il en garde des séquelles, c\'est le premier à réagir quand il voit que Kerme souffre de ses traumatismes. Il est très empathique envers Kerme et l\'apprécie pour son humour et sa façon de mettre les gens autour de lui à l\'aise. Ils communiquent plutôt bien ensemble.',
                iconPath: 'assets/Medien/TeacherOutfit/todayisdeadinside.png'
            },
        ]
    },

    /* LINJA - SILENE */
    {
        id: 'linja-silene',
        characterIds: ['linja', 'silene'],
        opinions: [
            {
                authorId: 'silene',
                targetId: 'linja',
                note: 8,
                description: 'Silène apprécie Linja et sa présence. C\'est probablement la seule autre personne à part Verveine de qu\'il accepterait de recevoir des caresses ou de la tendresse. Il se sent étrangement apaisé quand il est avec elle. Il lui arrive parfois de discuter avec elle de sujets profonds. Même s\'ils n\'ont pas la même vision du monde, ils se retrouvent entre doyens dans la volonté de protéger l\'herboristerie. Il a une confiance certaine en la vieille femme.\nLinja est pour beaucoup dans l\'apaisement de Silène au sujet de la relation entre Buster et Verveine.',
                iconPath: 'assets/Silene/MadPixelle.gif'
            },
            {
                authorId: 'linja',
                targetId: 'silene',
                note: 6,
                description: 'Linja a une relation assez nuancée avec Silène. À la fois, elle l\'apprécie pour sa franchise et sa loyauté et à la fois, il peut se montrer très cassant, très virulent quand quelque chose ne lui plait pas. Il ne laisse pas assez les choses se faire d\'elles-mêmes à son goût.\nLinja a eu beaucoup de mal à freiner Silène dans sa frénésie contre Buster lorsqu\'il s\'est déclaré à Verveine, mais c\'est principalement elle qui l\'a temporisé.',
                iconPath: 'assets/Linja/oceanseas.png'
            },
        ]
    },

    /* LINJA - VERVEINE */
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

    /* LINJA - ZORIGAITZA */
    {
        id: 'linja-zorigaitza',
        characterIds: ['linja', 'zorigaitza'],
        opinions: [
            {
                authorId: 'zorigaitza',
                targetId: 'linja',
                note: 8,
                description: 'Zorigaitza voit Linja comme une sorte de mentor. Ils se sont rencontrés pendant la révolution alors que Zorigaitza était encore jeune. Ils se côtoient encore de temps en temps, Linja étant le médecin privilégié de Zorigaitza. Zorigaitza a une grande confiance en elle. Ils partagent leurs idéaux pour un monde plus humain et équitable.',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
            {
                authorId: 'linja',
                targetId: 'zorigaitza',
                note: 7,
                description: 'Linja est ami avec Zorigaitza depuis leur rencontre il y a une vingtaine d\'années pendant la révolution. Ils partagent des idées et des valeurs similaires et Linja a vite développé une grande sympathie pour lui. L\'élection en tant que maire de Zorigaitza l\'a beaucoup réjouie. Si elle reste critique sur certains points, elle est globalement satisfaite de la politique de Zorigaitza.',
                iconPath: 'assets/Linja/oceanseas.png'
            },
        ]
    },

    /* MÉDIEN - THOO*/
    {
        id: 'medien-thoo',
        characterIds: ['medien', 'thoo'],
        opinions: [
            {
                authorId: 'medien',
                targetId: 'thoo',
                note: 8,
                description: 'Médien tient beaucoup à Thoo, même si elle a pu lui rendre la vie difficile et se montrer irrespectueuse avec lui. Ils ne sont pas faits pour s\'entendre, mais les circonstances les ont poussés à cohabiter et à collaborer, et Médien s\'est attaché. Oui, parfois leurs discussions sont houleuses et ils ne se comprennent pas toujours, mais ils savent qu\'ils ont besoin l\'un de l\'autre. Leur relation est plus apaisée qu\'à une époque.',
                iconPath: 'assets/Medien/CraftmanOutfit/Seiqyu.png'
            },
            {
                authorId: 'thoo',
                targetId: 'medien',
                note: 8.5,
                description: 'Médien a accueilli Thoo chez lui pendant plusieurs saisons, après l\'avoir sauvé de braconiers. Cette cohabitation s\'est vite avérée épuisante et difficile entre le vécu traumatisant de Thoo, sa méconnaissance de la vie humaine et ses remarques désobligeantes envers Médien. Ce dernier a préféré l\'envoyer à l\'orphelinat où l\'on pourrait mieux s\'occuper d\'elle. Cela lui a donné le sentiment d\'être abandonnée pendant un long moment et l\'a réellement détesté pour ça. Leur relation s\'est apaisé avec le temps et Médien veille encore sur Thoo aujourd’hui en tant que personnel de l\'orphelinat. Si Thoo est toujours incapable de comprendre comment il fait pour vivre depuis si longtemps au milieu des humains, il n’en reste pas moins une personne de confiance à ses yeux. Il est devenu une sorte de modèle, même si elle a bien conscience qu\'il a des limites.',
                iconPath: 'assets/Thoo/11yo/newni2.gif'
            },
        ]
    },

    /* MÉDIEN - VERVEINE*/
    {
        id: 'medien-verveine',
        characterIds: ['medien', 'verveine'],
        opinions: [
            {
                authorId: 'medien',
                targetId: 'verveine',
                note: 7,
                description: 'Médien et Verveine n\'échangent généralement pas beaucoup mais leur discussions sont confortables. Médien apprécie le calme apparent de Verveine, bien qu\'il devine parfois ses inquiétudes. Il essaie parfois de le rassurer par des petits mots gentils, sans trop en faire non plus.\nMédien se doute que Verveine et Buster sont en couple, mais reste silencieux sur le sujet.',
                iconPath: 'assets/Medien/newni2.png'
            },
            {
                authorId: 'verveine',
                targetId: 'medien',
                note: 7,
                description: 'Verveine apprécie Médien pour sa gentilesse. Sa présence lui est plutôt confortable bien que Verveine ne cherche pas sa compagnie non plus. Médien a parfois des comportements ou des réflexions que Verveine trouve étranges mais l\'herboriste ne dit généralement rien. Il garde ses remarques pour lui. Chacun ses secrets, pas vrai ?',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
        ]
    },

    /* MEDIEN - ZORIGAITZA */
    {
        id: 'medien-zorigaitza',
        characterIds: ['medien', 'zorigaitza'],
        opinions: [
            {
                authorId: 'medien',
                targetId: 'zorigaitza',
                note: 8,
                description: 'Médien s\'est tout d\'abord méfié de ce maire qui est entré dans sa vie subitement, peu après avoir sauvé Thoo des griffes de ses poursuivants. \nPetit à petit, il a appris à faire confiance à Zorigaitza, et aujourd\'hui, il apprécie passer du temps avec lui. Leurs soirées lecture et discussion sont fréquentes. Médien fait cependant toujours attention à ne pas plonger dans des sujets trop politques. Il ne veut absolument pas se retrouver impliqué dans les affaires de la mairie.\nOccassionnellemnt, Médien confie un peu de ce qu\'il sait sur l\'histoire de la ville au maire.',
                iconPath: 'assets/Medien/newni2.png'
            },
            {
                authorId: 'zorigaitza',
                targetId: 'medien',
                note: 10,
                description: 'Zorigaitza a une profonde admiration pour Médien et cet être millénaire qui a connu l\'évolution de la ville qu\'il aime tant. Malgré les demandes répétées de Médien pour qu\'il cesse de le considérer comme une sorte de divinité, le maire peine à se détacher de cette image.\nZorigaita voue une grande amitié pour Médien et il aimerait l\'entendre parler plus souvent de lui. À force de discuter avec lui, il a entrevu les blessures que l\'Histoire a laissé au protecteur et il a une empathie sincère pour lui, aussi maladroites puissent en être les manifestations.\nZorigaitza s\'est découvert récemment des sentiments amoureux pour Médien, bien que celui-ci ne serait probablement jamais prêt à l\'accepter. Ainsi, le maire profite autant qu\'il peut de la situation actuelle et essaie de ne pas trop y penser malgré sa nature tourmentée.\nZorigaitza se réfugie chez Médien dès qu\'il en a l\'occasion et ils passent régulièrement des soirées ensemble. Ils sont parfois rejoints par les amis de Médien : Roseri, Meli et Malus.',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
        ]
    },

    /* MIELLE - MILO */
    {
        id: 'mielle-milo',
        characterIds: ['milo', 'mielle'],
        opinions: [
            {
                authorId: 'milo',
                targetId: 'mielle',
                note: 6,
                description: 'Milo considère Mielle comme un enfant et ressent généralement leur différence de maturité dans leurs rares échanges. Milo n\'apprécie pas particulièrement Mielle, mais cela ne le rebute pas de passer un peu de temps avec non plus. Il déteste cependant quand Mielle commence à faire ses crises et à crier.',
                iconPath: 'assets/Milo/Chat/barntaroo.png'
            },
            {
                authorId: 'mielle',
                targetId: 'milo',
                note: 7,
                description: 'Mielle aime bien Milo, notamment pour ce qu\'il cuisine occassionnellement à l\'orphelinat ou ce qu\'il ramène de la boulangerie où il fait son apprentissage. Ol est particulièrement friand de biscuits et n\'hésitera pas à en quémander. Mielle a sinon peu d\'interactions avec Milo étant donné que celui-ci suit son apprentissage plutôt que de suivre les cours de l\'orphelinat. Les seuls moments où tous les deux sont susceptibles de se croiser sont en soirée ou au réfectoire.',
                iconPath: 'assets/Mielle/LokiCuddly.webp'
            },
        ]
    },

    /* MIELLE - THOO */
    {
        id: 'mielle-thoo',
        characterIds: ['mielle', 'thoo'],
        opinions: [
            {
                authorId: 'thoo',
                targetId: 'mielle',
                note: 7,
                description: 'Thoo est parfois un peu moqueuse avec Mielle, même si elle ne veut pas lui nuire. Si elle voit que Mielle réagit mal, elle arrête. Thoo apprécie Mielle, son air stupide et son imagination débordante plus qu\'elle ne l\'admettra jamais. Mielle l\'amuse beaucoup, ce qui n\'est pas donné à tout le monde. En revanche, elle a tendance à ne pas lo prendre au sérieux et a manqué d\'empathie envers ol. Peut-être qu\'elle lo considère comme un animal de compagnie divertissant ?',
                iconPath: 'assets/Thoo/17yo/newni.png'
            },
            {
                authorId: 'mielle',
                targetId: 'thoo',
                note: 7,
                description: 'Mielle aime bien Thoo parce qu\'elle rigole à ses blagues, mais ol comprend parfois qu\'elle lo prend pour un idiot et se vexe. Sa relation avec elle est donc un peu comme la pluie et le beau temps. Ol tend malgré tout à l\'apprécier car peu de « grands » lui accorde autant d\'attention qu\'elle.\nMielle sait que Thoo est friande d\'histoire avec des dragons surpuissants qui dégomment tout le monde et lui en invente temps en temps.',
                iconPath: 'assets/Mielle/caiindyGuts.jpg'
            },
        ]
    },

    /* MILO - THOO */
    {
        id: 'milo-thoo',
        characterIds: ['milo', 'thoo'],
        opinions: [
            {
                authorId: 'milo',
                targetId: 'thoo',
                note: 7,
                description: 'Milo est ami avec Thoo. Il l\'apprécie même si elle se montre parfois fatiguante, notamment en duo avec Azken. Il voit bien qu\'elle est un peu instable et qu\'elle a grandi avec une éducation un peu particulière alors il fait de son mieux pour l\'aider. Il n\'aime pas quand elle part au quart de tour.',
                iconPath: 'assets/Milo/Chat/barntaroo.png'
            },
            {
                authorId: 'thoo',
                targetId: 'milo',
                note: 7,
                description: 'Thoo apprécie Milo, ils font partis du même groupe d\'amis. Parfois, elle le trouve un peu pénible car il s\'alarme du moindre mot plus haut que les autres. Milo apaise régulièrement les tensions entre Thoo et Azken. \nIl est naïf et faible aux yeux de Thoo, alors elle ressent parfois le besoin de le ménager ou de l\'aider. Cela lui est déjà arrivé de se confier à lui sur des petits désagréments. Elle a une certaine confiance en lui. ',
                iconPath: 'assets/Thoo/MadPixelle.gif'
            },
        ]
    },

    /* PIGNÉ - THOO*/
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

    /* SILÈNE - VERVEINE */
    {
        id: 'silene-verveine',
        characterIds: ['silene', 'verveine'],
        opinions: [
            {
                authorId: 'silene',
                targetId: 'verveine',
                note: 10,
                description: 'Silène considère Verveine comme son protégé et il est prêt à le suivre jusqu\'à l\'autre bout du monde. Il est toujours le premier à s\'enquérir de son état et est capable de se montrer invasif. Pour autant, il essaie de ne pas trop couver Verveine. Difficile de savoir d\'où lui vient son attachement, même pour le concerné. Ils se sont rencontrés en voyage et Silène a tenu à rester auprès de l\'adolescent pour le protéger de ceux qui pourraient lui faire du mal.\nIl est particulièrement peu enjoué de la relation entre Buster et Verveine et le fait signifier régulièrement, bien qu\'il se soit calmé de ce côté (il fût un temps où il était infernal).',
                iconPath: 'assets/Silene/Calia.png'
            },
            {
                authorId: 'verveine',
                targetId: 'silene',
                note: 9.5,
                description: 'Silène est le meilleur ami de Verveine. Il se tourne souvent vers lui dans les moments difficiles, et c\'est avec lui qu\'il est le plus loquace. Silène est son confident et il le trouve de bons conseils. Verveine apprécie le côté grincheux et acerbe de Silène car lui-même est incapable de s\'exprimer comme lui, Silène se défoule parfois un peu pour lui.\nSilène l\'accompagne généralement dans ses sorties en ville et veille sur lui.',
                iconPath: 'assets/Verveine/Daily/pincushiionz.png'
            },
        ]
    },

    /* VERVEINE - ZORIGAITZA */
    {
        id: 'verveine-zorigaitza',
        characterIds: ['verveine', 'zorigaitza'],
        opinions: [
            {
                authorId: 'verveine',
                targetId: 'zorigaitza',
                note: 4,
                description: 'Verveine évite généralement les conversations avec Zorigaitza, il laisse Buster faire. Leurs échanges sont limités et professionnels. Comme Zorigaitza est une figure d\'autorité, il tend à s\'en méfier, lui-même étant à peine considéré comme un être vivant par la société. ',
                iconPath: 'assets/Verveine/Felin/Temere.png'
            },
            {
                authorId: 'zorigaitza',
                targetId: 'verveine',
                note: 5,
                description: 'Zorigaitza a vu Verveine a de nombreuses reprises à l\'herboristerie mais ils n\'ont quasiment jamais parlé. Verveine est du genre discret et taciturne. Zorigaitza ne sait pas trop quoi penser de lui tellement il est effacé en sa présence. ',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
        ]
    }
];