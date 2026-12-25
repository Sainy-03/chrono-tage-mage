"use strict";
/* ================= Cours par sous-test =================
   Rédigés pour ce site. Les thèmes suivent le sommaire de la Bible du TAGE MAGE
   et la liste des chapitres publics de Mister TAGE MAGE ; aucun texte n'en est repris.
   Blocs : p (paragraphe), ul (liste), ol (étapes numérotées), tb (tableau : th + lignes),
   pi (pièges), ex (exemple guidé pas à pas), go (s'entraîner). */
var COURS={
0:{t:"Méthode générale",s:[
 {h:"Le format de l’épreuve",b:[
  {p:"Six sous-tests de 15 questions, 20 minutes chacun : 90 questions en 2 heures, sans calculatrice. Le score est sur 600."},
  {p:"Ce site compte 20/3 points par bonne réponse, sans pénalité pour une réponse fausse (règle relevée pour les sessions depuis 2025). **Vérifie le règlement en vigueur sur tagemage.fr avant le jour J.**"},
  {ul:["Une case vide rapporte toujours 0 : coche toujours quelque chose.","Une moyenne de 80 secondes par question, mais les questions faciles doivent passer en 30 à 45 secondes pour financer les longues.","500 points correspondent à environ 75 bonnes réponses sur 90 dans ce modèle."]}]},
 {h:"Gérer le temps dans un sous-test",b:[
  {ol:["Premier passage : réponds à tout ce qui se résout en moins de 60 secondes.","Une question bloque après 60 à 90 secondes ? Coche la réponse la plus probable, note son numéro, passe.","Second passage avec le temps restant, sur les questions notées.","À 30 secondes de la fin, toutes les cases doivent être cochées."]},
  {pi:["S’acharner sur une question : elle coûte le temps de deux faciles.","Relire tout le sous-test au lieu de revenir sur les questions notées.","Changer une réponse sans raison précise : le premier choix réfléchi est souvent le bon."]}]},
 {h:"S’entraîner pour progresser",b:[
  {ul:["Un test blanc complet deux fois par semaine, dans les conditions réelles (le calendrier de l’Accueil les place pour toi).","Après chaque test : corrige tout, y compris les questions justes mais lentes.","Chaque erreur va dans le cahier : tu la revois le lendemain, puis à 3, 7 et 21 jours.","Chaque jour, 10 minutes de séries courtes sur ton type de question le plus coûteux (page Score)."]},
  {go:[["mtm","/preparation/plannings-types","Plannings types (Mister)"],["mtm","/preparation/erreurs-classiques","Erreurs classiques (Mister)"]]}]},
 {h:"Stress, veille et jour J",b:[
  {ul:["Respiration lente : inspire 4 secondes, expire 4 secondes, trois fois. À faire entre deux sous-tests.","La veille : pas de nouveau chapitre, un relu du formulaire, du cahier d’erreurs, et une vraie nuit.","Prépare la veille ce que ta convocation demande (pièce d’identité, convocation) : vérifie la liste exacte sur la convocation.","Arrive en avance : le stress du retard coûte plus cher qu’une heure de révision."]},
  {go:[["mtm","/preparation/gestion-du-stress","Gestion du stress (Mister)"]]}]}
]},
1:{t:"Compréhension de textes",s:[
 {h:"Ce que l’épreuve teste",b:[
  {p:"Comprendre la thèse d’un texte, séparer ce qu’il dit de ce qu’il laisse entendre, reconnaître la position de l’auteur et suivre son argumentation. 15 questions en 20 minutes ; selon les prépas, en général trois textes de 300 à 400 mots."},
  {p:"Budget indicatif : environ 6 min 40 par texte, soit 2 à 3 minutes de lecture puis 45 secondes par question."}]},
 {h:"Les cinq familles de questions",b:[
  {tb:{th:["Famille","Ce qu’on te demande","Comment répondre"],r:[
   ["Idée principale","La thèse, un titre, un résumé","La réponse couvre tout le texte, pas un seul paragraphe"],
   ["Information précise","Ce que dit une phrase","Retrouve la phrase : la bonne réponse la reformule"],
   ["Inférence","Ce qu’on peut en déduire","La conclusion la plus prudente qui découle forcément du texte"],
   ["Position de l’auteur","Opinion, ton, fait ou opinion","Repère les mots qui jugent : adjectifs, adverbes, « hélas », « à tort »"],
   ["Rôle d’un passage","À quoi sert un exemple, un paragraphe","Demande-toi ce que le passage prouve, nuance ou annonce"]]}}]},
 {h:"Lire en trois temps",b:[
  {ol:["**Avant** : survole les questions (20 secondes) et repère leurs mots-clés ; lis le titre et la première phrase.","**Pendant** : repère la thèse, les connecteurs qui tournent (mais, pourtant, en réalité) et les paroles rapportées (selon, d’après) ; résume chaque paragraphe en quelques mots.","**Après** : formule la thèse en une phrase avant de regarder les réponses."]}]},
 {h:"Les pièges à reconnaître",b:[
  {pi:["Les extrêmes : « toujours », « tous », « seul », « jamais ».","La réponse vraie, mais qui ne répond pas à la question posée.","La réponse vraie pour un seul paragraphe, proposée pour l’idée générale.","La cause et la conséquence inversées.","La parole d’un autre attribuée à l’auteur.","L’exemple pris pour la thèse.","Le glissement de degré : « peut » devient « doit », « certains » devient « la plupart ».","Ta propre opinion ou tes connaissances : seul le texte compte."]},
  {go:[["tech","c-extremes"],["tech","c-doigt"],["tech","c-qui"]]}]},
 {h:"Exemple guidé",b:[
  {ex:{q:"Texte : « Les villes moyennes attirent de nouveaux habitants depuis quelques années. Le télétravail y est pour beaucoup, mais les loyers plus bas jouent aussi. Pourtant, faute de services, certains repartent au bout de deux ans. »\nQuestion : que peut-on déduire du texte ?",s:["Type de question : inférence. On cherche la conclusion la plus prudente.","« Pourtant » annonce la nuance clé : l’attrait ne dure pas pour tout le monde.","« Toutes les villes moyennes perdent leurs nouveaux habitants » : extrême, éliminé.","« Le télétravail est la seule raison de leur arrivée » : « y est pour beaucoup » ne veut pas dire « seule », éliminé."],a:"L’attrait des villes moyennes ne garantit pas que les nouveaux venus restent."}}]},
 {h:"S’entraîner",b:[
  {go:[["mtm","/sous-epreuves/comprehension-de-textes","Cours Compréhension (Mister)"],["mtm","/entrainement/tests-blancs?section=CT","Tests blancs, section CT (Mister)"]]}]}
]},
2:{t:"Calcul",s:[
 {h:"L’épreuve",b:[
  {p:"15 questions en 20 minutes, sans calculatrice : 80 secondes en moyenne. Les questions courtes doivent passer vite pour garder du temps sur les problèmes longs."},
  {ol:["Lis d’abord la dernière phrase : que cherche-t-on, dans quelle unité ?","Estime l’ordre de grandeur et élimine les choix impossibles.","Calcule le minimum, ou teste les réponses.","Après 90 secondes sans piste : coche, note, passe."]}]},
 {h:"Les automatismes",b:[
  {ul:["Tables jusqu’à 20, carrés jusqu’à 25², cubes jusqu’à 12³.","Puissances de 2 jusqu’à 2¹⁰ = 1 024.","Fractions et pourcentages : 1/3 ≈ 33,3 %, 1/6 ≈ 16,7 %, 1/7 ≈ 14,3 %, 1/8 = 12,5 %, 1/9 ≈ 11,1 %, 3/8 = 37,5 %, 5/8 = 62,5 %, 7/8 = 87,5 %.","Racines : √2 ≈ 1,41 ; √3 ≈ 1,73 ; √5 ≈ 2,24. Et π ≈ 3,14."]},
  {go:[["mm","tables"],["mm","x25"],["mm","x9"],["mm","id"],["mm","arrondi"]]}]},
 {h:"Pourcentages et évolutions",b:[
  {ul:["Hausse de t % : × (1 + t/100) ; baisse : × (1 − t/100).","Les évolutions successives se multiplient : +20 % puis −20 % = × 0,96, soit −4 %.","Retrouver la valeur de départ : diviser par le coefficient (÷ 1,25 = × 0,8).","Points et pourcentages : de 10 % à 12 %, c’est +2 points mais +20 %."]},
  {pi:["Calculer un pourcentage sur la mauvaise base (prix d’achat ou de vente ?).","Additionner des pourcentages successifs.","Retirer 20 % d’un prix final pour retrouver un prix de départ augmenté de 20 %."]},
  {go:[["mm","p10"],["mm","frac"],["mm","cm"]]}]},
 {h:"Proportions, vitesses et débits",b:[
  {ul:["Rapport 3 : 5 → 8 parts : trouve la valeur d’une part.","Grandeurs inversement proportionnelles : ouvriers × jours reste constant.","D = V × T ; km/h → m/s : × 5 ÷ 18.","Vitesse moyenne = distance totale ÷ temps total, jamais la moyenne des vitesses.","Débits : ils s’additionnent ; deux durées a et b ensemble : ab ÷ (a + b)."]},
  {go:[["mm","conv"],["mm","unites"],["tech","rappr"],["tech","harmo"]]}]},
 {h:"Moyennes",b:[
  {ul:["Somme = moyenne × effectif : c’est presque toujours la clé.","Ajouter une note pour monter la moyenne de d : la note vaut la nouvelle moyenne + d × l’ancien effectif.","Mélange : le résultat est entre les deux valeurs, plus près de celle qui pèse le plus.","Médiane : la valeur du milieu, une fois les données triées."]},
  {go:[["mm","ecart"]]}]},
 {h:"Équations",b:[
  {ul:["Somme S et différence D : le plus petit vaut (S − D) ÷ 2.","Système : additionne ou soustrais les équations pour éliminer une inconnue.","Second degré : Δ = b² − 4ac ; somme des solutions −b/a, produit c/a.","Âges : l’écart d’âge entre deux personnes ne change jamais."]},
  {go:[["mm","secdeg"],["tech","eq"],["tech","test"]]}]},
 {h:"Arithmétique",b:[
  {ul:["Parité : impair × impair = impair ; pair + impair = impair.","Nombres premiers jusqu’à 100 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.","PGCD × PPCM = a × b. Nombre de diviseurs : décompose, ajoute 1 à chaque exposant, multiplie.","Restes et chiffres des unités : ils reviennent en cycles."]},
  {go:[["mm","mult"],["mm","unite"],["tech","div"],["tech","cycle"]]}]},
 {h:"Géométrie",b:[
  {ul:["Triplets de Pythagore : 3-4-5, 5-12-13, 8-15-17 et leurs multiples.","Triangles semblables : longueurs × k, aires × k², volumes × k³.","Angles : 180° dans un triangle, (n − 2) × 180° dans un polygone à n côtés.","Disque inscrit dans un carré : environ 78,5 % de son aire."]},
  {go:[["tech","triplet"],["tech","echelle"],["tech","repere"]]}]},
 {h:"Dénombrement, probabilités, suites",b:[
  {ul:["Une case par choix, en commençant par la plus contrainte.","Avec ordre : n × (n − 1) × … ; sans ordre : on divise par le nombre d’ordres possibles.","« Au moins un » = 1 − « aucun ».","Poignées de main : n(n − 1) ÷ 2.","Suite arithmétique : de u3 à u7, il y a 4 écarts."]},
  {go:[["mm","renc"],["tech","cases"],["tech","compl"],["tech","gauss"]]}]},
 {h:"Exemple guidé",b:[
  {ex:{q:"Un article augmente de 25 %, puis baisse de 20 %. Évolution globale ?",s:["Coefficients en fractions : 1,25 = 5/4 et 0,8 = 4/5.","5/4 × 4/5 = 1.","Le prix revient exactement à sa valeur de départ."],a:"0 % (et non +5 %)"}},
  {go:[["mtm","/sous-epreuves/calcul","Cours Calcul (Mister)"],["mtm","/entrainement/calcul","Calcul ciblé (Mister)"]]}]}
]},
3:{t:"Raisonnement et argumentation",s:[
 {h:"Deux familles de questions",b:[
  {tb:{th:["Famille","Exemples"],r:[["Raisonnement","Déduction (si… alors), ensembles et syllogismes, ordonnancement, menteurs"],["Argumentation","Affaiblir, renforcer, hypothèse implicite, conclusion, faille, raisonnement analogue"]]}},
  {p:"Les deux demandent la même discipline : ne rien ajouter à l’énoncé, et distinguer ce qui est certain de ce qui est seulement possible."}]},
 {h:"Les trois principes de base",b:[
  {ul:["**Identité** : une chose est ce qu’elle est.","**Non-contradiction** : une affirmation ne peut pas être vraie et fausse à la fois.","**Tiers exclu** : une affirmation est vraie ou fausse, il n’y a pas de troisième cas."]},
  {p:"Les questions de menteurs reposent entièrement sur les deux derniers : deux affirmations qui se contredisent ne peuvent pas être vraies ensemble."}]},
 {h:"Si… alors",b:[
  {tb:{th:["Forme","Exemple","Valeur"],r:[
   ["Énoncé : si A, alors B","S’il pleut, le match est annulé","Donné"],
   ["Contraposée : si non B, alors non A","Si le match n’est pas annulé, il ne pleut pas","Toujours vraie"],
   ["Réciproque : si B, alors A","Si le match est annulé, il pleut","Pas garantie"],
   ["Inverse : si non A, alors non B","S’il ne pleut pas, le match a lieu","Pas garantie"],
   ["Négation : A et non B","Il pleut et le match n’est pas annulé","Contredit l’énoncé"]]}},
  {pi:["Prendre la réciproque pour vraie : c’est le piège numéro un.","Nier « si A, alors B » par « si A, alors non B » : la vraie négation est « A et non B »."]},
  {go:[["mm","neg"],["tech","r-squel"]]}]},
 {h:"Nier correctement",b:[
  {tb:{th:["Affirmation","Sa négation"],r:[
   ["Tous les A sont B","Au moins un A n’est pas B"],
   ["Aucun A n’est B","Au moins un A est B"],
   ["Certains A sont B","Aucun A n’est B"],
   ["A et B","Non A ou non B"],
   ["A ou B","Non A et non B"],
   ["Toujours","Au moins une fois, non"]]}},
  {pi:["Nier « tous sont B » par « aucun n’est B » : un seul contre-exemple suffit."]},
  {go:[["mm","neg"]]}]},
 {h:"Condition nécessaire ou suffisante",b:[
  {ul:["**A suffit pour B** : si A, alors B.","**A est nécessaire pour B** : sans A, pas de B, donc si B, alors A.","**A seulement si B** : si A, alors B (B est nécessaire).","**A si et seulement si B** : les deux sens à la fois."]},
  {p:"Exemple : être inscrit est nécessaire pour passer l’examen ; ce n’est pas suffisant pour le réussir."}]},
 {h:"Corrélation n’est pas causalité",b:[
  {p:"Deux choses qui varient ensemble n’ont pas forcément de lien de cause. Avant d’accepter « X cause Y », cherche les quatre autres explications :"},
  {ul:["Le hasard (trop peu de cas).","Une cause commune aux deux.","La causalité inverse : Y cause X.","Un biais de sélection : on n’a regardé qu’un groupe particulier."]},
  {p:"Exemple : « les villes qui ont le plus de policiers ont le plus de délits ». Causalité inverse probable : on envoie des policiers là où il y a des délits."},
  {go:[["tech","r-lien"]]}]},
 {h:"Les erreurs de raisonnement",b:[
  {tb:{th:["Erreur","Le principe","Exemple"],r:[
   ["Généralisation hâtive","Conclure sur tous à partir de quelques cas","« Deux amis ont raté ce test, il est impossible. »"],
   ["Fausse alternative","Réduire le choix à deux options","« Soit on interdit la voiture, soit la ville étouffe. »"],
   ["Pente glissante","Enchaîner des conséquences sans preuve","« Une exception, et plus personne ne respectera la règle. »"],
   ["Attaque personnelle","Critiquer la personne, pas l’argument","« Il n’a pas de diplôme, son idée est fausse. »"],
   ["Appel à l’autorité","Invoquer un nom hors de son domaine","« Un champion de tennis recommande ce placement. »"],
   ["Homme de paille","Déformer la thèse adverse","« Tu veux moins de devoirs ? Donc tu veux qu’on n’apprenne rien. »"],
   ["Après, donc à cause de","Prendre une succession pour une cause","« J’ai porté ce pull et on a gagné : il porte chance. »"],
   ["Raisonnement circulaire","La conclusion est déjà dans la prémisse","« Ce journal dit vrai, puisqu’il l’affirme. »"],
   ["Appel au nombre","« Tout le monde le fait »","« C’est le plus vendu, donc le meilleur. »"]]}}]},
 {h:"Méthode pour l’argumentation",b:[
  {ol:["Trouve la conclusion : « donc », « ainsi », « c’est pourquoi ».","Trouve les preuves : « car », « puisque », « en effet ».","Nomme le lien qui manque entre les deux.","Affaiblir : une autre cause ou un contre-exemple qui touche ce lien. Renforcer : écarter une autre cause. Hypothèse : test de la négation. Faille : nomme l’erreur. Conclusion : la plus modeste."]},
  {go:[["tech","r-lien"],["tech","r-neg"],["tech","r-modeste"]]}]},
 {h:"Méthode pour le raisonnement",b:[
  {ul:["Ordonnancement : des cases numérotées ; place d’abord ce qui est fixe, puis les blocs collés.","Ensembles : un diagramme à cercles.","Menteurs : repère deux affirmations incompatibles, puis teste ces deux cas.","Déduction : enchaîne les « si… alors » et leurs contraposées."]},
  {pi:["« La plupart » veut dire plus de la moitié, « certains » veut dire au moins un.","« Au plus 3 » inclut 0, 1, 2 et 3 ; « au moins 3 » inclut 3."]},
  {go:[["tech","r-schema"],["tech","r-contra"]]}]},
 {h:"Exemple guidé",b:[
  {ex:{q:"« Tous les cadres ont un badge. Paul a un badge. » Que peut-on conclure sur Paul ?",s:["Énoncé : si cadre, alors badge.","« Paul a un badge » : c’est le B de « si A, alors B ».","Conclure « Paul est cadre », c’est utiliser la réciproque, qui n’est pas garantie."],a:"Rien : Paul peut être cadre ou non."}},
  {go:[["mtm","/sous-epreuves/raisonnement-et-argumentation","Cours Raisonnement (Mister)"],["mtm","/raisonnement/erreurs-de-raisonnement","Erreurs de raisonnement (Mister)"]]}]}
]},
4:{t:"Conditions minimales",s:[
 {h:"Les cinq réponses",b:[
  {tb:{th:["Réponse","Signification"],r:[
   ["A","(1) seule suffit, (2) seule ne suffit pas"],
   ["B","(2) seule suffit, (1) seule ne suffit pas"],
   ["C","Aucune seule ne suffit, mais les deux ensemble suffisent"],
   ["D","Chacune suffit seule"],
   ["E","Même ensemble, elles ne suffisent pas"]]}},
  {p:"Tu ne cherches pas la valeur : tu cherches à savoir si l’information permet de la connaître."}]},
 {h:"Rien que l’énoncé",b:[
  {ul:["Un nombre peut être négatif, nul ou non entier, sauf si l’énoncé dit le contraire.","Deux lettres différentes peuvent avoir la même valeur.","Une figure n’est pas forcément à l’échelle.","« Nombre » ne veut pas dire « entier »."]}]},
 {h:"Question ouverte ou fermée",b:[
  {tb:{th:["Type","Exemple","Suffisant si…"],r:[
   ["Ouverte","Combien vaut x ?","une seule valeur est possible"],
   ["Fermée","x est-il pair ?","la réponse est toujours la même : toujours oui, ou toujours non"]]}},
  {p:"Un « non » certain est une réponse suffisante. C’est le piège le plus fréquent des questions fermées."},
  {go:[["tech","cm-ferme"]]}]},
 {h:"La méthode",b:[
  {ol:["Reformule : que faut-il savoir exactement ?","Teste (1) seule, en cachant (2).","Teste (2) seule, en oubliant (1).","Combine seulement si aucune ne suffit seule.","Arrête de calculer dès que tu sais si la valeur est unique."]},
  {go:[["tech","cm-ordre"],["tech","cm-exemples"]]}]},
 {h:"Les pièges classiques",b:[
  {pi:["x² = 16 donne deux valeurs, 4 et −4.","Deux équations qui n’en font qu’une : 2x + 2y = 10 et x + y = 5.","Un pourcentage sans valeur de départ.","Une moyenne sans l’effectif.","Quand (2) répète (1) : la réponse est D ou E, jamais C.","Multiplier une inégalité par un nombre négatif inverse son sens."]}]},
 {h:"Exemple guidé",b:[
  {ex:{q:"Quelle est la valeur de x ? (1) x² = 16 (2) x > 0",s:["(1) seule : x = 4 ou x = −4, deux valeurs. Insuffisant.","(2) seule : x positif, aucune valeur précise. Insuffisant.","Ensemble : la seule valeur positive est 4. Suffisant."],a:"C"}},
  {go:[["mtm","/sous-epreuves/conditions-minimales","Cours Conditions minimales (Mister)"]]}]}
]},
5:{t:"Expression",s:[
 {h:"Les types de questions",b:[
  {ul:["Grammaire, conjugaison, accords.","Homophones et orthographe.","Mot juste : paronymes et impropriétés.","Pléonasmes.","Reformulation et synonymes.","Connecteurs logiques et cohérence du texte.","Expressions, proverbes, registres de langue."]},
  {ol:["Lis toute la phrase, pas seulement le trou.","Nomme la règle en jeu.","Teste chaque choix par remplacement.","Choisis la réponse la plus précise et la plus sobre ; méfie-toi de ce qui « sonne bien »."]}]},
 {h:"Les règles qui reviennent",b:[
  {ul:["Participe passé avec avoir : il s’accorde avec le COD seulement s’il est placé avant (« les lettres que j’ai écrites »).","Pronominaux : « elles se sont lavées », mais « elles se sont lavé les mains » (le COD est après).","« Si » + imparfait, puis conditionnel : « si j’avais le temps, je viendrais ». Jamais « si j’aurais ».","« Bien que » et « quoique » + subjonctif ; « après que » + indicatif.","« Quelles que soient tes raisons » : quel que s’accorde ; « quelque habiles qu’ils soient » : quelque devant un adjectif est invariable.","« Je leur parle » : leur devant un verbe ne prend jamais de s.","Se rappeler quelque chose ; se souvenir de quelque chose.","Pallier un problème, sans « à ».","« Dont » remplace un complément introduit par « de » : « le livre dont je parle ».","« Malgré que » est à éviter : écris « bien que ».","« Tout » devant un adjectif féminin qui commence par une consonne s’accorde : « toutes contentes », mais « tout étonnées »."]},
  {go:[["tech","e-cod"],["tech","e-remp"]]}]},
 {h:"Homophones",b:[
  {tb:{th:["Paire","Le test"],r:[
   ["a / à","Remplace par « avait » : si ça marche, c’est « a »"],
   ["ou / où","« ou bien » marche : « ou »"],
   ["ce / se","« se » devant un verbe pronominal ; « ce » = cela, ou devant un nom"],
   ["ces / ses","« ses » = les siens ; « ces » = ceux-là"],
   ["quand / quant / qu’en","quand = lorsque ; quant à = en ce qui concerne ; qu’en = que + en"],
   ["censé / sensé","censé = supposé ; sensé = qui a du bon sens"],
   ["voire / voir","voire = et même"],
   ["quoique / quoi que","quoique = bien que ; quoi que = quelle que soit la chose que"]]}}]},
 {h:"Le mot juste",b:[
  {tb:{th:["Paronyme","Sens","À ne pas confondre avec"],r:[
   ["éminent","remarquable","imminent : tout proche"],
   ["conjecture","hypothèse","conjoncture : situation du moment"],
   ["perpétrer","commettre (un crime)","perpétuer : faire durer"],
   ["prodige","merveille, génie","prodigue : qui dépense sans compter"],
   ["effraction","fait de forcer une entrée","infraction : violation d’une règle"],
   ["collision","choc","collusion : entente secrète"],
   ["acception","sens d’un mot","acceptation : fait d’accepter"],
   ["inclinaison","pente","inclination : penchant, goût"],
   ["émigrer","quitter son pays","immigrer : s’installer dans un pays"],
   ["évoquer","rappeler, mentionner","invoquer : appeler à l’aide, citer à l’appui"]]}},
  {p:"Pléonasmes à fuir : monter en haut, prévoir à l’avance, collaborer ensemble, s’entraider mutuellement, reculer en arrière, au jour d’aujourd’hui, panacée universelle."},
  {go:[["mm","vocab"],["tech","e-sens"]]}]},
 {h:"Connecteurs par relation",b:[
  {tb:{th:["Relation","Connecteurs"],r:[
   ["Cause","car, parce que, puisque, en effet, étant donné que"],
   ["Conséquence","donc, ainsi, par conséquent, c’est pourquoi, si bien que"],
   ["Opposition","mais, pourtant, cependant, néanmoins, toutefois, en revanche"],
   ["Concession","bien que, quoique, même si, certes… mais"],
   ["Addition","de plus, en outre, par ailleurs"],
   ["Illustration","par exemple, notamment, ainsi"],
   ["Conclusion","en somme, en définitive, finalement"]]}},
  {pi:["« En effet » explique ce qui précède : il n’oppose pas.","« Pourtant » demande une vraie opposition entre les deux idées."]},
  {go:[["tech","e-relation"],["mtm","/expression/connecteurs-logiques","Cours connecteurs (Mister)"]]}]},
 {h:"Registres et tons",b:[
  {tb:{th:["Soutenu","Courant","Familier"],r:[["une demeure","une maison","une baraque"],["dérober","voler","piquer"],["s’esclaffer","rire","se marrer"],["congédier","renvoyer","virer"]]}},
  {ul:["**Ironique** : dire le contraire de ce qu’on pense pour se moquer.","**Polémique** : attaquer une position avec vigueur.","**Didactique** : expliquer, enseigner.","**Lyrique** : exprimer des émotions personnelles."]},
  {go:[["mm","registres"],["mm","expr"]]}]},
 {h:"Exemple guidé",b:[
  {ex:{q:"« Les efforts qu’il a ___ ont fini par payer. » fourni · fournie · fournis · fournies · fournit",s:["Auxiliaire avoir : on cherche un COD placé avant le verbe.","Il a fourni quoi ? « qu’ », qui reprend « les efforts ».","Le COD est avant : accord au masculin pluriel."],a:"fournis"}},
  {go:[["mtm","/sous-epreuves/expression","Cours Expression (Mister)"],["mtm","/ressources/expression/500-mots-comprehension-lexicale","500 mots de vocabulaire (Mister)"]]}]}
]},
6:{t:"Logique",s:[
 {h:"Ce qu’on te demande",b:[
  {p:"Trouver la règle d’une suite (nombres, lettres, dominos, cartes, figures), ou l’intrus d’une série. 15 questions en 20 minutes, soit 80 secondes en moyenne."}]},
 {h:"La méthode pas à pas",b:[
  {ol:["Regarde l’allure : croissance rapide → produits ou puissances ; va-et-vient → deux suites mêlées.","Écris les écarts entre termes.","Si les écarts varient, écris les écarts des écarts.","Sinon, cherche les rapports (× 2, × 3).","Regarde un terme sur deux.","Cherche une opération entre voisins (somme des deux précédents).","Coupe les termes en morceaux (séparations).","Vérifie la règle sur tous les termes, pas seulement les trois premiers."]},
  {go:[["tech","l-ecarts"],["mm","sep"]]}]},
 {h:"Les repères à connaître",b:[
  {ul:["Carrés, cubes, puissances de 2, nombres premiers jusqu’à 100.","Suite de Fibonacci : 1, 1, 2, 3, 5, 8, 13, 21, 34.","Nombres triangulaires : 1, 3, 6, 10, 15, 21, 28.","Lettres : E = 5, J = 10, O = 15, T = 20, Y = 25.","Lettres symétriques : leurs rangs font 27 (A et Z, B et Y, M et N)."]},
  {go:[["mm","mult"],["tech","l-rangs"]]}]},
 {h:"Lettres et séries doubles",b:[
  {ul:["Convertis chaque lettre en rang, puis traite une suite de nombres.","Après Z, on repart à A (Z + 1 = A).","Séries doubles lettre-chiffre : deux règles indépendantes, une pour les lettres, une pour les nombres."]},
  {go:[["mm","lc"],["mtm","/entrainement/series-doubles","Séries doubles (Mister)"]]}]},
 {h:"Dominos, cartes, figures",b:[
  {ul:["Dominos : les deux moitiés évoluent séparément, de 0 à 6, et après 6 on repart à 0.","Cartes : la valeur et la couleur suivent chacune leur règle.","Figures : une propriété à la fois : nombre d’éléments, position, rotation (sens et angle), remplissage, forme. Les mouvements sont souvent réguliers (+45°, une case)."]},
  {go:[["tech","l-prop"]]}]},
 {h:"Patrons, cubes, empilements",b:[
  {ul:["Sur un patron, deux faces séparées par une autre dans une même rangée sont opposées : elles ne se voient jamais ensemble.","Le sens de rotation autour d’un coin distingue un cube de son image miroir.","Empilements : dessine la vue de dessus avec la hauteur de chaque pile, cubes cachés compris."]},
  {go:[["a3d"],["tech","l-opp"],["tech","l-dessus"]]}]},
 {h:"Les pièges",b:[
  {pi:["Une règle vérifiée sur trois termes seulement.","Oublier le cycle : dominos après 6, lettres après Z.","Chercher trop compliqué : vérifie d’abord les écarts simples.","Confondre la position d’un terme et sa valeur."]}]},
 {h:"Exemple guidé",b:[
  {ex:{q:"3, 6, 11, 18, 27, ?",s:["Écarts : 3, 5, 7, 9.","Les écarts augmentent de 2 : le suivant est 11.","27 + 11 = 38. Contrôle : chaque terme vaut n² + 2 (1 + 2, 4 + 2, 9 + 2…), et 36 + 2 = 38."],a:"38"}},
  {go:[["mtm","/sous-epreuves/logique","Cours Logique (Mister)"],["mtm","/entrainement/logique","Batteries de logique (Mister)"]]}]}
]}
};
