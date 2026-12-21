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
                type: 'Collègue',
                type_en: 'Colleague',
                description: 'Buster est protecteur avec Grimgrim, notamment quand elle interagit avec les clients. Ceux-ci ne sont pas toujours agréables avec elle, et il n\'hésite pas à les renvoyer chez eux s\'ils ne coopèrent pas. Ainsi, Buster et Grimgrim ont développé une relation de confiance et apprécient plaisanter ensemble. ',
                description_en: 'Buster is protective of Grimgrim, especially when she interacts with customers. They aren\'t always pleasant to her, and he doesn\'t hesitate to send them away if they don\'t cooperate. As a result, Buster and Grimgrim have built a trusting relationship and enjoy joking around together.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'grimgrim',
                targetId: 'buster',
                note: 8,
                type: 'Collègue',
                type_en: 'Colleague',
                description: 'Grimgrim a une grande confiance en Buster. Elle est reconnaissante de l\'avoir accueillie dans l\'équipe sans jamais l\'avoir traitée comme une esclave. Elle sait qu\'il la protège et elle vint travailler confiante. Elle apprécie l\'avoir pour collègue, ils travaillent bien en équipe.',
                description_en: 'Grimgrim has great trust in Buster. She is grateful that he welcomed her onto the team without ever treating her like a slave. She knows he protects her, so she comes to work feeling confident. She appreciates having him as a colleague, and they work well together as a team.',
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
                type: 'Collègue',
                type_en: 'Colleague',
                description: 'Buster apprécie Kaosa pour sa vigueur et sa bonne humeur à toute épreuve. Il lui fait pleinement confiance pour s\'occuper des griffons et des livraisons. Il apprécie également l\'avoir autour d\'un repas d\'équipe, elle est le genre à mettre l\'ambiance.',
                description_en: 'Buster appreciates Kaosa for her vigor and unshakeable good mood. He trusts her completely to take care of the griffins and the deliveries. He also enjoys having her around for team meals, as she is the type to liven up the atmosphere.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'kaosa',
                targetId: 'buster',
                note: 7,
                type: 'Employeur',
                type_en: 'Employer',
                description: 'Buster est l\'employeur de Kaosa. Kaosa l\'apprécie pour son sérieux et la facilité avec laquelle ils peuvent s\'arranger.',
                description_en: 'Buster is Kaosa\'s employer. Kaosa appreciates him for his reliability and how easy it is to work things out with him.',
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
                type: 'Ami',
                type_en: 'Friend',
                description: 'Buster aime beaucoup Kerme pour sa droiture et sa bonne humeur. Il apprécie plaisanter avec et passer du temps en sa présence. Il tend à le trouver rassurant. Pendant longtemps, il a préparé des calmants pour Kerme, pour l\'aider avec son hyper-vigilance et ses crises d\'angoisse.',
                description_en: 'Buster is very fond of Kerme for his integrity and good humor. He enjoys joking around with him and spending time in his company, tending to find him reassuring. For a long time, he prepared sedatives for Kerme to help with his hypervigilance and anxiety attacks.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'kerme',
                targetId: 'buster',
                note: 8,
                type: 'Ami',
                type_en: 'Friend',
                description: 'Kerme aime Buster pour son sérieux et sa compréhensivité. Il a le regard de ceux qui travaillent durs pour atteindre leurs objectifs. Il lui est également reconnaissait de s\'être occupé de ses médicaments pour calmer ses syndrômes post-traumatiques et de l\'avoir écouté à ce sujet à l\'occassion. Il admire son professionnalisme.\nKerme considère Buster comme un ami.',
                description_en: 'Kerme likes Buster for his seriousness and understanding nature. He has the look of someone who works hard to achieve their goals. He is also grateful to him for taking care of his medication to ease his post-traumatic symptoms and for listening to him about it on occasion. He admires his professionalism.\nKerme considers Buster a friend.',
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
                type: 'Grand-mère',
                type_en: 'Grandmother',
                description: 'Linja est la grand-mère de Buster. Buster considère Linja comme une figure maternelle et sa confidente. Ils sont très proches et s\'entraident dans la gestion de l\'herboristerie. Buster sait cependant que Linja détient des secrets de famille et il se doute qu\'elle est la raison pour laquelle il ne connait pas sa famille éloignée. ',
                description_en: 'Linja is Buster\'s grandmother. Buster views Linja as a mother figure and his confidante. They are very close and help each other run the herbalist shop. However, Buster knows that Linja keeps family secrets and suspects she is the reason he doesn\'t know his extended family.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'linja',
                targetId: 'buster',
                note: 10,
                type: 'Petit-fils',
                type_en: 'Grandson',
                description: 'Buster est le fils d\'Olin, la fille de Linja. Olin était décédée lorsque Buster était enfant, c\'est Linja qui a servi de figure parentale à Buster. Linja aime Buster du plus profond de son cœur, c\'est sa dernière famille depuis qu\'elle a coupé le pont avec sa famille éloignée lorsqu\'elle était jeune.\nElle a énormément aidé Buster à reprendre l\'herboristerie et lui a appris la majorité de ce qu\'il sait en médecine. Aujourd\'hui encore, elle aide dans l\'ombre en réalisant des petits travaux.\nElle est fusionnelle avec Buster et ils n\'ont jamais un mot plus haut que l\'autre. Ils sont confidents l\'un de l\'autre sur de nombreux sujets.\nElle supporte la relation entre Verveine et Buster de tout son cœur et leur souhaite d\'être les plus heureux possibles. Elle essaie de leur transmettre ses espoirs et ses combats passés.\nElle cache à Buster l\'identité de son père qu\'elle déteste, ainsi que du reste de sa famille éloignée. Elle le fait surtout car elle n\'a pas envie d\'y penser plutôt que par malice.',
                description_en: 'Buster is the son of Olin, Linja\'s daughter. Since Olin passed away when Buster was a child, Linja served as his parental figure. Linja loves Buster from the bottom of her heart; he is her only remaining family since she cut ties with her extended relatives in her youth.\nShe greatly helped Buster take over the herbalist shop and taught him most of what he knows about medicine. Even today, she helps out behind the scenes with small tasks.\nShe shares an inseparable bond with Buster, and they never raise their voices at one another. They confide in each other on many subjects.\nShe wholeheartedly supports the relationship between Verveine and Buster and wishes them all the happiness in the world, trying to pass on her hopes and past struggles to them.\nShe hides the identity of Buster\'s father—whom she despises—as well as the rest of his extended family, doing so mainly because she doesn\'t want to think about it rather than out of malice.',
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
                type: 'Client',
                type_en: 'Customer',
                description: 'Buster apprécie Médien, même s\'il le trouve très étrange parfois. Médien est un client régulier au vue de la qualité de son système immunitaire, donc Buster a appris à le connaître. À l\'aise en apparence, anxieux au fond, souvent malade mais guérit très vite de ses blessures, possède une magie singulière, jeune mais très cultivé, capable d\'être au fond du trou un jour et comme une fleur au printemps le lendemain, un drôle d\'énergumène. Malgré les surprises qu\'il réserve, Buster aime discuter avec lui, Médien a quelque chose de très humain, quelque chose qui donne envie de passer du temps avec lui. ',
                description_en: 'Buster likes Médien, even if he finds him very strange at times. Médien is a regular customer given the state of his immune system, so Buster has gotten to know him. Outwardly at ease yet anxious deep down, often sick yet quick to heal from wounds, possessing a peculiar magic, young yet deeply cultured, capable of being down in the dumps one day and bright as a spring flower the next—a real oddball. Despite the surprises he brings, Buster enjoys talking with him; there is something very human about Médien that makes you want to spend time with him.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'medien',
                targetId: 'buster',
                note: 7.5,
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Médien a beaucoup d\'affection pour Buster car il l\'a largement vu grandir. Son regard est tendre quand il repense au jeune garçon qui accompagnait sa grand-mère faire la tournée des malades.\nIls s\'entendent bien. Entre esprits réfléchis, ils coopérent facilement, notamment lorsqu\'il s\'agit d\'organisation pour l\'orphelinat. Ils font généralement les emplois du temps des adolescents qui viennent aider à l\'herboristerie ensemble.\nMédien apprécie également la patience que lui porte Buster. Il n\'a pas encore la même confiance en lui que celle qu\'il porte à Linja, mais il n\'a pas de doute sur sa bienveillance et son professionnalisme.',
                description_en: 'Médien has a great deal of affection for Buster, having largely watched him grow up. He looks back fondly on the young boy who used to accompany his grandmother on her rounds to visit the sick.\nThey get along well. As thoughtful minds, they cooperate easily, particularly when organizing things for the orphanage. They usually put together the schedules for the teenagers who come to help at the herbalist shop.\nMédien also appreciates Buster\'s patience with him. He doesn\'t yet trust him to the same extent as Linja, but he has no doubts about his kindness and professionalism.',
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
                type: 'Apprentie',
                type_en: 'Apprentice',
                description: 'Buster apprécie Thoo malgré quelques crises de colère. Il a rapidement compris que la patience et le calme étaient la clé. Il a donc pris le temps de gagner la confiance de Thoo, non sans se servir de la curiosité insatiable de Thoo. Il apprécie ses questions, même si elles sont parfois fatigantes. Même si leur relation est bien cadrée aujourd\'hui, Thoo a tout même représenté une sacrée charge émotionnelle pour Buster au début de son mentorat.',
                description_en: 'Buster likes Thoo despite a few temper tantrums. He quickly realized that patience and calmness were key, so he took the time to earn her trust, making good use of her insatiable curiosity. He appreciates her questions, even if they can be tiring at times. Although their relationship is well-established today, Thoo represented quite an emotional load for Buster at the start of his mentorship.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'thoo',
                targetId: 'buster',
                note: 7,
                type: 'Mentor',
                type_en: 'Mentor',
                description: 'Thoo apprécie Buster. Il est son principal mentor à l\'herboristerie. Elle fascinée par sa minutie et son organisation. Malgré les crises occasionnelles de Thoo, Buster n\'a jamais monté la voix, et leur relation est posée. Thoo aime le fait de pouvoir lui poser tout plein de questions sans jamais qu\'il ne semble s\'en lasser. Elle laisse sa curiosité s\'exprimer avec lui.',
                description_en: 'Thoo likes Buster. He is her main mentor at the herbalist shop, and she is fascinated by his thoroughness and organization. Despite Thoo\'s occasional outbursts, Buster has never raised his voice, keeping their relationship calm and steady. Thoo loves being able to ask him tons of questions without him ever seeming to grow tired of them, freely letting her curiosity run wild around him.',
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
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Buster entretient une relation souvent compliquée avec Silène. S\'il cherche la paix avec lui, le félin ronchon n\'est pas toujours de cet avis. Gérer les remarques de Silène est épuisant. La plupart du temps, il fait mine de ne pas les entendre. Il suppose que Silène finira par se lasser.\nBuster sait que Silène et Verveine sont très proches et il essait de respecter au mieux leur proximité, même s\'il a souvent l\'impression que c\'est un moment propice pour que Silène crache sur lui dans son dos.',
                description_en: 'Buster has an often complicated relationship with Silène. While he seeks peace with him, the grumpy feline doesn\'t always share that sentiment. Dealing with Silène\'s remarks is exhausting, so most of the time, Buster pretends not to hear them, assuming Silène will eventually grow tired of it.\nBuster knows that Silène and Verveine are very close and tries his best to respect their bond, even if he often feels it gives Silène the perfect opportunity to badmouth him behind his back.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'silene',
                targetId: 'buster',
                note: 2,
                type: 'Rival',
                type_en: 'Rival',
                description: 'Silène déteste Buster depuis qu\'il sait qu\'il a des sentiments pour Verveine, son protégé. Cela vient sans doute de son côté territorial et surprotecteur. Il juge Buster trop faible pour protéger Verveine et le met en danger (de par leur couple homosexuel) alors que Verveine pourrait avoir une petite vie tranquille sans lui. Ainsi, il se défoule régulièrement sur lui et ne manque pas une occassion de lui faire une remarque. Avec le temps, il tends à se calmer. Peut-être qu\'il se rassure ?\nSa loyauté envers Verveine le pousse à tolérer Buster et malgré la défiance qu\'il lui porte et à ne pas le mettre en danger (en le dénonçant par exemple).',
                description_en: 'Silène has hated Buster ever since he found out about his feelings for Verveine, his protégé. This likely stems from his territorial and overprotective nature. He considers Buster too weak to protect Verveine and believes he puts him in danger (due to their same-sex relationship) when Verveine could otherwise have a quiet, peaceful life without him. As a result, he regularly vents his frustration on Buster and never misses an opportunity to make a snide remark. Over time, he has tended to calm down—perhaps he is starting to feel reassured?\nHis loyalty to Verveine pushes him to tolerate Buster despite his distrust and to avoid putting him in danger (such as by reporting him).',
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
                type: 'Amoureux',
                type_en: 'Lover',
                description: 'Buster aime Verveine et souhaite passer le restant de ses jours avec. Ils doivent cependant cacher leur couple aux yeux des autres, ce que Buster ne vit pas toujours très bien. Au fond, il aimerait partager plus à quel point il trouve Verveine génial.\nBuster est très attentif à Verveine et à sa santé (notamment celle de sa plante). Il aime lui accorder des attentions discrètes. Il est très tendre avec lui et fait en sorte de lui offrir la vie la plus paisible possible. Buster a donc tendance à ne pas se confier sur ses propres problèmes « pour le préserver », ce que Verveine lui reproche parfois.',
                description_en: 'Buster loves Verveine and wants to spend the rest of his days with him. However, they have to hide their relationship from others, which Buster doesn\'t always take well. Deep down, he wishes he could share more openly just how wonderful he thinks Verveine is.\nBuster is very attentive to Verveine and his health (especially that of his plant). He enjoys showing him discreet affection, is very tender with him, and strives to give him the most peaceful life possible. Because of this, Buster tends not to open up about his own problems "to spare him," something Verveine occasionally reproaches him for.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'verveine',
                targetId: 'buster',
                note: 9.5,
                type: 'Amoureux',
                type_en: 'Lover',
                description: 'Malgré son amour pour Buster, Verveine a eu du mal à accepter à être en couple avec Buster pour les nombreuses conséquences que cela entraînerait si cela se savait. Leurs débuts ont été agités. Verveine est encore un peu timide dans cette relation, mais il adore leur moment passé ensemble. Il aime les contacts physiques et le réconfort apporté par la présence de Buster. Il se sent important dans ses yeux, et cela booste sa confiance en lui. Ils sont très tendres entre eux en privé.\nVerveine n’apprécie cependant pas quand Buster essaie de le mettre en avant devant les autres, et cela est parfois un sujet de discussion tendu entre eux. Verveine souhaite à tout prix éviter de se faire remarquer ou qu\'on les remarque.',
                description_en: 'Despite his love for Buster, Verveine struggled to accept being in a relationship with him due to the many consequences it would bring if anyone found out. Their beginnings were rocky. Verveine is still a bit shy in this relationship, but he loves the time they spend together. He enjoys physical touch and the comfort Buster\'s presence brings. Feeling important in Buster\'s eyes boosts his self-confidence, and they are very tender with each other in private.\nHowever, Verveine dislikes it when Buster tries to put him in the spotlight in front of others, which occasionally leads to tense discussions between them. Verveine wants at all costs to avoid drawing attention to himself or to them as a couple.',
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
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Buster a entendu beaucoup de bien de Zorigaitza par le biais de Linja, sa grand-mère étant donné que les deux sont amis. Cependant, il laisse volontairement une certaine distance entre lui et le maire. Leur relation est donc très professionnelle, Buster discute assez peu avec Zorigaitza de la pluie et du beau temps.\nSa méfiance vient sans doute de la position d\'autorité de Zorigaitza. Il sait que si la relation entre Verveine et lui est découverte, Zorigaitza ne fera probablement rien pour les aider malgré son amitié pour Linja et ses valeurs sociales.',
                description_en: 'Buster has heard many good things about Zorigaitza through his grandmother Linja, as the two are friends. However, he deliberately keeps a certain distance between himself and the mayor. Their relationship is therefore strictly professional, and Buster rarely engages in small talk with Zorigaitza.\nHis distrust likely stems from Zorigaitza\'s position of authority. He knows that if his relationship with Verveine were ever discovered, Zorigaitza would probably do nothing to help them despite his friendship with Linja and his social values.',
                iconPath: 'assets/Buster/WorkOutfits/Vukk.png'
            },
            {
                authorId: 'zorigaitza',
                targetId: 'buster',
                note: 6,
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Zorigaitza connait Buster comme le petit-fils de Linja. Pendant longtemps, ils ont très peu interagi. Depuis que Buster est adulte et propriétaire de l\'herboristerie, ils leur arrivent de discuter. Zorigaitza apprécie ce jeune homme sérieux et posé, il se sent plutôt à l\'aise avec lui.',
                description_en: 'Zorigaitza knows Buster as Linja\'s grandson. For a long time, they interacted very little. Since Buster became an adult and took over the herbalist shop, they occasionally chat. Zorigaitza appreciates this serious and level-headed young man and feels fairly at ease around him.',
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
                type: 'Collègue',
                type_en: 'Colleague',
                description: 'Kaosa aime Grimgrim pour sa vivacité et son répondant. Elles ne s\'ennuient jamais ensemble même si elles ne travaillent pas souvent sur les mêmes tâches. Elles se retrouvent surtout aux pauses déjeuners. Elles parlent de tout et de rien.',
                description_en: 'Kaosa likes Grimgrim for her liveliness and quick wit. They are never bored together, even though they don\'t often work on the same tasks. They mostly catch up during lunch breaks, chatting about anything and everything.',
                iconPath: 'assets/Kaosa/Hadari.gif'
            },
            {
                authorId: 'grimgrim',
                targetId: 'kaosa',
                note: 7,
                type: 'Amie',
                type_en: 'Friend',
                description: 'Kaosa et Grimgrim s\'entendent bien, même si elles ne sont pas particulièrement proches. En tant que personne pleine d\'énergie, elles animent régulièrement les repas d\'équipe de leurs discussions. Grimgrim voit Kaosa comme une amie.',
                description_en: 'Kaosa and Grimgrim get along well, even though they aren\'t particularly close. Both being full of energy, they regularly liven up team meals with their conversations. Grimgrim views Kaosa as a friend.',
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
                type: 'Protégée',
                type_en: 'Protégée',
                description: 'Linja adore Grimgrim pour son énergie et sa vivacité. Elle revoit parfois sa jeunesse dans la fougue de la demi-vivante. Elle aime donc lui raconter ses anectes de manifestations et de révolutions, ses luttes contre les violences.',
                description_en: 'Linja adores Grimgrim for her energy and liveliness. She sometimes sees a reflection of her own youth in the half-living girl\'s spirit, so she loves telling her anecdotes about protests and revolutions, and her struggles against violence.',
                iconPath: 'assets/Linja/oceanseas.png'
            },
            {
                authorId: 'grimgrim',
                targetId: 'linja',
                note: 7,
                type: 'Figure maternelle',
                type_en: 'Mother figure',
                description: 'Grimgrim considère Linja comme une figure maternelle et un modèle à suivre. Elle adore entendre ses histoires et anecdotes sur sa vie. Grimgrim apprécie également sa grande gentillesse.',
                description_en: 'Grimgrim views Linja as a mother figure and a role model. She loves hearing stories and anecdotes about her life, and also appreciates her great kindness.',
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
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Silène apprécie Grimgrim notamment parce qu\'elle a vécu des expériences similaires à Verveine et qu\'il a de l\'empathie. Il est plus tolérant avec elle que la plupart des autres personnes et daignerait même l\'aider si elle en a besoin, en bon seigneur.\nIl ne la connaît pas si bien autrement, ils discutent peu.',
                description_en: 'Silène appreciates Grimgrim mainly because she has gone through experiences similar to Verveine\'s, which evokes his empathy. He is more tolerant of her than of most other people and would even deign to help her if she needed it, like a proper lord.\nOtherwise, he doesn\'t know her very well, as they rarely talk.',
                iconPath: 'assets/Silene/MadPixelle.gif'
            },
            {
                authorId: 'grimgrim',
                targetId: 'silene',
                note: 4,
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Grimgrim évite autant que possible de se retrouver dans le chemin de ce vieux grincheux de Silène. Elle ne le déteste pas, mais après avoir vu comment il pouvait se montrer hargneux avec Buster, elle préfère le laisser tranquille. Étant tous les deux des fortes têtes, elle juge plus sage d\'éviter tout conflit.',
                description_en: 'Grimgrim avoids crossing paths with that grumpy old Silène as much as possible. She doesn\'t hate him, but after seeing how snappy he can be with Buster, she prefers to leave him alone. Since they are both strong-headed, she deems it wiser to avoid any conflict.',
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
                type: 'Amie',
                type_en: 'Friend',
                description: 'Verveine apprécie Grimgrim, ils ont traversé des épreuves et des traumatismes similaires. Ils se reconnaissent dans ces expériences, certains mots n\'ont pas besoin d\'être dits. Ils sont donc des amis qui se supportent dans le quotidien. Verveine apprécie l\'esprit de battante de Grimgrim, cela lui donne de l\'espoir. ',
                description_en: 'Verveine appreciates Grimgrim; they have been through similar hardships and traumas. They recognize themselves in each other\'s experiences, so some things go without saying. Thus, they are friends who support one another in daily life. Verveine admires Grimgrim\'s fighting spirit, as it gives him hope.',
                iconPath: 'assets/Verveine/Felin/Temere.png'
            },
            {
                authorId: 'grimgrim',
                targetId: 'verveine',
                note: 9,
                type: 'Meilleur ami',
                type_en: 'Best friend',
                description: 'Grimgrim considère Verveine comme son meilleur ami. Leurs expériences similaires et la compréhension de leurs traumatismes respectifs les a vite rapprochés. Grimgrim aime parler de ses idées pour un monde sans discrimination à l\'encontre des demi-vivants avec Verveine. Elle tend aussi à lui parler des moments difficiles, même si elle garde parfois le plus dur pour elle. Verveine est un îlot de calme et de sécurité pour Grimgrim. ',
                description_en: 'Grimgrim considers Verveine her best friend. Their shared experiences and mutual understanding of their respective traumas quickly brought them closer together. Grimgrim loves discussing her ideas for a world free of discrimination against the half-living with Verveine. She also tends to confide in him about hard times, even if she sometimes keeps the heaviest burdens to herself. Verveine is an island of calm and safety for Grimgrim.',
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
                type: 'Ami',
                type_en: 'Friend',
                description: 'Kerme s\'entend bien avec Médien, qui est toujours plutôt prévenant avec lui. Il essaie de faire attention à lui en retour, mais Médien reste plutôt vague sur sa vie et ne parle pas beaucoup de ses émotions. La tâche est donc peu aisée, mais Kerme aime aussi juste passer du temps en sa compagnie.',
                description_en: 'Kerme gets along well with Médien, who is always quite considerate toward him. He tries to look out for him in return, though Médien remains rather vague about his life and doesn\'t talk much about his emotions. That makes it no easy task, yet Kerme still simply enjoys spending time in his company.',
                iconPath: 'assets/Kerme/Daily/newni2.png'
            },
            {
                authorId: 'medien',
                targetId: 'kerme',
                note: 8,
                type: 'Ami',
                type_en: 'Friend',
                description: 'Médien sait que Kerme est un ancien soldat et qu\'il en garde des séquelles, c\'est le premier à réagir quand il voit que Kerme souffre de ses traumatismes. Il est très empathique envers Kerme et l\'apprécie pour son humour et sa façon de mettre les gens autour de lui à l\'aise. Ils communiquent plutôt bien ensemble.',
                description_en: 'Médien knows that Kerme is a former soldier carrying lasting scars, and he is the first to step in when he sees Kerme suffering from his trauma. He is deeply empathetic toward Kerme and appreciates him for his humor and the way he puts people around him at ease. They communicate quite well together.',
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
                type: 'Confidente',
                type_en: 'Confidante',
                description: 'Silène apprécie Linja et sa présence. C\'est probablement la seule autre personne à part Verveine de qu\'il accepterait de recevoir des caresses ou de la tendresse. Il se sent étrangement apaisé quand il est avec elle. Il lui arrive parfois de discuter avec elle de sujets profonds. Même s\'ils n\'ont pas la même vision du monde, ils se retrouvent entre doyens dans la volonté de protéger l\'herboristerie. Il a une confiance certaine en la vieille femme.\nLinja est pour beaucoup dans l\'apaisement de Silène au sujet de la relation entre Buster et Verveine.',
                description_en: 'Silène appreciates Linja and her presence. Aside from Verveine, she is probably the only person from whom he would accept affection or gentle pets. He feels strangely at peace when he is with her, and they occasionally talk about deep topics. Even if they don\'t share the same worldview, as elders they find common ground in their desire to protect the herbalist shop. He places genuine trust in the old woman.\nLinja played a major role in calming Silène down regarding Buster and Verveine\'s relationship.',
                iconPath: 'assets/Silene/MadPixelle.gif'
            },
            {
                authorId: 'linja',
                targetId: 'silene',
                note: 6,
                type: 'Ami',
                type_en: 'Friend',
                description: 'Linja a une relation assez nuancée avec Silène. À la fois, elle l\'apprécie pour sa franchise et sa loyauté et à la fois, il peut se montrer très cassant, très virulent quand quelque chose ne lui plait pas. Il ne laisse pas assez les choses se faire d\'elles-mêmes à son goût.\nLinja a eu beaucoup de mal à freiner Silène dans sa frénésie contre Buster lorsqu\'il s\'est déclaré à Verveine, mais c\'est principalement elle qui l\'a temporisé.',
                description_en: 'Linja has a rather nuanced relationship with Silène. On one hand, she appreciates his candor and loyalty; on the other, he can be very harsh and virulent when something displeases him, rarely letting things unfold naturally for her taste.\nLinja had a hard time reining in Silène\'s frenzy against Buster when he confessed to Verveine, though she was the main one who managed to calm him down.',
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
                type: 'Figure maternelle',
                type_en: 'Mother figure',
                description: 'Linja est comme une deuxième mère pour Verveine et il lui est infiniment reconnaissant de l\'avoir recueilli et bien traité. Il a même reçu une éducation, une chose inespérée pour les demi-vivants comme lui.\nIl aime profondément Linja et est réceptif à ses conseils. Sa relation avec elle est teintée de respect et d\'admiration pour cette vieille dame qui s\'est battu toute sa vie pour que chacun ait une place.',
                description_en: 'Linja is like a second mother to Verveine, and he is endlessly grateful to her for taking him in and treating him well. He even received an education—something unheard of for half-living beings like him.\nHe loves Linja deeply and is receptive to her advice. His relationship with her is tinged with respect and admiration for this elderly woman who has fought her whole life so that everyone might have a place.',
                iconPath: 'assets/Verveine/Felin/Temere.png'
            },
            {
                authorId: 'linja',
                targetId: 'verveine',
                note: 10,
                type: 'Fils adoptif',
                type_en: 'Adopted son',
                description: 'Linja aime Verveine comme son enfant. Elle a toujours fait de son mieux pour l\'aider à surmonter les épreuves de la vie, pour lui montrer qu\'un meilleur avenir est possible.\nVerveine est souvent le premier à l\'aider dans ses tâches quotidiennes. Ils sont très attentifs l\'un à l\'autre.',
                description_en: 'Linja loves Verveine like her own child. She has always done her best to help him overcome life\'s hardships and show him that a brighter future is possible.\nVerveine is often the first to help her with her daily chores, and they are very attentive to one another.',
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
                type: 'Mentor',
                type_en: 'Mentor',
                description: 'Zorigaitza voit Linja comme une sorte de mentor. Ils se sont rencontrés pendant la révolution alors que Zorigaitza était encore jeune. Ils se côtoient encore de temps en temps, Linja étant le médecin privilégié de Zorigaitza. Zorigaitza a une grande confiance en elle. Ils partagent leurs idéaux pour un monde plus humain et équitable.',
                description_en: 'Zorigaitza views Linja as a sort of mentor. They met during the revolution when Zorigaitza was still young. They still see each other from time to time, as Linja is Zorigaitza\'s preferred doctor. Zorigaitza trusts her greatly, and they share ideals for a more humane and equitable world.',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
            {
                authorId: 'linja',
                targetId: 'zorigaitza',
                note: 7,
                type: 'Ami',
                type_en: 'Friend',
                description: 'Linja est ami avec Zorigaitza depuis leur rencontre il y a une vingtaine d\'années pendant la révolution. Ils partagent des idées et des valeurs similaires et Linja a vite développé une grande sympathie pour lui. L\'élection en tant que maire de Zorigaitza l\'a beaucoup réjouie. Si elle reste critique sur certains points, elle est globalement satisfaite de la politique de Zorigaitza.',
                description_en: 'Linja has been friends with Zorigaitza since they met about twenty years ago during the revolution. They share similar ideas and values, and Linja quickly grew very fond of him. Zorigaitza\'s election as mayor delighted her; while she remains critical on certain points, she is overall satisfied with his policies.',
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
                type: 'Protégée',
                type_en: 'Protégée',
                description: 'Médien tient beaucoup à Thoo, même si elle a pu lui rendre la vie difficile et se montrer irrespectueuse avec lui. Ils ne sont pas faits pour s\'entendre, mais les circonstances les ont poussés à cohabiter et à collaborer, et Médien s\'est attaché. Oui, parfois leurs discussions sont houleuses et ils ne se comprennent pas toujours, mais ils savent qu\'ils ont besoin l\'un de l\'autre. Leur relation est plus apaisée qu\'à une époque.',
                description_en: 'Médien cares deeply for Thoo, even though she has made his life difficult and acted disrespectfully toward him at times. They aren\'t naturally cut out to get along, but circumstances pushed them to live and work together, and Médien grew attached to her. Yes, their arguments can sometimes be heated and they don\'t always understand each other, but they know they need one another. Their relationship is much calmer than it used to be.',
                iconPath: 'assets/Medien/CraftmanOutfit/Seiqyu.png'
            },
            {
                authorId: 'thoo',
                targetId: 'medien',
                note: 8.5,
                type: 'Tuteur',
                type_en: 'Guardian',
                description: 'Médien a accueilli Thoo chez lui pendant plusieurs saisons, après l\'avoir sauvé de braconiers. Cette cohabitation s\'est vite avérée épuisante et difficile entre le vécu traumatisant de Thoo, sa méconnaissance de la vie humaine et ses remarques désobligeantes envers Médien. Ce dernier a préféré l\'envoyer à l\'orphelinat où l\'on pourrait mieux s\'occuper d\'elle. Cela lui a donné le sentiment d\'être abandonnée pendant un long moment et l\'a réellement détesté pour ça. Leur relation s\'est apaisé avec le temps et Médien veille encore sur Thoo aujourd’hui en tant que personnel de l\'orphelinat. Si Thoo est toujours incapable de comprendre comment il fait pour vivre depuis si longtemps au milieu des humains, il n’en reste pas moins une personne de confiance à ses yeux. Il est devenu une sorte de modèle, même si elle a bien conscience qu\'il a des limites.',
                description_en: 'Médien took Thoo into his home for several seasons after rescuing her from poachers. Living together quickly proved exhausting and difficult due to Thoo\'s traumatic past, her unfamiliarity with human life, and her disparaging remarks toward Médien. He eventually decided to send her to the orphanage where she could be better cared for, which left her feeling abandoned for a long time and made her genuinely hate him for it. Their relationship has mellowed over time, and Médien still watches over Thoo today as part of the orphanage staff. Although Thoo still cannot fathom how he has managed to live among humans for so long, he remains someone she trusts—a sort of role model, even if she is well aware of his flaws.',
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
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Médien et Verveine n\'échangent généralement pas beaucoup mais leur discussions sont confortables. Médien apprécie le calme apparent de Verveine, bien qu\'il devine parfois ses inquiétudes. Il essaie parfois de le rassurer par des petits mots gentils, sans trop en faire non plus.\nMédien se doute que Verveine et Buster sont en couple, mais reste silencieux sur le sujet.',
                description_en: 'Médien and Verveine generally don\'t talk much, yet their conversations feel comfortable. Médien appreciates Verveine\'s outward calm, though he sometimes senses his underlying worries and tries to reassure him with kind words without overdoing it.\nMédien suspects that Verveine and Buster are a couple, but keeps quiet about it.',
                iconPath: 'assets/Medien/newni2.png'
            },
            {
                authorId: 'verveine',
                targetId: 'medien',
                note: 7,
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Verveine apprécie Médien pour sa gentilesse. Sa présence lui est plutôt confortable bien que Verveine ne cherche pas sa compagnie non plus. Médien a parfois des comportements ou des réflexions que Verveine trouve étranges mais l\'herboriste ne dit généralement rien. Il garde ses remarques pour lui. Chacun ses secrets, pas vrai ?',
                description_en: 'Verveine appreciates Médien for his kindness. His presence feels fairly comfortable, even though Verveine doesn\'t actively seek out his company. Médien occasionally displays behaviors or makes remarks that Verveine finds strange, but the herbalist generally keeps his thoughts to himself. Everyone has their secrets, right?',
                iconPath: 'assets/Verveine/Felin/Temere.png'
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
                type: 'Ami',
                type_en: 'Friend',
                description: 'Médien s\'est tout d\'abord méfié de ce maire qui est entré dans sa vie subitement, peu après avoir sauvé Thoo des griffes de ses poursuivants. \nPetit à petit, il a appris à faire confiance à Zorigaitza, et aujourd\'hui, il apprécie passer du temps avec lui. Leurs soirées lecture et discussion sont fréquentes. Médien fait cependant toujours attention à ne pas plonger dans des sujets trop politques. Il ne veut absolument pas se retrouver impliqué dans les affaires de la mairie.\nOccassionnellemnt, Médien confie un peu de ce qu\'il sait sur l\'histoire de la ville au maire.',
                description_en: 'Médien was initially wary of this mayor who suddenly entered his life shortly after he rescued Thoo from her pursuers.\nLittle by little, he learned to trust Zorigaitza, and today he enjoys spending time with him. Their reading and discussion evenings are frequent, though Médien is always careful not to dive into overly political topics, wanting nothing to do with city hall affairs.\nOccasionally, Médien shares a bit of what he knows about the city\'s history with the mayor.',
                iconPath: 'assets/Medien/newni2.png'
            },
            {
                authorId: 'zorigaitza',
                targetId: 'medien',
                note: 10,
                type: 'Amour secret',
                type_en: 'Secret crush',
                description: 'Zorigaitza a une profonde admiration pour Médien et cet être millénaire qui a connu l\'évolution de la ville qu\'il aime tant. Malgré les demandes répétées de Médien pour qu\'il cesse de le considérer comme une sorte de divinité, le maire peine à se détacher de cette image.\nZorigaita voue une grande amitié pour Médien et il aimerait l\'entendre parler plus souvent de lui. À force de discuter avec lui, il a entrevu les blessures que l\'Histoire a laissé au protecteur et il a une empathie sincère pour lui, aussi maladroites puissent en être les manifestations.\nZorigaitza s\'est découvert récemment des sentiments amoureux pour Médien, bien que celui-ci ne serait probablement jamais prêt à l\'accepter. Ainsi, le maire profite autant qu\'il peut de la situation actuelle et essaie de ne pas trop y penser malgré sa nature tourmentée.\nZorigaitza se réfugie chez Médien dès qu\'il en a l\'occasion et ils passent régulièrement des soirées ensemble. Ils sont parfois rejoints par les amis de Médien : Roseri, Meli et Malus.',
                description_en: 'Zorigaitza holds a deep admiration for Médien and this millennial being who has witnessed the evolution of the city he loves so much. Despite Médien\'s repeated requests to stop treating him like some kind of deity, the mayor struggles to let go of that image.\nZorigaitza feels a profound friendship for Médien and wishes he would open up more often about himself. Through their conversations, he has glimpsed the scars that History has left on the protector and feels sincere empathy for him, however clumsy its expression may be.\nZorigaitza recently discovered romantic feelings for Médien, though he knows Médien would likely never be ready to accept them. Thus, the mayor makes the most of their current dynamic and tries not to dwell on it too much despite his tormented nature.\nZorigaitza takes refuge at Médien\'s place whenever he gets the chance, and they regularly spend evenings together, sometimes joined by Médien\'s friends: Roseri, Meli, and Malus.',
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
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Milo considère Mielle comme un enfant et ressent généralement leur différence de maturité dans leurs rares échanges. Milo n\'apprécie pas particulièrement Mielle, mais cela ne le rebute pas de passer un peu de temps avec non plus. Il déteste cependant quand Mielle commence à faire ses crises et à crier.',
                description_en: 'Milo views Mielle as a child and generally feels the gap in their maturity during their rare exchanges. Milo isn\'t particularly fond of Mielle, though he doesn\'t mind spending a little time together either. However, he hates it when Mielle throws tantrums and starts screaming.',
                iconPath: 'assets/Milo/Chat/barntaroo.png'
            },
            {
                authorId: 'mielle',
                targetId: 'milo',
                note: 7,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Mielle aime bien Milo, notamment pour ce qu\'il cuisine occassionnellement à l\'orphelinat ou ce qu\'il ramène de la boulangerie où il fait son apprentissage. Ol est particulièrement friand de biscuits et n\'hésitera pas à en quémander. Mielle a sinon peu d\'interactions avec Milo étant donné que celui-ci suit son apprentissage plutôt que de suivre les cours de l\'orphelinat. Les seuls moments où tous les deux sont susceptibles de se croiser sont en soirée ou au réfectoire.',
                description_en: 'Mielle likes Milo, especially for what they occasionally cook at the orphanage or bring back from the bakery where they are apprenticing. They are particularly fond of cookies and won\'t hesitate to beg for some. Otherwise, Mielle has few interactions with Milo since he is busy with his apprenticeship rather than attending orphanage classes; the only times they are likely to cross paths are in the evening or in the dining hall.',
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
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Thoo est parfois un peu moqueuse avec Mielle, même si elle ne veut pas lui nuire. Si elle voit que Mielle réagit mal, elle arrête. Thoo apprécie Mielle, son air stupide et son imagination débordante plus qu\'elle ne l\'admettra jamais. Mielle l\'amuse beaucoup, ce qui n\'est pas donné à tout le monde. En revanche, elle a tendance à ne pas lo prendre au sérieux et a manqué d\'empathie envers ol. Peut-être qu\'elle lo considère comme un animal de compagnie divertissant ?',
                description_en: 'Thoo can be a bit teasing with Mielle at times, though she means no harm and stops if she sees Mielle react poorly. Thoo appreciates Mielle, their goofy look, and their boundless imagination more than she would ever admit. Mielle amuses her greatly, which is no small feat. On the other hand, she tends not to take them seriously and lacks empathy toward them—perhaps she views them as an entertaining pet?',
                iconPath: 'assets/Thoo/17yo/newni.png'
            },
            {
                authorId: 'mielle',
                targetId: 'thoo',
                note: 7,
                type: 'Amie',
                type_en: 'Friend',
                description: 'Mielle aime bien Thoo parce qu\'elle rigole à ses blagues, mais ol comprend parfois qu\'elle lo prend pour un idiot et se vexe. Sa relation avec elle est donc un peu comme la pluie et le beau temps. Ol tend malgré tout à l\'apprécier car peu de « grands » lui accorde autant d\'attention qu\'elle.\nMielle sait que Thoo est friande d\'histoire avec des dragons surpuissants qui dégomment tout le monde et lui en invente temps en temps.',
                description_en: 'Mielle likes Thoo because she laughs at their jokes, though they sometimes realize she takes them for an idiot and get offended. Their relationship is therefore a bit hit-or-miss. Still, they tend to like her because few of the "older kids" give them as much attention as she does.\nMielle knows Thoo loves stories about overpowered dragons wiping everyone out and makes some up for her from time to time.',
                iconPath: 'assets/Mielle/caiindyGuts.jpg'
            },
        ]
    },

    /* MIELLE - TURIN */
    {
        id: 'mielle-turin',
        characterIds: ['mielle', 'turin'],
        opinions: [
            {
                authorId: 'turin',
                targetId: 'mielle',
                note: 8,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Turin aime beaucoup observer Mielle. Elle lo trouve curieux et imprévisible. Cela stimule sa passion de scruter les gens pour comprendre leurs comportements. Elle ne se rend pas compte qu\'elle l\'oppresse parfois.\nTurin adore surprendre Mielle, se glisser dans son dos et lui fait « bouh ! ». Mielle est particulièrement peu attentif à ce qui l\'entoure donc l\'effet est souvent très réussi. Cela fait beaucoup rire Turin.',
                description_en: 'Turin really enjoys watching Mielle. She finds them curious and unpredictable. This fuels her passion for observing people in order to understand their behaviour. She doesn’t realise that she sometimes makes them feel uncomfortable.\nTurin loves to startle Mielle, sneaking up behind them and going ‘boo!’. Mielle pays very little attention to their surroundings, so the prank is often a great success. It makes Turin laugh a lot.',
                iconPath: 'assets/Turin/llamacore.png'
            },
            {
                authorId: 'mielle',
                targetId: 'turin',
                note: 3,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Mielle n\'aime pas Turin, elle lui fait peur. Ol la voit comme une espèce d\'ombre insaisissable qui rit de ses frayeurs. Ol se sent souvent mal à l\'aise, comme une proie, quand elle l\'observe. Ol cherche l\'attention, mais pas ce genre d\'attention.\nMielle évite Turin autant que possible et n\'est pas rassuré quand elle est dans les environs. Ol a l\'impression que si ol détourne le regard, elle sera dans son dos la seconde d\'après.',
                description_en: 'Mielle doesn’t like Turin; she frightens them. They see it as a sort of elusive shadow that laughs at their fears. They often feel uncomfortable, like prey, when she watches them. They crave attention, but not that sort of attention.\nMielle avoids Turin as much as possible and doesn’t feel at ease when she’s around. They feel that if they look away, Turin will be right behind them the very next second.',
                iconPath: 'assets/Mielle/caiindyGuts.jpg'
            },
        ]
    },

    /* MIELLE - TXIKI */
    {
        id: 'mielle-txiki',
        characterIds: ['mielle', 'txiki'],
        opinions: [
            {
                authorId: 'txiki',
                targetId: 'mielle',
                note: 4,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Txiki n\'aime pas beaucoup Mielle. Sa façon de chercher l\'attention a tout prix sans prendre en considération les autres l\'agace. Txiki essaie donc ne pas interagir avec Mielle et n\'est pas très à l\'aise quand ol vient le voir. Sa gentilesse l\'empêche de l\'envoyer bouler purement et simplement donc Txiki aura plutôt tendance à lui suggérer d\'aller voir quelqu\'un d\'autre.\nTxiki déteste quand Mielle lui coupe la parole.',
                description_en: 'Txiki isn’t very keen on Mielle. The way she seeks attention at all costs, without a thought for others, really gets on his nerves. So Txiki tries not to interact with Mielle and feels rather uncomfortable when they come to see him. His kindness prevents him from simply telling them to get lost, so Txiki tends instead to suggest that they go and see someone else.\nTxiki hates it when Mielle cuts him off.',
                iconPath: 'assets/Txiki/Humain/Easy.png'
            },
            {
                authorId: 'mielle',
                targetId: 'txiki',
                note: 6,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Mielle apprécie Txiki, ol le trouve gentil. Ol aime bien lui raconter ses histoires. Mielle peut aller chercher sa compagnie pour cette raison. Mielle trouve également que la forme de hippalectryon de Txiki très cool et peut lui faire des compliments dessus. Ol rêve de monter sur son dos et de s\'envoler.\nMielle a tendance à ne pas attendre que Txiki termine ses phrases et lui coupe régulièrement la parole.',
                description_en: 'Mielle likes Txiki; she thinks he’s nice. She enjoys telling him her stories. Mielle might seek him out for that reason. Mielle also thinks Txiki’s Hippalectryon form is really cool and often compliments him on it. She dreams of climbing onto his back and flying away.\nMielle tends not to wait for Txiki to finish his sentences and regularly cuts him off.',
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
                type: 'Amie',
                type_en: 'Friend',
                description: 'Milo est ami avec Thoo. Il l\'apprécie même si elle se montre parfois fatiguante, notamment en duo avec Azken. Il voit bien qu\'elle est un peu instable et qu\'elle a grandi avec une éducation un peu particulière alors il fait de son mieux pour l\'aider. Il n\'aime pas quand elle part au quart de tour.',
                description_en: 'Milo is friends with Thoo. He likes her even though she can be exhausting at times, especially when paired up with Azken. He can tell she is a bit unstable and grew up with a rather unusual upbringing, so he does his best to help her, though he dislikes it when she flies off the handle.',
                iconPath: 'assets/Milo/Chat/barntaroo.png'
            },
            {
                authorId: 'thoo',
                targetId: 'milo',
                note: 7,
                type: 'Ami',
                type_en: 'Friend',
                description: 'Thoo apprécie Milo, ils font partis du même groupe d\'amis. Parfois, elle le trouve un peu pénible car il s\'alarme du moindre mot plus haut que les autres. Milo apaise régulièrement les tensions entre Thoo et Azken. \nIl est naïf et faible aux yeux de Thoo, alors elle ressent parfois le besoin de le ménager ou de l\'aider. Cela lui est déjà arrivé de se confier à lui sur des petits désagréments. Elle a une certaine confiance en lui. ',
                description_en: 'Thoo likes Milo; they belong to the same group of friends. Sometimes she finds him a bit annoying because he gets alarmed at the slightest raised voice, though Milo regularly eases tensions between Thoo and Azken.\nIn Thoo\'s eyes, he is naive and weak, so she occasionally feels the need to go easy on him or help him out. She has even confided in him about minor grievances before and places a certain degree of trust in him.',
                iconPath: 'assets/Thoo/MadPixelle.gif'
            },
        ]
    },

    /* MILO - TURIN */
    {
        id: 'milo-turin',
        characterIds: ['milo', 'turin'],
        opinions: [
            {
                authorId: 'milo',
                targetId: 'turin',
                note: 6,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Milo considère Turin comme une personne étrange mais amicale. Elle l\'a parfois surpris mais il le prend comme un jeu et s\'en amuse. Tous les deux s\'entendent plutôt bien sans pour autant se considérer amis. Ils se retrouvent parfois avec d\'autres autour d\'un jeu de société.',
                description_en: 'Milo sees Turin as a strange but friendly person. She has sometimes taken him by surprise, but he treats it as a game and finds it amusing. The two of them get on quite well, without necessarily considering themselves friends. They sometimes get together with others to play a board game.',
                iconPath: 'assets/Milo/Chat/barntaroo.png'
            },
            {
                authorId: 'turin',
                targetId: 'milo',
                note: 6,
                type: 'Camarade',
                type_en: 'Peer',
                description: 'Turin apprécie Milo mais elle s\'intéresse assez peu à lui en tant que sujet de ses observations. Il est trop prévisible à son goût et elle sait que si elle le taquine trop, Azur finirait par lui tomber dessus malgré son départ de l\'orphelinat.\nTurin n\'est généralement pas loin quand Milo partage des biscuits avec les autres.',
                description_en: 'Turin likes Milo, but she isn’t particularly interested in him as a subject of her observations. He’s too predictable for her liking, and she knows that if she teases him too much, Azur would eventually give him a telling-off, even though he’s left the orphanage.\nTurin is usually nearby when Milo shares biscuits with the others.',
                iconPath: 'assets/Turin/llamacore.png'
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
                type: 'Amie',
                type_en: 'Friend',
                description: 'Pigné a été attiré par ce petit quelque chose de draconique qu\'il a tout de suite ressenti chez Thoo. Il s\'entend bien avec elle et ils passent beaucoup de temps ensemble.',
                description_en: 'Pigné was drawn to that faint draconic quality he immediately sensed in Thoo. He gets along well with her, and they spend a lot of time together.',
                iconPath: 'assets/Pigne/newni12.png'
            },
            {
                authorId: 'thoo',
                targetId: 'pigne',
                note: 9,
                type: 'Meilleur ami',
                type_en: 'Best friend',
                description: 'Thoo adore Pigné ! Ils jouent souvent ensemble et sont très proches. Il n\'est pas rare que Thoo se réfugie auprès de Pigné lorsqu\'elle est contrariée ou énervée. Pigné est son plus gros soutien émotionnel depuis que Thoo vit à l\'orphelinat.',
                description_en: 'Thoo adores Pigné! They play together often and are very close. It is not uncommon for Thoo to seek refuge with Pigné whenever she is upset or angry. Pigné has been her biggest emotional support since she started living at the orphanage.',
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
                type: 'Protégé',
                type_en: 'Protégé',
                description: 'Silène considère Verveine comme son protégé et il est prêt à le suivre jusqu\'à l\'autre bout du monde. Il est toujours le premier à s\'enquérir de son état et est capable de se montrer invasif. Pour autant, il essaie de ne pas trop couver Verveine. Difficile de savoir d\'où lui vient son attachement, même pour le concerné. Ils se sont rencontrés en voyage et Silène a tenu à rester auprès de l\'adolescent pour le protéger de ceux qui pourraient lui faire du mal.\nIl est particulièrement peu enjoué de la relation entre Buster et Verveine et le fait signifier régulièrement, bien qu\'il se soit calmé de ce côté (il fût un temps où il était infernal).',
                description_en: 'Silène considers Verveine his protégé and is ready to follow him to the ends of the earth. He is always the first to check up on him and can be somewhat overbearing, though he tries not to smother Verveine too much. Even Silène himself would struggle to explain where his attachment comes from; they met while traveling, and Silène insisted on staying by the teenager\'s side to protect him from anyone who might harm him.\nHe is particularly unenthusiastic about the relationship between Buster and Verveine and makes it known regularly, though he has calmed down on that front compared to when he used to be insufferable.',
                iconPath: 'assets/Silene/Calia.png'
            },
            {
                authorId: 'verveine',
                targetId: 'silene',
                note: 9.5,
                type: 'Meilleur ami',
                type_en: 'Best friend',
                description: 'Silène est le meilleur ami de Verveine. Il se tourne souvent vers lui dans les moments difficiles, et c\'est avec lui qu\'il est le plus loquace. Silène est son confident et il le trouve de bons conseils. Verveine apprécie le côté grincheux et acerbe de Silène car lui-même est incapable de s\'exprimer comme lui, Silène se défoule parfois un peu pour lui.\nSilène l\'accompagne généralement dans ses sorties en ville et veille sur lui.',
                description_en: 'Silène is Verveine\'s best friend. He often turns to him during hard times, and Silène is the person with whom he is most talkative. Silène is his confidant, and Verveine finds his advice sound. Verveine appreciates Silène\'s grumpy and sharp-tongued nature because he himself is unable to express himself that way—Silène occasionally vents on his behalf.\nSilène usually accompanies him on his outings into town and watches over him.',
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
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Verveine évite généralement les conversations avec Zorigaitza, il laisse Buster faire. Leurs échanges sont limités et professionnels. Comme Zorigaitza est une figure d\'autorité, il tend à s\'en méfier, lui-même étant à peine considéré comme un être vivant par la société. ',
                description_en: 'Verveine generally avoids conversations with Zorigaitza, leaving it to Buster. Their exchanges are brief and strictly professional. Since Zorigaitza is an authority figure, Verveine tends to be wary of him, being barely considered a living being by society himself.',
                iconPath: 'assets/Verveine/Felin/Temere.png'
            },
            {
                authorId: 'zorigaitza',
                targetId: 'verveine',
                note: 5,
                type: 'Connaissance',
                type_en: 'Acquaintance',
                description: 'Zorigaitza a vu Verveine a de nombreuses reprises à l\'herboristerie mais ils n\'ont quasiment jamais parlé. Verveine est du genre discret et taciturne. Zorigaitza ne sait pas trop quoi penser de lui tellement il est effacé en sa présence. ',
                description_en: 'Zorigaitza has seen Verveine many times at the herbalist shop, yet they have hardly ever spoken. Verveine is the quiet and taciturn type, and Zorigaitza isn\'t quite sure what to make of him given how reserved he is in his presence.',
                iconPath: 'assets/Zorigaitza/Chose_Crevette.png'
            },
        ]
    }
];