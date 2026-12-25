/* Recettes : pour chaque type, une question courte et les gestes à faire dans l’ordre.
   q = question, a = réponse, s = [[ce que tu fais, ce que ça donne ici], …]. Écrites par Claude, en français simple. */
(function(){
const P1="Le télétravail plaît aux salariés. Il évite les trajets et le bruit. Pourtant, il isole les plus jeunes, qui apprennent surtout en regardant leurs collègues. Mieux vaut donc l’alterner avec des jours au bureau.";
const ARG="Depuis que ce café a changé sa musique, ses ventes montent. La musique fait donc vendre.";
window.RC={
"c-idee":{q:P1+"\n\n**Quelle est l’idée principale ?**",a:"Le télétravail est utile s’il est mélangé avec des jours au bureau.",s:[
 ["Lis d’abord la première et la dernière phrase.","Première : « Le télétravail plaît ». Dernière : « Mieux vaut donc l’alterner »."],
 ["Cherche le mot qui tourne : pourtant, mais, en réalité, donc.","« Pourtant » annonce un problème. « Donc » annonce la conclusion."],
 ["Dis l’idée avec tes mots, en une petite phrase.","Le télétravail, oui, mais pas tous les jours."],
 ["Barre les réponses trop petites, trop fortes ou hors sujet.","« Il évite les trajets » : un détail. « Il faut l’interdire » : trop fort."]]},
"c-detail":{q:P1+"\n\n**Selon le texte, qui souffre le plus du télétravail ?**",a:"Les salariés débutants.",s:[
 ["Trouve le mot important de la question.","« Souffre » : je cherche une phrase qui parle d’un problème."],
 ["Retrouve la phrase dans le texte. Mets le doigt dessus.","« Il isole les plus jeunes. »"],
 ["Lis aussi la phrase d’avant et la suite.","Pourquoi ? Ils apprennent en regardant leurs collègues."],
 ["Prends la réponse qui dit pareil avec d’autres mots.","« Les plus jeunes » = « les salariés débutants ». Pas de phrase dans le texte = pas de réponse."]]},
"c-infer":{q:P1+"\n\n**Que peut-on déduire du texte ?**",a:"Un salarié expérimenté a moins besoin d’être au bureau pour apprendre.",s:[
 ["Trouve la phrase du texte qui parle du sujet de chaque réponse.","« Les plus jeunes apprennent en regardant leurs collègues. »"],
 ["Fais UN seul pas : si c’est vrai, qu’est-ce qui est forcément vrai aussi ?","Les jeunes en ont besoin pour apprendre. Les autres, moins."],
 ["Barre tout ce qui demande deux pas ou une info de l’extérieur.","« Les jeunes démissionnent plus » : le texte ne le dit pas."],
 ["Entre deux réponses, garde la plus prudente.","« Moins besoin » est prudent. « Jamais besoin » est trop fort."]]},
"c-auteur":{q:"Selon certains patrons, le télétravail tue la créativité. Les études sont moins sévères : elles ne montrent aucune baisse nette.\n\n**Qui pense que le télétravail tue la créativité ?**",a:"Certains patrons, pas l’auteur.",s:[
 ["Retrouve l’idée de la question dans le texte.","« Le télétravail tue la créativité. »"],
 ["Demande-toi : qui parle ? Cherche « selon », « d’après », « disent-ils ».","« Selon certains patrons » : l’auteur répète l’avis des autres."],
 ["Regarde la phrase juste après : l’auteur est d’accord ou pas ?","« Les études sont moins sévères » : il prend ses distances."],
 ["Un fait se vérifie. Une opinion juge.","« Aucune baisse nette » : un fait. « Tue » : une opinion."]]},
"c-vocab":{q:"« Son retour a défrayé la chronique : tous les journaux en ont parlé. »\n\n**Que veut dire « défrayer la chronique » ?**",a:"Faire beaucoup parler de soi.",s:[
 ["Relis la phrase entière, sans le mot difficile.","« Son retour a … : tous les journaux en ont parlé. »"],
 ["Cherche l’indice autour : une explication, un exemple, un contraire.","Les deux-points expliquent : « tous les journaux en ont parlé »."],
 ["Remplace par chaque réponse et relis à voix basse.","« Son retour a fait beaucoup parler » : ça marche."],
 ["Méfie-toi du sens habituel du mot.","« Défrayer » fait penser à l’argent (frais) : c’est le piège."]]},
"c-fonction":{q:P1+"\n\n**À quoi sert la phrase « Pourtant, il isole les plus jeunes » ?**",a:"À montrer une limite, après les avantages.",s:[
 ["Regarde le premier mot du passage.","« Pourtant » = opposition."],
 ["Résume ce qui est dit AVANT en deux mots.","Avant : les avantages."],
 ["Résume le passage en deux mots.","Le passage : un problème."],
 ["Dis le lien : exemple, objection, nuance, cause ou conclusion ?","Avantages, puis problème = une objection, une limite."]]},
"c-synth":{q:P1+"\n\n**Quel est le meilleur titre ?**",a:"Télétravail : un équilibre à trouver",s:[
 ["Trouve le sujet en un mot.","Le télétravail."],
 ["Trouve ce que l’auteur en dit.","Bien, mais à mélanger avec le bureau."],
 ["Barre les titres qui parlent d’une seule partie.","« Fini les trajets ! » : seulement le début."],
 ["Barre les titres trop forts.","« Le télétravail, un danger » : l’auteur ne dit pas ça."]]},

"pct":{q:"Un prix augmente de 20 %, puis baisse de 10 %. Quelle est l’évolution totale ?",a:"+ 8 %",s:[
 ["Change chaque pourcentage en multiplication.","+ 20 % → × 1,2. − 10 % → × 0,9."],
 ["« Puis » : on multiplie. On n’additionne jamais.","1,2 × 0,9 = 1,08."],
 ["Relis le résultat en pourcentage.","1,08 = 1 + 0,08 → + 8 %."],
 ["Si on te demande le prix de DÉPART, divise.","Un prix vaut 180 € après + 50 % : 180 ÷ 1,5 = 120 €. Pas 180 − 50 %."],
 ["Vérifie avec 100.","100 → 120 → 108. C’est bien + 8 %."]]},
"prop":{q:"Ana et Bob partagent 60 € dans le rapport 2 : 3. Combien reçoit Bob ?",a:"36 €",s:[
 ["Compte le nombre total de parts.","2 + 3 = 5 parts."],
 ["Trouve la valeur d’UNE part.","60 ÷ 5 = 12 €."],
 ["Multiplie par le nombre de parts demandé.","Bob a 3 parts : 3 × 12 = 36 €."],
 ["Pour une fraction en %, divise puis multiplie par 100.","3/8 = 0,375 → 37,5 %."],
 ["Vérifie que le total est bon.","Ana 24 + Bob 36 = 60 ✓"]]},
"vit":{q:"Aller à 40 km/h, retour à 60 km/h, même route. Quelle est la vitesse moyenne ?",a:"48 km/h",s:[
 ["Écris la seule formule utile : distance = vitesse × temps.","Vitesse moyenne = distance totale ÷ temps total."],
 ["Pas de distance ? Choisis-en une facile, qui se divise bien.","120 km : 120 ÷ 40 et 120 ÷ 60 tombent juste."],
 ["Calcule chaque temps.","Aller : 3 h. Retour : 2 h. Total : 5 h."],
 ["Divise le total par le total.","240 km ÷ 5 h = 48 km/h. Le piège était 50."],
 ["Deux véhicules ? Face à face : additionne les vitesses. Même sens : soustrais-les.","Face à face à 80 et 60 : ils se rapprochent de 140 km chaque heure."]]},
"deb":{q:"Ali peint un mur en 6 h, Bea en 3 h. Ensemble, combien de temps ?",a:"2 h",s:[
 ["Pour chacun : quelle part du travail en 1 heure ?","Ali : 1/6 du mur. Bea : 1/3 du mur."],
 ["Additionne les parts. Si quelqu’un vide ou défait, soustrais.","1/6 + 2/6 = 3/6 = la moitié du mur en 1 h."],
 ["Retourne la fraction : c’est le temps.","La moitié en 1 h → tout en 2 h."],
 ["Raccourci à deux : produit ÷ somme.","6 × 3 ÷ (6 + 3) = 18 ÷ 9 = 2 h."],
 ["Vérifie : ensemble, on va plus vite que le plus rapide.","2 h est plus petit que 3 h ✓"]]},
"moy":{q:"La moyenne de 6 notes est 12. On retire la note 7. Quelle est la nouvelle moyenne ?",a:"13",s:[
 ["Change la moyenne en total : moyenne × nombre de notes.","12 × 6 = 72 points."],
 ["Change le total : enlève ou ajoute la note.","72 − 7 = 65 points."],
 ["Compte combien de notes il reste.","6 − 1 = 5 notes."],
 ["Divise le nouveau total par le nouveau nombre.","65 ÷ 5 = 13."],
 ["Vérifie le sens.","On enlève une petite note : la moyenne monte. 13 > 12 ✓"]]},
"age":{q:"Un père a 4 fois l’âge de son fils. Dans 10 ans, il aura 2 fois son âge. Quel âge a le père ?",a:"20 ans",s:[
 ["Appelle x l’âge du plus jeune.","Fils : x. Père : 4x."],
 ["Avance dans le temps : ajoute les années aux DEUX.","Dans 10 ans : fils x + 10, père 4x + 10."],
 ["Écris la phrase en équation.","4x + 10 = 2 × (x + 10) = 2x + 20."],
 ["Résous.","2x = 10 → x = 5. Père : 4 × 5 = 20."],
 ["Vérifie, ou teste directement les réponses.","Dans 10 ans : 30 et 15. 30 = 2 × 15 ✓"]]},
"eqn":{q:"5x − 9 = 3x + 3. Que vaut x ?",a:"6",s:[
 ["Mets tous les x du même côté.","Enlève 3x des deux côtés : 2x − 9 = 3."],
 ["Mets les nombres de l’autre côté.","Ajoute 9 des deux côtés : 2x = 12."],
 ["Divise par le nombre devant x.","x = 12 ÷ 2 = 6."],
 ["Vérifie en remplaçant.","5 × 6 − 9 = 21 et 3 × 6 + 3 = 21 ✓"],
 ["Deux équations ? Essaie de les additionner ou de les soustraire.","x + y = 10 et x − y = 4 → 2x = 14 → x = 7."]]},
"pow":{q:"Combien vaut 2³ × 2⁵ ÷ 2⁴ ?",a:"16",s:[
 ["Mets tout avec la même base.","Ici tout est déjà en base 2. (4 = 2², 8 = 2³, 9 = 3².)"],
 ["Multiplier : additionne les exposants. Diviser : soustrais-les.","3 + 5 − 4 = 4."],
 ["Calcule seulement à la fin.","2⁴ = 16."],
 ["Une addition ? Tu ne peux PAS additionner les exposants.","2⁵ + 2⁵ = 2 × 2⁵ = 2⁶."],
 ["Un carré difficile ? Pars du carré d’à côté.","26² = 25² + 25 + 26 = 625 + 51 = 676."]]},
"geo":{q:"Un disque a une aire de 81π cm². Quel est son périmètre ?",a:"18π cm",s:[
 ["Dessine la figure et écris les nombres dessus.","Un cercle, un rayon r que je ne connais pas."],
 ["Écris la formule de ce qu’on te DONNE.","Aire = π × r² = 81π."],
 ["Trouve la longueur cachée (rayon, côté, hauteur).","r² = 81 → r = 9 cm."],
 ["Écris la formule de ce qu’on te DEMANDE.","Périmètre = 2 × π × r = 18π cm."],
 ["Vérifie l’unité, et cherche un triangle 3-4-5.","Périmètre en cm, aire en cm². Côtés 6 et 8 : hypoténuse 10."]]},
"denb":{q:"6 coureurs. Combien de podiums (or, argent, bronze) sont possibles ?",a:"120",s:[
 ["Dessine une case par choix à faire.","3 cases : or, argent, bronze."],
 ["Écris dans chaque case le nombre de choix restants.","6, puis 5, puis 4."],
 ["Multiplie les cases.","6 × 5 × 4 = 120."],
 ["Demande-toi : est-ce que l’ordre compte ?","Podium : oui, on garde 120. Une équipe de 3 : non, on divise par 3 × 2 × 1 = 6 → 20."],
 ["« Au moins un » ? Fais 1 − « aucun ».","2 lancers, au moins un pile : 1 − 1/4 = 3/4."]]},
"arith":{q:"Quel est le dernier chiffre de 2³⁰ ?",a:"4",s:[
 ["Dernier chiffre : écris les premiers et cherche le cycle.","2, 4, 8, 6, puis 2, 4, 8, 6… Le cycle a 4 nombres."],
 ["Divise l’exposant par la longueur du cycle. Garde le reste.","30 ÷ 4 = 7, reste 2."],
 ["Le reste donne la place dans le cycle. Reste 0 = le dernier.","2e place : 4."],
 ["PGCD ou PPCM : découpe en nombres premiers.","36 = 2² × 3², 60 = 2² × 3 × 5."],
 ["PGCD : ce qui est commun. PPCM : tout, avec le plus grand exposant.","PGCD = 2² × 3 = 12. PPCM = 2² × 3² × 5 = 180."]]},
"fin":{q:"2 000 € placés à 10 % par an, intérêts composés. Combien au bout de 2 ans ?",a:"2 420 €",s:[
 ["Lis le mot : « simples » ou « composés » ?","Composés : les intérêts gagnent aussi des intérêts."],
 ["Composés : multiplie une fois par année.","2 000 × 1,1 × 1,1."],
 ["Calcule année par année.","2 000 → 2 200 → 2 420 €."],
 ["Simples : ajoute chaque année la même somme.","200 € par an → 2 400 €."],
 ["Regarde si on veut le total ou seulement les intérêts.","Total : 2 420 €. Intérêts : 420 €."]]},
"suite":{q:"Combien vaut 4 + 8 + 12 + … + 40 ?",a:"220",s:[
 ["Trouve le saut entre deux termes.","+ 4 à chaque fois."],
 ["Compte les termes : (dernier − premier) ÷ saut + 1.","(40 − 4) ÷ 4 + 1 = 10 termes. N’oublie pas le + 1."],
 ["Fais la moyenne du premier et du dernier.","(4 + 40) ÷ 2 = 22."],
 ["Multiplie.","10 × 22 = 220."]]},

"cm-alg":{q:"Que vaut x + y ?\n(1) 2x + 2y = 10\n(2) x − y = 1",a:"(1) seule suffit : réponse A.",s:[
 ["Entoure ce qu’on demande. Pas besoin de x et y séparés.","On veut x + y, c’est tout."],
 ["Regarde (1) toute seule.","On divise par 2 : x + y = 5. Elle suffit ✓"],
 ["Oublie (1). Regarde (2) toute seule.","x − y = 1 : on peut avoir 3 et 2, ou 8 et 7. Pas assez ✗"],
 ["Ensemble ? Seulement si aucune ne suffit seule.","Inutile ici."],
 ["Piège : la même équation multipliée n’apporte rien.","x + y = 5 et 2x + 2y = 10 : c’est la même."]]},
"cm-ent":{q:"n est un entier positif. n est-il pair ?\n(1) n est un multiple de 4\n(2) n est un multiple de 3",a:"(1) seule suffit : réponse A.",s:[
 ["Question oui/non : il faut TOUJOURS oui, ou TOUJOURS non. Les deux suffisent.","« Toujours non » est aussi une vraie réponse."],
 ["Écris 3 nombres possibles avec (1).","4, 8, 12 : tous pairs. Toujours oui → suffit ✓"],
 ["Oublie (1). Écris 3 nombres possibles avec (2).","3, 6, 9 : impair, pair, impair. Parfois → ne suffit pas ✗"],
 ["Cherche le cas bizarre : 1, 2, un carré, un nombre premier.","Pour (2), le 3 casse tout de suite le « toujours »."],
 ["Ensemble ? Seulement si aucune ne suffit seule.","(1) suffit déjà : réponse A."]]},
"cm-geo":{q:"Quelle est l’aire de ce rectangle ?\n(1) Son périmètre est 18 cm\n(2) Sa longueur est le double de sa largeur",a:"Les deux ensemble : réponse C.",s:[
 ["Écris ce qu’il faut pour répondre.","Aire = longueur × largeur : il faut les deux."],
 ["Avec (1), essaie de dessiner deux figures différentes.","8 et 1, ou 7 et 2 : même périmètre, aires différentes ✗"],
 ["Avec (2) seule, pareil.","2 et 1, ou 4 et 2 : aires différentes ✗"],
 ["Mets-les ensemble.","2 × (2l + l) = 18 → l = 3, longueur 6, aire 18 ✓"],
 ["Rappel : un carré ou un disque est connu avec UNE seule mesure.","Le rayon suffit pour tout calculer dans un disque."]]},
"cm-pct":{q:"Combien de filles dans ce club ?\n(1) 40 % des membres sont des filles\n(2) Le club a 50 membres",a:"Les deux ensemble : réponse C.",s:[
 ["Regarde si on veut un NOMBRE ou un POURCENTAGE.","Un nombre de filles."],
 ["Un pourcentage seul ne donne jamais un nombre.","(1) : 40 % de quoi ? ✗"],
 ["Un total seul ne dit rien sur le groupe.","(2) : 50 membres, mais combien de filles ? ✗"],
 ["Ensemble, calcule.","40 % de 50 = 20 filles ✓"],
 ["Piège : deux phrases qui disent la même chose.","« 60 % de filles » et « 3 filles pour 2 garçons » : même info."]]},
"cm-stat":{q:"Quelle est la moyenne de ces 5 nombres ?\n(1) Leur somme est 60\n(2) Le plus grand est 20",a:"(1) seule suffit : réponse A.",s:[
 ["Écris la formule : moyenne = total ÷ nombre.","Je connais déjà le nombre : 5. Il manque le total."],
 ["(1) donne-t-elle ce qui manque ?","Total 60 → 60 ÷ 5 = 12 ✓"],
 ["(2) toute seule ?","Le plus grand ne donne pas les autres ✗"],
 ["Ne confonds pas moyenne et médiane.","La médiane est la valeur du milieu, pas la moyenne."],
 ["« Entiers », « tous différents », « positifs » : ces mots sont des indices.","Trois entiers positifs différents de somme 6 : forcément 1, 2 et 3."]]},
"cm-arith":{q:"n est un entier entre 10 et 30. Combien vaut n ?\n(1) n est un multiple de 7\n(2) n est un multiple de 4",a:"Les deux ensemble : réponse C.",s:[
 ["Fais la liste complète pour (1).","14, 21, 28 : trois possibilités ✗"],
 ["Fais la liste complète pour (2).","12, 16, 20, 24, 28 : cinq possibilités ✗"],
 ["Garde ce qui est dans les DEUX listes.","Seulement 28 ✓"],
 ["Une seule valeur = ça suffit. Deux ou plus = ça ne suffit pas.","28 est seul : réponse C."]]},
"cm-vit":{q:"Combien de temps dure ce trajet ?\n(1) Il fait 180 km\n(2) La vitesse moyenne est 90 km/h",a:"Les deux ensemble : réponse C.",s:[
 ["Écris la formule de ce qu’on demande.","Temps = distance ÷ vitesse."],
 ["Entoure ce qui manque.","Il manque la distance ET la vitesse."],
 ["Regarde ce que chaque phrase apporte.","(1) : la distance. (2) : la vitesse. Chacune une moitié ✗"],
 ["Ensemble : a-t-on tout ?","180 ÷ 90 = 2 h ✓"],
 ["Piège : parfois la distance s’annule.","Aller à 40, retour à 60 : on trouve 48 km/h sans la distance."]]},

"r-deduc":{q:"Si le colis part avant midi, il arrive demain. Le colis arrive demain. Que peut-on conclure ?",a:"Rien de certain.",s:[
 ["Écris la règle avec une flèche : si A → B.","Part avant midi → arrive demain."],
 ["Regarde le fait donné : c’est A ou B ? Vrai ou faux ?","« Arrive demain » : c’est B, et il est vrai."],
 ["Seulement deux cas marchent : A vrai donne B. B faux donne A faux.","Ici : B vrai. Ce n’est aucun des deux."],
 ["Dans les autres cas, réponds « rien de certain ».","Il est peut-être parti l’après-midi, en express."],
 ["Attention : « seulement si » retourne la flèche.","« Il vient seulement s’il fait beau » : il vient → il fait beau."]]},
"r-syllo":{q:"Tous les élèves de la section parlent espagnol. Sami parle espagnol. Que peut-on conclure ?",a:"Rien de certain.",s:[
 ["Dessine un cercle pour chaque groupe.","Un petit cercle « section » DANS un grand cercle « espagnol »."],
 ["Place la personne là où la phrase le dit, pas plus.","Sami est dans le grand cercle. Où exactement ? On ne sait pas."],
 ["Essaie de le mettre ailleurs. Si c’est possible, rien n’est sûr.","Dans le petit cercle ou en dehors : les deux sont possibles."],
 ["Les deux cas sûrs : dans le petit → dans le grand. Hors du grand → hors du petit.","Si Sami ne parlait PAS espagnol, il ne serait pas dans la section."],
 ["« Certains » veut dire « au moins un ». Jamais « tous ».","Certains A sont B ne dit rien sur une personne précise."]]},
"r-ordre":{q:"Léa est devant Tom. Zoé est devant Léa. Max est derrière Tom. Qui est troisième ?",a:"Tom",s:[
 ["Dessine une ligne : premier à gauche, dernier à droite.","1 – 2 – 3 – 4"],
 ["Écris chaque phrase en court.","Léa > Tom. Zoé > Léa. Tom > Max."],
 ["Colle les morceaux qui ont un nom en commun.","Zoé > Léa > Tom > Max."],
 ["Relis la question : on compte depuis quel côté ?","Troisième depuis la gauche : Tom."],
 ["S’il reste un choix, teste les deux cas.","Ici, l’ordre est unique."]]},
"r-menteur":{q:"Une seule personne a pris le gâteau. Une seule dit la vérité.\nAna : « C’est Bob. » Bob : « Ce n’est pas moi. » Léo : « Ce n’est pas moi. »\nQui a pris le gâteau ?",a:"Léo",s:[
 ["Lis combien de personnes disent vrai. C’est la clé.","Une seule vérité."],
 ["Fais un tableau : une ligne par coupable possible.","Ana ? Bob ? Léo ?"],
 ["Pour chaque coupable, écris vrai (V) ou faux (F) pour chaque phrase.","Ana coupable : F, V, V. Bob coupable : V, F, V. Léo coupable : F, V, F."],
 ["Garde la ligne qui a le bon nombre de V.","Léo : un seul V ✓"],
 ["Raccourci : deux phrases contraires = une vraie et une fausse.","Ana et Bob se contredisent : l’un des deux dit vrai, donc Léo ment."]]},
"r-affaiblir":{q:ARG+"\n\n**Qu’est-ce qui affaiblit ce raisonnement ?**",a:"Un bureau de 300 personnes vient d’ouvrir en face.",s:[
 ["Trouve la conclusion. Elle est souvent après « donc ».","La musique fait vendre."],
 ["Trouve la preuve.","Les ventes montent depuis la nouvelle musique."],
 ["Nomme le saut : qu’est-ce qui n’est pas prouvé ?","Que c’est la musique, et pas autre chose."],
 ["Cherche une AUTRE cause pour le même fait.","Plus de clients à cause du nouveau bureau."],
 ["Barre ce qui est neutre et ce qui aide l’argument.","« La musique est du jazz » : neutre, on s’en moque."]]},
"r-renforcer":{q:ARG+"\n\n**Qu’est-ce qui renforce ce raisonnement ?**",a:"Dans un café voisin qui n’a rien changé, les ventes sont restées stables.",s:[
 ["Trouve la conclusion et la preuve.","Conclusion : la musique fait vendre. Preuve : les ventes montent."],
 ["Demande-toi quel doute on pourrait avoir.","Peut-être que tous les cafés du quartier vendent plus."],
 ["Cherche la réponse qui enlève ce doute.","Le café voisin n’a pas changé : ce n’est pas le quartier."],
 ["Une comparaison avec un cas semblable est la meilleure preuve.","Même quartier, une seule différence : la musique."],
 ["Barre ce qui propose une autre cause.","« Les prix ont baissé » affaiblit."]]},
"r-hyp":{q:ARG+"\n\n**Sur quelle hypothèse cachée repose-t-il ?**",a:"Rien d’autre d’important n’a changé au même moment.",s:[
 ["Trouve la preuve et la conclusion.","Preuve : ventes en hausse. Conclusion : grâce à la musique."],
 ["Cherche ce que l’auteur suppose sans le dire.","Que la musique est la seule nouveauté."],
 ["Fais le test du contraire : dis la phrase à l’envers.","« Autre chose d’important a changé. »"],
 ["Si l’argument tombe, c’est la bonne réponse.","Si autre chose a changé, on ne sait plus si c’est la musique. Il tombe ✓"],
 ["Si l’argument tient encore, barre la réponse.","« La musique est chère » : à l’envers, l’argument tient. Mauvaise réponse."]]},
"r-concl":{q:"Tous les trains du soir sont en retard. Ce train est à l’heure. Que peut-on conclure ?",a:"Ce n’est pas un train du soir.",s:[
 ["Écris les faits en court, avec une flèche si possible.","Train du soir → en retard. Ce train : pas en retard."],
 ["Pour chaque réponse, demande : est-ce OBLIGÉ ?","« Pas un train du soir » : obligé, sinon il serait en retard."],
 ["Cherche une histoire où la réponse est fausse.","« C’est un train du matin » : faux si c’est un train de midi. À barrer."],
 ["Garde la réponse la plus prudente.","« Peut », « certains », « au moins un » gagnent souvent."],
 ["« Ne… que si » : la chose oblige la condition.","« Il ne sort que s’il fait beau. Il est sorti » → il fait beau."]]},
"r-faille":{q:"« J’ai gagné avec mes chaussettes rouges. Elles portent chance. »\n\n**Quelle est l’erreur ?**",a:"Une coïncidence prise pour une cause.",s:[
 ["Trouve la conclusion et la preuve.","Conclusion : elles portent chance. Preuve : j’ai gagné une fois avec."],
 ["Un ou deux cas pour « tous » ?","→ généralisation trop rapide."],
 ["Deux choses en même temps, dites cause et effet ?","Oui, ici ! → coïncidence prise pour une cause."],
 ["On attaque la personne, pas son idée ?","→ attaque personnelle."],
 ["La preuve répète la conclusion ? Ou on cache un 3e choix ?","→ cercle, ou faux choix. Avec ces 5 questions, tu les trouves presque toutes."]]},
"r-paral":{q:"« Tous les chats sont des animaux. Félix est un animal. Donc Félix est un chat. »\n\n**Quel raisonnement a la même structure ?**",a:"Tous les vélos ont des roues. Cet objet a des roues. Donc c’est un vélo.",s:[
 ["Remplace les mots par des lettres.","Tous les A sont B. x est B. Donc x est A."],
 ["Dis si c’est juste ou faux.","Faux : un animal n’est pas forcément un chat."],
 ["Fais pareil pour chaque réponse : ses lettres à elle.","Vélo = A, a des roues = B. x est B, donc x est A."],
 ["Compare lettre par lettre : tous / certains, est / n’est pas, l’ordre.","Même squelette ✓"],
 ["Le sujet ne compte pas. L’erreur doit être la même aussi.","Une réponse qui parle de chats est souvent un piège."]]},

"e-gram":{q:"« Les pommes que j’ai (mangé) étaient bonnes. » Comment écrire « mangé » ?",a:"mangées",s:[
 ["Regarde l’auxiliaire : être ou avoir ?","« J’ai » : avoir. (Avec être, accorde avec le sujet.)"],
 ["Avec avoir, demande « quoi ? » après le verbe.","J’ai mangé quoi ? Les pommes."],
 ["Le « quoi » est-il AVANT le verbe ? Alors accorde.","« Les pommes que j’ai… » : avant → féminin pluriel : mangées."],
 ["Après « si », jamais de conditionnel.","« Si j’avais su », jamais « si j’aurais su »."],
 ["Deux règles à savoir par cœur.","Bien que + subjonctif (bien qu’il soit). Après que + indicatif (après qu’il est parti)."]]},
"e-homo":{q:"« … fatigué, il continue. » Quoique ou quoi que ?",a:"Quoique",s:[
 ["Remplace par un mot facile qui a le même sens.","Bien que fatigué, il continue : ça marche."],
 ["Si ça marche, tu as la bonne écriture.","Quoique = bien que. Quoi que = quelle que soit la chose que."],
 ["Garde les remplacements en tête.","Ces = ceux-là. Ses = les siens. C’est = cela est. S’est : devant un verbe (il s’est levé)."],
 ["Leur : devant un verbe, jamais de s.","Je leur parle (= lui). Leurs amis (= ses amis)."],
 ["« En » peut se cacher : s’en, l’en, m’en.","Il s’en rend compte = il se rend compte de cela."]]},
"e-lex":{q:"« Le danger est … » : éminent ou imminent ?",a:"imminent",s:[
 ["Dis le sens cherché avec des mots simples.","Le danger va arriver très bientôt."],
 ["Donne le sens de chaque mot.","Éminent = très important. Imminent = très proche."],
 ["Mets chaque sens dans la phrase.","« Le danger est très proche » ✓"],
 ["Trouve un truc pour t’en souvenir.","IMMinent = IMMédiat."],
 ["Tu ne sais pas ? Barre d’abord ce qui est impossible.","Il reste souvent 2 mots : 1 chance sur 2, réponds toujours."]]},
"e-pleo":{q:"Où est le pléonasme : « prévoir à l’avance » ou « prévoir un repas » ?",a:"prévoir à l’avance",s:[
 ["Prends le verbe ou le nom. Dis ce qu’il veut dire.","Prévoir = voir AVANT."],
 ["Regarde les mots collés à lui.","« À l’avance » = avant."],
 ["Enlève le mot. Le sens reste le même ?","« Prévoir » = « prévoir à l’avance ». Oui → pléonasme."],
 ["Dans les autres phrases, le mot ajoute vraiment quelque chose.","« Un repas » dit quoi : ce n’est pas un pléonasme."],
 ["Cherche ces familles : avant, ensemble, en haut, encore, imprévu.","Monter en haut, collaborer ensemble, hasard imprévu."]]},
"e-reform":{q:"« Il n’est pas impossible qu’il vienne. » Quelle phrase a le même sens ?",a:"Il viendra peut-être.",s:[
 ["Compte les négations.","« Pas » + « impossible » : deux."],
 ["Deux négations s’annulent.","Pas impossible = possible."],
 ["Redis la phrase avec des mots simples.","C’est possible qu’il vienne."],
 ["Garde la même force : peut-être, sûrement, toujours ?","« Peut-être » ✓. « Il viendra sûrement » : trop fort."],
 ["Connais ces expressions.","Ne… que = seulement. À moins que = sauf si. Bien que = malgré."]]},
"e-expr":{q:"Que veut dire « faire long feu » ?",a:"Échouer.",s:[
 ["Dis la première idée qui te vient. Méfie-toi d’elle.","« Durer longtemps » : c’est le piège."],
 ["Cherche l’image au départ.","Une vieille cartouche qui brûle trop lentement : le coup ne part pas."],
 ["Déduis le sens.","Le coup ne part pas → c’est raté."],
 ["Si une phrase est donnée, teste ton sens dedans.","« Le projet a fait long feu » = le projet a échoué."],
 ["Tu ne sais pas ? Barre les réponses trop littérales.","Une réponse qui parle vraiment de feu est presque toujours fausse."]]},
"e-connect":{q:"« Il pleuvait ; …, nous sommes sortis. »",a:"pourtant",s:[
 ["Cache les réponses. Lis les deux idées.","Il pleut. On sort."],
 ["Demande : est-ce que la 2e idée est normale après la 1re ?","Non, c’est surprenant."],
 ["Nomme le lien.","Surprise = opposition. Normal = conséquence. Explication = cause."],
 ["Choisis un mot de cette famille.","Opposition : pourtant, cependant. Conséquence : donc, ainsi. Cause : car, en effet."],
 ["Relis toute la phrase.","« Il pleuvait ; pourtant, nous sommes sortis. » ✓"]]},
"e-suite":{q:"1. Il la pose sur la table.\n2. Paul rentre avec une lettre.\n3. Aussitôt, sa sœur l’ouvre.\n\nQuel est l’ordre logique ?",a:"2 − 1 − 3",s:[
 ["Trouve la première : elle ne renvoie à rien.","La 2 : elle présente Paul et la lettre."],
 ["Relie les petits mots : il, elle, la, ce, cette.","« Il » = Paul, « la » = la lettre → la 1 vient après la 2."],
 ["Regarde les mots de temps et de lien.","« Aussitôt » = juste après → la 3 suit la 1."],
 ["Barre toutes les réponses qui commencent mal.","Tout ce qui ne commence pas par 2 est faux."],
 ["Relis dans l’ordre trouvé.","Paul rentre, pose la lettre, sa sœur l’ouvre ✓"]]},

"l-num":{q:"5 · 40 · 8 · 35 · 11 · 30 · ?",a:"14",s:[
 ["Écris les écarts sous la suite.","+ 35, − 32, + 27, − 24 : ça monte et ça descend."],
 ["Ça zigzague ? Il y a DEUX suites mélangées. Prends un nombre sur deux.","5, 8, 11 et 40, 35, 30."],
 ["Trouve la règle de chaque suite.","La 1re : + 3. La 2e : − 5."],
 ["Regarde quelle suite continue.","Après 30, c’est au tour de la 1re : 11 + 3 = 14."],
 ["Pas de zigzag ? Teste : écarts des écarts, × 2, carrés.","5, 10, 17, 26 : écarts 5, 7, 9 → le prochain est + 11 → 37."]]},
"l-let":{q:"A · B · D · G · K · ?",a:"P",s:[
 ["Change chaque lettre en nombre : A = 1, B = 2…","1, 2, 4, 7, 11."],
 ["Utilise les repères pour aller vite.","E = 5, J = 10, O = 15, T = 20, Z = 26."],
 ["Écris les écarts.","+ 1, + 2, + 3, + 4 → le prochain est + 5."],
 ["Calcule et reviens en lettre.","11 + 5 = 16 → O est 15, donc 16 = P."],
 ["Après Z, on recommence à A.","27 → A, 28 → B : enlève 26."]]},
"l-dom":{q:"Quel domino complète la suite ?\n[D:0|3] [D:1|2] [D:2|1] [D:3|0] [D:?|?]",a:"[D:4|6]",s:[
 ["Cache le bas. Regarde seulement le haut.","0, 1, 2, 3 → + 1 → 4."],
 ["Cache le haut. Regarde seulement le bas.","3, 2, 1, 0 → − 1."],
 ["Pense au cercle : après 6 vient 0, avant 0 vient 6.","0 − 1 → 6."],
 ["Assemble les deux moitiés.","Haut 4, bas 6."],
 ["Pas de règle claire ? Regarde un domino sur deux, ou haut + bas.","Ici, inutile."]]},
"l-cart":{q:"Quelle carte complète la suite ?\n[C:3H] [C:4S] [C:5D] [C:6H] [C:?]",a:"[C:7S]",s:[
 ["Écris seulement les nombres.","3, 4, 5, 6 → + 1 → 7."],
 ["Écris seulement les signes.","Cœur, pique, carreau, cœur → ça tourne sur 3 signes."],
 ["Continue chaque suite toute seule.","Après cœur vient pique."],
 ["Assemble.","7 de pique."],
 ["Vérifie aussi rouge ou noir.","Rouge, noir, rouge, rouge : la règle est bien le signe, pas la couleur."]]},
"l-spat":{q:"Quelle figure continue la suite ?\n[F:arrow,0,e,0] [F:arrow,90,f,0] [F:arrow,180,e,0] [F:?]",a:"[F:arrow,270,f,0]",s:[
 ["Regarde UNE chose à la fois. D’abord la direction.","La flèche tourne d’un quart de tour à chaque fois."],
 ["Puis le remplissage.","Vide, pleine, vide → pleine."],
 ["Puis le nombre de points ou de traits.","Toujours zéro."],
 ["Après chaque règle, barre les réponses fausses.","Souvent, 2 règles suffisent pour n’en garder qu’une."],
 ["Assemble.","Encore un quart de tour, et pleine."]]},
"l-cube":{q:"On plie ce patron. Quelle face est opposée au disque ?\n[N:croix:orpxsd]",a:"[Y:s] le carré",cube:{net:"croix",s:"orpxsd",view:"rox"},s:[
 ["Sur une ligne droite, saute UNE case : ce sont deux faces opposées.","Ligne : plus, disque, cible, carré. Disque, (cible), carré → opposés."],
 ["Pas de ligne de 3 ? Cherche un Z : ses deux bouts sont opposés.","Les deux faces qui restent, anneau et quatre points, sont aussi opposées."],
 ["Écris les 3 paires.","Disque–carré. Plus–cible. Anneau–quatre points."],
 ["« Quel cube est possible ? » : barre les cubes qui montrent une paire.","Deux faces opposées ne se voient jamais ensemble."],
 ["S’il reste deux cubes, compare le sens autour du coin.","Lis dessus → droite → devant. Le reflet tourne dans l’autre sens."]]},
"l-cpt":{q:"Combien de petits cubes ?\n[S:3,2,1/2,1,0/1,0,0]",a:"10",stack:"3,2,1/2,1,0/1,0,0",s:[
 ["Imagine que tu regardes d’en haut. Dessine la grille des piles.","3 lignes et 3 colonnes."],
 ["Écris la hauteur de chaque pile, en commençant par le fond.","Fond : 3, 2, 1. Milieu : 2, 1. Devant : 1."],
 ["Additionne ligne par ligne.","6 + 3 + 1 = 10."],
 ["N’oublie pas les cubes cachés : une pile de 3, c’est 3 cubes.","Si tu comptes seulement ce que tu vois, tu trouves trop peu."],
 ["« Combien en ajouter ? » : grand cube moins ce que tu as.","3 × 3 × 3 = 27. 27 − 10 = 17."]]},
"l-intrus":{q:"16 · 25 · 36 · 48 · 64. Quel est l’intrus ?",a:"48",s:[
 ["Teste les familles connues, dans cet ordre : carrés, multiples, premiers.","16, 25, 36, 64 : des carrés."],
 ["Il faut que QUATRE nombres partagent la règle.","16 = 4², 25 = 5², 36 = 6², 64 = 8² ✓"],
 ["Le cinquième est l’intrus.","48 n’est pas un carré."],
 ["Ne t’arrête pas à pair / impair.","25 est le seul impair : c’est le piège. Une règle plus forte existe."],
 ["Pour deux chiffres, teste aussi leur somme et leur produit.","45 : 4 + 5 = 9."]]},
"l-grille":{q:"Le 3e nombre se calcule avec les deux premiers.\n2 · 3 · 7\n4 · 5 · 21\n3 · 6 · ?",a:"19",s:[
 ["Prends la 1re ligne. Compare avec + et avec ×.","2 + 3 = 5 et 2 × 3 = 6. Le résultat est 7."],
 ["Regarde lequel est le plus proche.","6 est à 1 de 7 → idée : a × b + 1."],
 ["Teste sur la 2e ligne. Toujours.","4 × 5 + 1 = 21 ✓"],
 ["Ça rate ? Essaie les carrés, ou a × b − a.","9 · 4 · 85 ? 81 + 4 = a² + b."],
 ["Applique à la dernière ligne.","3 × 6 + 1 = 19."]]}
};

/* ---------- Cubes et empilements sans fin : la réponse est calculée par le moteur 3D (space.js) ---------- */
if(window.SPACE&&typeof GEN!=="undefined"){
  const SY=["o","r","p","x","s","d"], NM={o:"le disque",r:"l’anneau",p:"le plus",x:"la cible",s:"le carré",d:"les quatre points"}, A={o:"au disque",r:"à l’anneau",p:"au plus",x:"à la cible",s:"au carré",d:"aux quatre points"}, nets=Object.keys(SPACE.NETS);
  const base=()=>{ const net=pick(nets), s=shuffle(SY.slice()).join(""), cube=SPACE.cubeOf(net,s), ok=[], no=[], mir=[];
    SY.forEach(t=>SY.forEach(f=>SY.forEach(r=>{ if(t===f||f===r||t===r) return; const v=t+f+r, op=SPACE.oppOf(cube,t)===f||SPACE.oppOf(cube,t)===r||SPACE.oppOf(cube,f)===r; if(op) no.push(v); else (SPACE.okView(cube,t,f,r)?ok:mir).push(v); })));
    const pairs=[]; SY.forEach(a=>{ const b=SPACE.oppOf(cube,a); if(a<b) pairs.push(NM[a]+" et "+NM[b]); }); return {net,s,cube,ok,no,mir,pairs:pairs.join(", ")}; };
  const out=(q,good,bad,m,x)=>{ const c=shuffle([good].concat(bad)); return Object.assign({q,c,a:c.indexOf(good),m},x); };
  Object.assign(GEN,{
   cubopp:{n:"Patrons · face opposée",k:"l-cube",f(){ const B=base(), a=pick(SY), b=SPACE.oppOf(B.cube,a), T=x=>"[Y:"+x+"] "+NM[x], v=B.ok.find(w=>w.includes(a))||B.ok[0]; return out("On plie ce patron pour former un cube. Quelle face sera opposée "+A[a]+" ?\n[N:"+B.net+":"+B.s+"]",T(b),SY.filter(x=>x!==a&&x!==b).map(T),"Une case d’écart sur une ligne droite, ou les deux bouts d’un Z : les faces sont opposées. Les 3 paires de ce patron : "+B.pairs+".",{cube:{net:B.net,s:B.s,view:v}}); }},
   cubvue:{n:"Patrons · quel cube est possible",k:"l-cube",f(){ const B=base(), g=pick(B.ok); return out("Quel cube peut être obtenu en pliant ce patron ?\n[N:"+B.net+":"+B.s+"]","[K:"+g+"]",shuffle(B.no).slice(0,4).map(x=>"[K:"+x+"]"),"Écris les 3 paires de faces opposées : "+B.pairs+". Deux faces opposées ne se voient jamais ensemble. Quatre cubes montrent une paire : ils sont impossibles. Il en reste un seul.",{cube:{net:B.net,s:B.s,view:g}}); }},
   cubmir:{n:"Patrons · reflets (difficile)",k:"l-cube",h:1,f(){ const B=base(), g=pick(B.ok), m=g[0]+g[2]+g[1], N=x=>NM[x]; return out("Quel cube peut être obtenu en pliant ce patron ?\n[N:"+B.net+":"+B.s+"]","[K:"+g+"]",["[K:"+m+"]"].concat(shuffle(B.no).slice(0,3).map(x=>"[K:"+x+"]")),"Les 3 paires opposées : "+B.pairs+". Trois cubes montrent une paire : ils sont impossibles. Il reste deux cubes avec les mêmes faces : l’un est le reflet de l’autre. Autour du coin, dans le sens d’une montre (dessus, droite, devant), le vrai cube donne : "+N(g[0])+", "+N(g[2])+", "+N(g[1])+". Le reflet tourne dans l’autre sens.",{cube:{net:B.net,s:B.s,view:g}}); }},
   cptgen:{n:"Compter les cubes",k:"l-cpt",f(){ const n=pick([2,3,3]), H=[]; for(let z=0;z<n;z++){ H.push([]); for(let x=0;x<n;x++) H[z].push(Math.max(0,Math.min(z?H[z-1][x]:3,x?H[z][x-1]:3)-pick([0,0,1,1]))); } if(!H[0][0]) throw 0; H[0][0]=3; const s=H.map(r=>r.join(",")).join("/"), I=SPACE.stackInfo(s), t=I.tot; if(t<5) throw 0; const add=n===3&&Math.random()<.35, R=add?27-t:t, L=H.map(r=>r.reduce((a,b)=>a+b,0)), bad=[R-1,R+1,R+2,R-2,R+3,add?t:t-I.hidden].filter((x,i,a)=>x>0&&x!==R&&a.indexOf(x)===i); if(add&&R<2) throw 0;
     return out((add?"Combien de petits cubes faut-il ajouter pour obtenir un grand cube de 3 × 3 × 3 ?":"Combien de petits cubes forment cet empilement ? Aucun cube ne flotte.")+"\n[S:"+s+"]",String(R),shuffle(bad).slice(0,4).map(String),"Hauteurs vues de dessus, du fond vers l’avant : "+H.map(r=>r.join(", ")).join(" puis ")+". Lignes : "+L.join(" + ")+" = "+t+"."+(add?" Le grand cube a 27 petits cubes. Il en manque 27 − "+t+" = "+R+".":""),{stack:s}); }}
  });
}
})();
