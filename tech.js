"use strict";
/* ================= Techniques express =================
   TECH : fiches de technique (nom, règle, démonstration animée, entraînement éventuel).
   TMAP : techniques proposées par type de question quand la question n'a pas de raccourci écrit (q.sc).
   MM   : séries de calcul mental générées, une par technique. Les réponses sont calculées par le code.
   Chargé avant app.js : les fonctions MM utilisent shuffle, pick et ri d'app.js au moment de l'appel. */
var TECH={
 bornes:{n:"Encadrer et éliminer",r:"Avant tout calcul, situe la réponse : au-dessus de quoi, en dessous de quoi ? Les choix hors de l’intervalle tombent, et il ne reste souvent que 2 candidats.",demo:["Aller à 20 km/h, retour à 30 km/h : moyenne ?","Plus de temps passé à 20 km/h → moyenne < 25","Choix 25, 26, 28 éliminés","Calcul final sur 22 ou 24 seulement → 24"]},
 unite:{n:"Dernier chiffre",r:"Le chiffre des unités d’un produit ne dépend que des chiffres des unités. Calcule-le d’abord : il élimine souvent tous les choix sauf un.",demo:["37 × 43 = ? (1 591 · 1 594 · 1 597 · 1 598)","Unités : 7 × 3 = 21 → finit par 1","Un seul choix finit par 1 → 1 591"],drill:"unite"},
 div:{n:"Divisibilité",r:"Par 3 ou 9 : somme des chiffres. Par 4 : les deux derniers chiffres. Par 5 : finit par 0 ou 5. Un multiple de a et de b sans facteur commun est un multiple de a × b.",demo:["Plus petit multiple commun de 6, 8 et 15 ?","8 et 15 n’ont aucun facteur commun → multiple de 120","120 ÷ 6 = 20 ✓ → 120"]},
 test:{n:"Tester les réponses",r:"Quand les choix sont des nombres simples, remplace-les dans l’énoncé en commençant par celui du milieu : trop grand, descends ; trop petit, monte. Deux tests au plus.",demo:["Père 3 fois l’âge du fils ; dans 12 ans, le double. Fils ?","Teste le milieu : fils 12, père 36","Dans 12 ans : 24 et 48 → double ✓"]},
 cm:{n:"Coefficients multiplicateurs",r:"+t % = × (1 + t/100), −t % = × (1 − t/100). Des évolutions successives se multiplient, elles ne s’additionnent pas.",demo:["+25 % puis −20 % ?","1,25 × 0,8 = 5/4 × 4/5","= 1 → 0 % : retour au prix de départ"],drill:"cm"},
 frac:{n:"Pourcentages en fractions",r:"25 % = 1/4, 20 % = 1/5, 12,5 % = 1/8. Et surtout : ÷ 1,25 = × 0,8 ; ÷ 1,2 = × 5/6 ; ÷ 0,8 = × 1,25 ; ÷ 0,75 = × 4/3.",demo:["Prix TTC 180 € (TVA 20 %). Prix HT ?","÷ 1,2 = × 5/6","180 ÷ 6 = 30","× 5 = 150 €"],drill:"frac"},
 p10:{n:"Découper un pourcentage",r:"10 % : décale la virgule. 5 % : la moitié de 10 %. 1 % : deux crans. 35 % = 3 × 10 % + 5 %.",demo:["35 % de 240 ?","10 % = 24 → 30 % = 72","5 % = 12","72 + 12 = 84"],drill:"p10"},
 base100:{n:"Base 100",r:"Pars de 100 personnes ou d’un prix de 100 : chaque pourcentage devient un effectif, et « x % de y % » devient une simple multiplication.",demo:["60 % de femmes, dont 25 % cadres ; 50 % des hommes cadres","100 salariés : 60 femmes → 15 cadres","40 hommes → 20 cadres","35 cadres sur 100 → 35 %"]},
 x25:{n:"× 5, × 25, × 125 (et ÷)",r:"× 5 = × 10 ÷ 2 ; × 25 = × 100 ÷ 4 ; × 125 = × 1 000 ÷ 8. À l’envers : ÷ 5 = × 2 ÷ 10 ; ÷ 25 = × 4 ÷ 100.",demo:["48 × 25 ?","48 × 100 = 4 800","÷ 4 = 1 200"],drill:"x25"},
 x9:{n:"× 9, × 11, × 99",r:"× 9 = × 10 − le nombre ; × 99 = × 100 − le nombre ; × 11 (deux chiffres) : écarte les chiffres et place leur somme au milieu.",demo:["78 × 11 ?","Écarte : 7 _ 8","Milieu : 7 + 8 = 15 → on écrit 5, on retient 1","858"],drill:"x9"},
 arrondi:{n:"Arrondir puis corriger",r:"Remplace le nombre par le rond le plus proche, calcule, puis corrige l’écart.",demo:["298 × 7 ?","300 × 7 = 2 100","Correction : 2 × 7 = 14 en trop","2 100 − 14 = 2 086"],drill:"arrondi"},
 id:{n:"Carrés et identités",r:"(m − k)(m + k) = m² − k². Un nombre qui finit par 5 : 35² → 3 × 4 = 12, puis 25 → 1 225. Et (a + b)² = a² + 2ab + b².",demo:["47 × 53 ?","= (50 − 3)(50 + 3)","= 2 500 − 9","= 2 491"],drill:"id"},
 triplet:{n:"Triplets de Pythagore",r:"3-4-5, 5-12-13, 8-15-17, 7-24-25 et leurs multiples (6-8-10, 9-12-15). Une hypoténuse de 5, 10, 13 ou 25 : cherche le triplet avant de calculer.",demo:["Rectangle : diagonale 13, périmètre 34. Aire ?","13 → triplet 5-12-13","5 + 12 = 17 = demi-périmètre ✓","Aire 60"]},
 echelle:{n:"Agrandissement k, k², k³",r:"Longueurs × k → aires × k², volumes × k³. Une grandeur qui n’est pas au carré ne compte qu’une fois.",demo:["Arêtes d’un cube × 2 : volume ?","Volume = longueur³","× 2³ = × 8"]},
 ratio:{n:"Raisonner en parts",r:"Rapport 3 : 5 → 8 parts. Trouve la valeur d’une part, tout le reste suit. Le total est forcément un multiple du nombre de parts.",demo:["72 000 € partagés selon 2, 3, 4. Le deuxième ?","9 parts → 1 part = 8 000 €","3 parts = 24 000 €"]},
 unitaire:{n:"Passer par l’unité",r:"Ramène à 1 (par personne, par minute, par objet), puis multiplie. Ou cherche un multiplicateur simple : de 4 à 10, c’est × 2,5.",demo:["300 g pour 4 personnes. Pour 10 ?","10 = 4 × 2,5","300 × 2 = 600, + 150 = 750 g"]},
 ecart:{n:"Moyennes par les écarts",r:"Raisonne en écarts à une base. Note ajoutée = nouvelle moyenne + hausse × nombre d’anciennes notes. Mélange : on avance depuis la première valeur à proportion de la part de la seconde.",demo:["Moyenne de 48, 53, 51, 46, 52 ?","Base 50 : −2, +3, +1, −4, +2","Somme des écarts : 0","Moyenne : 50"],drill:"ecart"},
 harmo:{n:"Deux durées ensemble",r:"Deux robinets (a h et b h) ensemble : a × b ÷ (a + b). Aller-retour à a et b km/h : moyenne 2ab ÷ (a + b). Le résultat est toujours plus près de la valeur lente.",demo:["Robinets en 6 h et 3 h, ensemble ?","6 × 3 ÷ (6 + 3)","= 18 ÷ 9 = 2 h"]},
 debit:{n:"Débits en parts communes",r:"Choisis une quantité de travail multiple des durées (24 pour 8 et 12) : chaque débit devient un entier qu’on additionne ou qu’on soustrait.",demo:["Anne seule : 12 j ; avec Benoît : 8 j. Benoît seul ?","Travail = 24 parts","Ensemble 3 par jour, Anne 2 → Benoît 1","24 jours"]},
 rappr:{n:"Vitesse de rapprochement",r:"Face à face : vitesses additionnées. Poursuite : vitesses soustraites. Temps = distance à combler ÷ vitesse de rapprochement.",demo:["360 km, trains à 80 et 100 km/h face à face","Rapprochement : 180 km/h","360 ÷ 180 = 2 h"]},
 conv:{n:"Conversions éclair",r:"km/h → m/s : × 5 ÷ 18 (ou ÷ 3,6). 10 min = 1/6 h, 15 min = 1/4 h, 20 min = 1/3 h, 45 min = 3/4 h, 1 h 15 = 5/4 h.",demo:["72 km/h en m/s ?","72 ÷ 18 = 4","× 5 = 20 m/s"],drill:"conv"},
 compl:{n:"Passer par le contraire",r:"« Au moins un » = 1 − « aucun ». Un seul produit au lieu de plusieurs cas.",demo:["3 rouges, 2 bleues, 2 tirages : au moins une bleue ?","Contraire : 2 rouges = 3/5 × 2/4 = 3/10","1 − 3/10 = 7/10"]},
 cycle:{n:"Cycles",r:"Les chiffres des unités des puissances et les restes reviennent en boucle. Trouve la longueur du cycle, puis place l’exposant dedans.",demo:["Chiffre des unités de 7²⁰ ?","7, 9, 3, 1, puis ça recommence (cycle de 4)","20 est un multiple de 4 → 1"]},
 puiss:{n:"Tout dans la même base",r:"Écris 4 = 2², 8 = 2³, 16 = 2⁴… puis additionne ou soustrais les exposants. Ne calcule jamais une grande puissance si tu peux l’éviter.",demo:["4³ × 8² ÷ 2¹⁰ ?","= 2⁶ × 2⁶ ÷ 2¹⁰","= 2² = 4"]},
 gauss:{n:"Somme d’une suite",r:"Somme = nombre de termes × moyenne du premier et du dernier. 1 + 2 + … + n = n(n + 1) ÷ 2.",demo:["51 + 52 + … + 100 ?","50 termes, moyenne (51 + 100) ÷ 2 = 75,5","50 × 75,5 = 3 775"]},
 ecarts:{n:"Compter les écarts",r:"De u3 à u7, il y a 4 écarts, pas 5. Raison = différence ÷ nombre d’écarts.",demo:["u3 = 11, u7 = 23 : raison ?","4 écarts pour +12","Raison 3"]},
 cases:{n:"Cases et simplification",r:"Dénombrement : une case par choix, en commençant par la plus contrainte. Combinaisons : simplifie avant de multiplier.",demo:["Choisir 3 personnes parmi 7 ?","7 × 6 × 5 ÷ (3 × 2 × 1)","6 ÷ 6 = 1 → 7 × 5 = 35"]},
 repere:{n:"Valeurs repères",r:"25π ≈ 78,5 ; un disque inscrit couvre ≈ 78,5 % du carré ; aire d’un carré = diagonale² ÷ 2 ; doublement en ≈ 72 ÷ t années ; deux dés : somme 7 = 1 chance sur 6 ; horloge : 30° entre deux chiffres.",demo:["Doubler un capital à 10 % par an ?","Règle de 72 : 72 ÷ 10 ≈ 7,2 ans","→ 8 années complètes pour dépasser le double"]},
 eq:{n:"Équations sans calcul lourd",r:"Produit nul : lis les solutions dans les parenthèses (signes inversés). Somme S et différence D : le plus petit vaut (S − D) ÷ 2.",demo:["Ensemble 30 €, l’un coûte 10 € de plus. Le moins cher ?","(30 − 10) ÷ 2","= 10 €"]},
 hypo:{n:"Fausse hypothèse",r:"Suppose que tout est au prix le plus bas, calcule l’écart avec le vrai total, puis divise par la différence de prix.",demo:["50 places à 8 € ou 12 €, total 480 €","Tout à 8 € : 400 € → il manque 80 €","Chaque place à 12 € ajoute 4 € → 20 places"]},
 ens:{n:"Ne pas compter deux fois",r:"A ou B = A + B − (A et B).",demo:["Un cœur ou un roi dans 32 cartes ?","8 cœurs + 4 rois − le roi de cœur","11/32"]},
 /* --- Conditions minimales --- */
 "cm-exemples":{n:"Deux exemples qui se contredisent",r:"Pour prouver qu’une information ne suffit pas, trouve deux cas compatibles qui donnent deux réponses différentes. Pour prouver qu’elle suffit, inutile de calculer la valeur : il suffit de savoir qu’elle est unique.",demo:["Le plus grand de 3 nombres ? (1) moyenne 10 (2) médiane 9","Cas 1 : 9, 9, 12 → 12","Cas 2 : 8, 9, 13 → 13","Deux réponses → même ensemble, insuffisant : E"]},
 "cm-ordre":{n:"Ordre fixe : (1), (2), ensemble",r:"Teste (1) seule jusqu’au bout, cache-la, teste (2) seule. Si l’une suffit, C et E tombent. Si les deux suffisent : D. Ne combine que si aucune ne suffit.",demo:["(1) suffit ?","oui → A ou D ; non → B, C ou E","(2) suffit ?","Une seule question à se poser à chaque étape"]},
 /* --- Raisonnement --- */
 "r-schema":{n:"Schéma en 10 secondes",r:"Ordonnancement : des cases numérotées. Ensembles : des cercles. Placer d’abord ce qui est fixe, puis les blocs collés.",demo:["4 voitures, la rouge à gauche, la bleue juste à droite de la verte","Rouge en 1","Bloc verte-bleue en 2-3 ou 3-4","Une seule position ne viole aucune règle"]},
 "r-lien":{n:"Viser le lien",r:"Affaiblir ou renforcer : la bonne réponse touche le lien entre la preuve et la conclusion (autre cause, groupe témoin). Écarte ce qui ne parle que de la preuve ou que du thème.",demo:["« Plus de caméras, moins de vols : les caméras marchent »","Lien = les caméras sont la cause","Autre cause possible ? → c’est elle qui affaiblit"]},
 "r-neg":{n:"Test de la négation",r:"Hypothèse implicite : nie la proposition. Si l’argument s’effondre, c’est elle. Sinon, elle n’est pas nécessaire.",demo:["Proposition : « les clients restent si les prix baissent »","Nie-la : « ils partent même si les prix baissent »","L’argument tombe → c’est l’hypothèse"]},
 "r-squel":{n:"Squelette logique",r:"Remplace les mots par des lettres (Tous les A sont B…) et compare les squelettes, pas les thèmes. Contraposée valide, réciproque fausse.",demo:["Si A alors B","Non B donc non A ✓","B donc A ✗ (réciproque)"]},
 "r-contra":{n:"Chercher la contradiction",r:"Menteurs : repère deux affirmations incompatibles. L’une des deux est forcément le mensonge, ce qui réduit les cas à tester à deux.",demo:["Un seul ment : X dit « Y ment », Y dit « je dis vrai »","X et Y se contredisent → le menteur est X ou Y","Teste ces deux cas seulement"]},
 "r-modeste":{n:"La conclusion la plus modeste",r:"La bonne conclusion découle des faits sans aller plus loin. Une prédiction, une généralisation ou un « toujours » est presque toujours faux.",demo:["Faits : certains A sont B","« Tous les A sont B » ✗ trop fort","« Il existe des A qui sont B » ✓"]},
 /* --- Expression --- */
 "e-remp":{n:"Remplacer pour trancher",r:"Remplace le mot douteux par un équivalent : a → avait, son → mon, quoique → bien que, quel que → quelle que soit la chose. Si la phrase tient, le mot est juste.",demo:["« Il … parti » : a ou à ?","Remplace par « avait » : « il avait parti » ?","Le verbe tient → « a »"]},
 "e-cod":{n:"Accord : chercher le COD avant",r:"Participe passé avec avoir : il s’accorde seulement avec un COD placé avant. Demande « quoi ? » juste après le verbe.",demo:["« Les fleurs qu’il a offert… »","Il a offert quoi ? « que » = les fleurs, placé avant","→ offertes"]},
 "e-relation":{n:"Nommer la relation d’abord",r:"Avant de lire les connecteurs proposés, dis quelle relation lie les deux idées : cause, conséquence, opposition, ajout. Puis cherche le mot qui la porte.",demo:["« Il pleuvait, … il est sorti »","Relation : opposition","→ pourtant, cependant, néanmoins"]},
 "e-sens":{n:"Le sens exact en 3 mots",r:"Paronymes et pléonasmes : donne-toi une définition en trois mots de chaque terme. Si un mot contient déjà l’idée d’un autre, c’est un pléonasme.",demo:["« Prévoir à l’avance » ?","Prévoir = voir avant","« à l’avance » répète l’idée → pléonasme"]},
 /* --- Compréhension --- */
 "c-doigt":{n:"Le doigt sur la phrase",r:"Avant de cocher, retrouve la phrase du texte qui justifie la réponse. Pas de phrase, pas de réponse.",demo:["Question → mot-clé","Mot-clé → paragraphe","Phrase exacte → réponse qui la reformule"]},
 "c-extremes":{n:"Fuir les extrêmes",r:"Les réponses avec « toujours », « jamais », « tous », « seul » sont rarement justes. Les réponses vraies mais partielles (un seul paragraphe) sont des pièges classiques pour les questions d’idée générale.",demo:["« Le texte montre que X est toujours inefficace »","« Toujours » : le texte nuance-t-il ?","Oui → réponse éliminée"]},
 "c-qui":{n:"Qui parle ?",r:"Distingue ce que l’auteur affirme de ce qu’il rapporte : « selon ses partisans », « rappellent-ils » signalent la parole d’un autre.",demo:["« Selon ses défenseurs, la mesure… »","Ce n’est pas l’auteur qui parle","Sa position est souvent après « pourtant » ou « en réalité »"]},
 /* --- Logique --- */
 "l-ecarts":{n:"Écarts, puis écarts des écarts",r:"Écris les écarts entre termes. S’ils ne sont pas constants, écris leurs écarts, ou les rapports (× 2, × 3). Deux suites entrelacées : regarde un terme sur deux.",demo:["2, 5, 10, 17, 26, ?","Écarts : 3, 5, 7, 9","Écarts des écarts : 2 → prochain écart 11","26 + 11 = 37"]},
 "l-rangs":{n:"Rangs des lettres",r:"Repères E = 5, J = 10, O = 15, T = 20, Y = 25. Convertis les lettres en nombres, puis traite la suite comme une suite de nombres.",demo:["C, F, J, O, ?","3, 6, 10, 15 : écarts 3, 4, 5","Écart suivant 6 → 21 = U"]},
 "l-prop":{n:"Une propriété à la fois",r:"Figures, dominos, cartes : sépare les propriétés (rotation, remplissage, nombre ; haut et bas ; valeur et couleur) et suis chacune séparément.",demo:["Figures qui tournent et changent de points","Rotation seule : +45° à chaque fois","Points seuls : +1 à chaque fois","Combine les deux pour la case manquante"]},
 "l-opp":{n:"Faces opposées d’abord",r:"Sur un patron, deux faces séparées par une autre dans une même rangée sont opposées. Un cube qui montre deux faces opposées côte à côte est impossible.",demo:["Patron en croix : repère les paires opposées","Un choix montre une paire opposée ?","Éliminé sans plier"]},
 "l-dessus":{n:"Vue de dessus avec hauteurs",r:"Dessine la grille vue de dessus et écris la hauteur de chaque pile : le total est la somme, cubes cachés compris.",demo:["Empilement en escalier","Grille : 3, 2, 1 / 2, 1 / 1","Somme : 10 cubes"]}
};
var TMAP={
 pct:["cm","p10","frac","base100"],prop:["ratio","unitaire"],vit:["rappr","conv","harmo"],deb:["harmo","debit"],moy:["ecart","bornes"],age:["test"],eqn:["eq","id","test"],pow:["puiss","id","x25"],geo:["triplet","echelle","repere"],denb:["cases","compl"],arith:["div","cycle"],fin:["cm","p10"],suite:["ecarts","gauss"],
 "cm-alg":["cm-ordre","cm-exemples"],"cm-ent":["cm-exemples","cm-ordre"],"cm-geo":["cm-ordre","cm-exemples"],"cm-pct":["cm-exemples","cm-ordre"],"cm-stat":["cm-exemples","cm-ordre"],"cm-arith":["cm-exemples","cm-ordre"],"cm-vit":["cm-ordre","cm-exemples"],
 "r-deduc":["r-squel"],"r-syllo":["r-schema","r-modeste"],"r-ordre":["r-schema"],"r-menteur":["r-contra"],"r-affaiblir":["r-lien"],"r-renforcer":["r-lien"],"r-hyp":["r-neg"],"r-concl":["r-modeste"],"r-faille":["r-lien"],"r-paral":["r-squel"],
 "e-gram":["e-cod","e-remp"],"e-homo":["e-remp"],"e-lex":["e-sens"],"e-pleo":["e-sens"],"e-reform":["e-sens"],"e-expr":["e-sens"],"e-connect":["e-relation"],"e-suite":["e-relation"],
 "c-idee":["c-extremes","c-doigt"],"c-detail":["c-doigt"],"c-infer":["c-doigt","c-extremes"],"c-auteur":["c-qui"],"c-vocab":["c-doigt"],"c-fonction":["c-doigt"],"c-synth":["c-extremes"],
 "l-num":["l-ecarts"],"l-let":["l-rangs","l-ecarts"],"l-dom":["l-prop"],"l-cart":["l-prop"],"l-spat":["l-prop"],"l-cube":["l-opp"],"l-cpt":["l-dessus"],"l-intrus":["l-prop"],"l-grille":["l-ecarts","l-prop"]
};

/* ---------- Séries de calcul mental ---------- */
var NB=" ";
function nf(x){ const neg=x<0; x=Math.abs(x); const p=String(Math.round(x*1000)/1000).split("."); return (neg?"−":"")+p[0].replace(/\B(?=(\d{3})+(?!\d))/g,NB)+(p[1]?","+p[1]:""); }
/* 5 choix distincts : la bonne réponse et des pièges plausibles, complétés au besoin par des voisins */
function mkC(ans,ds,fmtf){ fmtf=fmtf||nf; const A=fmtf(ans), set=[A];
  ds.forEach(d=>{ if(d==null||!isFinite(d)||(ans>0&&d<=0)) return; const s=fmtf(d); if(set.indexOf(s)<0&&set.length<5) set.push(s); });
  let k=1; while(set.length<5&&k<60){ const s=fmtf(ans+k*(k%2?1:-1)*Math.max(1,Math.round(Math.abs(ans)*0.04))); if(set.indexOf(s)<0&&!(ans>0&&ans+k*(k%2?1:-1)*Math.max(1,Math.round(Math.abs(ans)*0.04))<=0)) set.push(s); k++; }
  const c=shuffle(set); return {c,a:c.indexOf(A)}; }
function mmQ(id,q,ans,ds,steps,fmtf){ const o=mkC(ans,ds,fmtf); return {q,c:o.c,a:o.a,m:steps.join(" "),k:"mm-"+id,sc:{t:[id],s:steps}}; }
var MM={
 x25:{f(){ const t=Math.random();
   if(t<0.4){ const n=ri(12,96), v=n*25; return mmQ("x25",n+" × 25 = ?",v,[v+25,v-25,n*20,v*2],["× 25 = × 100 ÷ 4.",n+" × 100 = "+nf(n*100)+".","÷ 4 → "+nf(v)+"."]); }
   if(t<0.6){ const n=ri(13,97), v=n*5; return mmQ("x25",n+" × 5 = ?",v,[v+5,v-5,v*2,v+10],["× 5 = × 10 ÷ 2.",n+" × 10 = "+nf(n*10)+".","÷ 2 → "+nf(v)+"."]); }
   if(t<0.78){ const n=pick([16,24,32,40,48,56,64,72,88]), v=n*125; return mmQ("x25",n+" × 125 = ?",v,[v+125,v-125,v*2,v/2],["× 125 = × 1 000 ÷ 8.",n+" × 1 000 = "+nf(n*1000)+".","÷ 8 → "+nf(v)+"."]); }
   const k=ri(6,39), n=k*25; return mmQ("x25",nf(n)+" ÷ 25 = ?",k,[k+1,k-1,k*2,k+4],["÷ 25 = × 4 ÷ 100.",nf(n)+" × 4 = "+nf(n*4)+".","÷ 100 → "+nf(k)+"."]); }},
 x9:{f(){ const t=Math.random();
   if(t<0.35){ const n=ri(13,98), v=n*9; return mmQ("x9",n+" × 9 = ?",v,[v+9,v-9,n*10,v+10],["× 9 = × 10 − le nombre.",nf(n*10)+" − "+n+" = "+nf(v)+"."]); }
   if(t<0.65){ const n=ri(12,89), v=n*99; return mmQ("x9",n+" × 99 = ?",v,[v+99,v-99,n*100,v+n],["× 99 = × 100 − le nombre.",nf(n*100)+" − "+n+" = "+nf(v)+"."]); }
   const n=ri(12,98), a=Math.floor(n/10), b=n%10, s=a+b, v=n*11;
   const st=s<10?["× 11 : écarte les chiffres, "+a+" _ "+b+".","Au milieu, leur somme : "+a+" + "+b+" = "+s+".","→ "+nf(v)+"."]:["× 11 : écarte les chiffres, "+a+" _ "+b+".","Au milieu : "+a+" + "+b+" = "+s+" → on écrit "+(s-10)+" et on ajoute 1 à gauche.","→ "+nf(v)+"."];
   return mmQ("x9",n+" × 11 = ?",v,[v+11,v-11,v+100,v-10,Number(String(a)+String(s%10)+String(b))],st); }},
 arrondi:{f(){ const R=pick([100,200,300,400,500,1000]), d=pick([-3,-2,-1,1,2,3]), n=R+d, k=ri(3,9), v=n*k, c=Math.abs(d*k);
   return mmQ("arrondi",nf(n)+" × "+k+" = ?",v,[R*k-d*k,v+10,v-10,R*k],[nf(n)+" ≈ "+nf(R)+".",nf(R)+" × "+k+" = "+nf(R*k)+".","Correction : "+Math.abs(d)+" × "+k+" = "+c+(d<0?" en trop":" à ajouter")+".",nf(R*k)+(d<0?" − ":" + ")+c+" = "+nf(v)+"."]); }},
 id:{f(){ const t=Math.random();
   if(t<0.35){ const d=ri(1,9), n=d*10+5, v=n*n; return mmQ("id",n+"² = ?",v,[v+100,v-100,d*d*100+25,v+50],["Finit par 5 : "+d+" × "+(d+1)+" = "+d*(d+1)+".","Puis on écrit 25.","→ "+nf(v)+"."]); }
   if(t<0.7){ const m=pick([20,30,40,50,60,70,80]), k=ri(1,5), v=(m-k)*(m+k); return mmQ("id",(m-k)+" × "+(m+k)+" = ?",v,[m*m,m*m+k*k,v+10,v-2*k],["= ("+m+" − "+k+") × ("+m+" + "+k+") = "+m+"² − "+k+"².",nf(m*m)+" − "+k*k+" = "+nf(v)+"."]); }
   const m=pick([30,40,50,60,70,80,90]), k=ri(1,3), sg=pick([1,-1]), n=m+sg*k, v=n*n;
   return mmQ("id",n+"² = ?",v,[m*m+k*k,m*m+sg*m*k+k*k,v+10,v-10],["("+m+(sg>0?" + ":" − ")+k+")² = "+m+"² "+(sg>0?"+":"−")+" 2 × "+m+" × "+k+" + "+k+"².",nf(m*m)+(sg>0?" + ":" − ")+2*m*k+" + "+k*k+" = "+nf(v)+"."]); }},
 p10:{f(){ const B=pick([40,60,80,120,140,160,180,220,240,260,280,320,360,420,480,520,640,720,840]), P=pick([5,15,25,35,45,55,65,75,85,95]), a=Math.floor(P/10), d=B/10, h=B/20, v=a*d+h;
   return mmQ("p10",P+" % de "+B+" = ?",v,[v+h,v-h,v+d,a*d,(P+10)*B/100],["10 % de "+B+" = "+nf(d)+".",(a?a+" × 10 % = "+nf(a*d)+" ; ":"")+"5 % = la moitié de 10 % = "+nf(h)+".",(a?nf(a*d)+" + "+nf(h)+" = ":"→ ")+nf(v)+"."]); }},
 frac:{f(){ const t=pick([0,1,2,3]);
   if(t===0){ const k=ri(8,60), x=5*k, v=4*k; return mmQ("frac","Après une hausse de 25 %, un prix vaut "+nf(x)+" €. Prix de départ (en €) ?",v,[x*0.75,x-25,v+5,v-4],["Revenir en arrière : ÷ 1,25 = × 0,8 = × 4/5.",nf(x)+" ÷ 5 = "+k+".","× 4 = "+nf(v)+" €."]); }
   if(t===1){ const k=ri(5,50), x=6*k, v=5*k; return mmQ("frac","Prix TTC "+nf(x)+" € avec une TVA de 20 %. Prix HT (en €) ?",v,[x*0.8,x-20,v+5,v-k/2],["÷ 1,2 = × 5/6.",nf(x)+" ÷ 6 = "+k+".","× 5 = "+nf(v)+" €."]); }
   if(t===2){ const k=ri(6,50), x=4*k, v=5*k; return mmQ("frac","Après une baisse de 20 %, un prix vaut "+nf(x)+" €. Prix de départ (en €) ?",v,[x*1.2,x+20,v+4,v-5],["÷ 0,8 = × 1,25 = × 5/4.",nf(x)+" ÷ 4 = "+k+".","× 5 = "+nf(v)+" €."]); }
   const k=ri(6,50), x=3*k, v=4*k; return mmQ("frac","Après une baisse de 25 %, un prix vaut "+nf(x)+" €. Prix de départ (en €) ?",v,[x*1.25,x+25,v+3,v-4],["÷ 0,75 = × 4/3.",nf(x)+" ÷ 3 = "+k+".","× 4 = "+nf(v)+" €."]); }},
 cm:{f(){ const F={10:[11,10],20:[6,5],25:[5,4],50:[3,2],"-10":[9,10],"-20":[4,5],"-25":[3,4],"-50":[1,2]};
   const ks=Object.keys(F); let a,b; do{ a=pick(ks); b=pick(ks); }while(a===b);
   const A=+a, Bv=+b, g=Math.round(((100+A)*(100+Bv)-10000))/100, pf=x=>(x>0?"+":x<0?"−":"")+nf(Math.abs(x))+" %", ef=x=>(x>0?"+":"−")+Math.abs(x)+" %";
   const [n1,d1]=F[a], [n2,d2]=F[b], cmv=(100+A)*(100+Bv)/10000, gcd=(x,y)=>y?gcd(y,x%y):x, N=n1*n2, D=d1*d2, G=gcd(N,D), fr=D/G===1?"":" = "+(N/G)+"/"+(D/G);
   return mmQ("cm",ef(A)+" puis "+ef(Bv)+" : évolution globale ?",g,[A+Bv,-g,g+(g>=0?5:-5),A,Bv],["En fractions : "+n1+"/"+d1+" × "+n2+"/"+d2+".","= "+N+"/"+D+fr+" = "+nf(cmv)+".","→ "+pf(g)+". On multiplie, on n’additionne pas."],pf); }},
 conv:{f(){ if(Math.random()<0.5){ const k=ri(1,10), v=18*k; return mmQ("conv",v+" km/h = ? m/s",5*k,[Math.round(v/3),5*k+5,10*k,v/2],["km/h → m/s : × 5 ÷ 18.",v+" ÷ 18 = "+k+".","× 5 = "+5*k+" m/s."]); }
   const S=pick([24,36,48,60,72,84,96,120]), M=pick([10,15,20,30,40,45]), fr={10:"1/6",15:"1/4",20:"1/3",30:"1/2",40:"2/3",45:"3/4"}[M], d=S*M/60;
   return mmQ("conv","À "+S+" km/h, quelle distance (en km) parcourt-on en "+M+" min ?",d,[S*M/100,d+S/12,d*2,S/M*10],[M+" min = "+fr+" h.",S+" × "+fr+" = "+nf(d)+" km."]); }},
 ecart:{f(){ if(Math.random()<0.5){ const B=pick([40,50,60,70,80,120,150]); const dv=[0,0,0,0].map(()=>ri(-5,5)), s4=dv.reduce((x,y)=>x+y,0), okd=[]; for(let d=-5;d<=5;d++) if(((s4+d)%5+5)%5===0) okd.push(d); dv.push(pick(okd));
     const xs=dv.map(d=>B+d), s=dv.reduce((x,y)=>x+y,0), v=B+s/5, sd=d=>(d>0?"+":d<0?"−":"")+Math.abs(d);
     return mmQ("ecart","Moyenne de "+xs.join(", ")+" ?",v,[B,v+1,v-1,v+2],["Base "+B+" : écarts "+dv.map(sd).join(", ")+".","Somme des écarts : "+sd(s)+" → ÷ 5 = "+sd(s/5)+".",B+" "+(s>=0?"+ ":"− ")+Math.abs(s/5)+" = "+v+"."]); }
   const n=pick([3,4,5,9]), M=ri(10,14), d=pick([1,2]), v=M+d+n*d;
   return mmQ("ecart",n+" notes ont une moyenne de "+M+". Quelle note ajouter pour que la moyenne passe à "+(M+d)+" ?",v,[M+d,M+2*d,v+d,v-1],["La nouvelle note vaut la nouvelle moyenne ("+(M+d)+").","Plus "+d+" point"+(d>1?"s":"")+" pour chacune des "+n+" anciennes notes : + "+n*d+".",(M+d)+" + "+n*d+" = "+v+"."]); }},
 unite:{f(){ const a=ri(13,89), b=ri(13,89), v=a*b, u=(a%10)*(b%10)%10, used=[u], ds=[];
   for(const dl of shuffle([1,2,3,4,5,6,7,8,9,-1,-2,-3,-4,-5,-6,-7,-8,-9])){ const x=v+dl, ux=((x%10)+10)%10; if(used.indexOf(ux)<0&&x>0){ used.push(ux); ds.push(x); } if(ds.length===4) break; }
   return mmQ("unite",a+" × "+b+" = ?",v,ds,["Unités seulement : "+(a%10)+" × "+(b%10)+" = "+(a%10)*(b%10)+" → finit par "+u+".","Un seul choix finit par "+u+" : "+nf(v)+"."]); }}
};
/* ---------- Compléments du programme ---------- */
Object.assign(TECH,{
 tables:{n:"Tables 11 à 20, carrés, cubes",r:"a × b (a entre 11 et 19) = a × 10 + a × (b − 10). Carré : n² = (n − d)(n + d) + d², en choisissant d pour tomber sur une dizaine. Cubes à connaître jusqu’à 12³ = 1 728.",demo:["23² ?","= 20 × 26 + 3²","= 520 + 9 = 529"],drill:"tables"},
 secdeg:{n:"Second degré sans résoudre",r:"Pour ax² + bx + c = 0 : somme des solutions = −b/a, produit = c/a. Si a = 1, cherche deux nombres de somme −b et de produit c. Nombre de solutions : signe de Δ = b² − 4ac.",demo:["x² − 7x + 10 = 0 ?","Somme 7, produit 10","2 et 5"],drill:"secdeg"},
 unites:{n:"Unités : longueurs, aires, volumes",r:"Longueurs : × 10 par cran. Aires : × 100 par cran (1 m² = 10 000 cm²). Volumes : × 1 000 par cran (1 m³ = 1 000 L, 1 L = 1 dm³ = 1 000 cm³). Durées : × 60, jamais × 100.",demo:["2,5 m² en cm² ?","1 m² = 100 × 100 cm² = 10 000 cm²","2,5 × 10 000 = 25 000 cm²"],drill:"unites"},
 renc:{n:"Combien de rencontres ?",r:"n personnes qui se serrent la main une fois : n(n − 1) ÷ 2. Championnat aller-retour : n(n − 1). Diagonales d’un polygone à n côtés : n(n − 3) ÷ 2.",demo:["12 personnes, une poignée de main chacune avec chaque autre ?","12 × 11 = 132","÷ 2 (chaque poignée comptée deux fois) = 66"],drill:"renc"},
 "cm-ferme":{n:"Question fermée : un « non » ferme suffit",r:"Quand la question appelle oui ou non (x est-il pair ? A > B ?), une information suffit si elle donne toujours la même réponse, même si cette réponse est « non ». Elle ne suffit pas si les deux réponses restent possibles.",demo:["x est-il pair ? (1) x = 2y + 1, y entier","x est toujours impair","Réponse certaine « non » → (1) suffit"]},
 mult:{n:"Multiples cachés (7, 11, 13, 17, 19)",r:"91, 119, 133, 143, 187, 209, 221, 247, 299, 323 ont l’air premiers et ne le sont pas. Après 2, 3 et 5, essaie 7, 11, 13, 17, 19 : la division tombe vite.",demo:["221 ?","Ni 2, ni 3, ni 5, ni 7, ni 11","221 ÷ 13 = 17 → 13 × 17"],drill:"mult"},
 lc:{n:"Séries doubles lettre-chiffre",r:"Sépare les deux séries : les lettres (converties en rangs avec EJOTY) d’un côté, les nombres de l’autre. Chacune a sa propre règle.",demo:["B3, E5, H7, K9, ?","Lettres : 2, 5, 8, 11 (+3) → 14 = N","Nombres : 3, 5, 7, 9 (+2) → 11","N11"],drill:"lc"},
 sep:{n:"Séparations",r:"Un terme peut cacher plusieurs nombres collés : 416 = 4 | 16. Coupe chaque terme et cherche la relation entre les morceaux (somme, produit, carré, cube).",demo:["24, 39, 416, 525, ?","2 | 4, 3 | 9, 4 | 16, 5 | 25","À droite : le carré de gauche","6 | 36 → 636"],drill:"sep"},
 expr:{n:"Expressions : mythologie, Bible, tournures anciennes",r:"Beaucoup d’expressions viennent de la mythologie grecque ou de la Bible : connaître l’histoire d’origine donne le sens sans hésiter.",demo:["« Tomber de Charybde en Scylla »","Deux monstres de part et d’autre d’un détroit","Éviter un danger pour tomber dans un pire"],drill:"expr"}
});
["cm-ent","cm-arith","cm-alg"].forEach(k=>{ TMAP[k]=["cm-ferme"].concat(TMAP[k]||[]); });
TMAP.eqn=TMAP.eqn.concat(["secdeg"]); TMAP.denb=TMAP.denb.concat(["renc"]); TMAP.pow=["tables"].concat(TMAP.pow); TMAP.geo=TMAP.geo.concat(["unites"]);
TMAP["l-num"]=TMAP["l-num"].concat(["mult","sep"]); TMAP["l-let"]=["lc"].concat(TMAP["l-let"]); TMAP["e-expr"]=["expr"];

function withM(o){ o.m=o.sc.s.join(" "); return o; }
function mkS(ans,ds){ const set=[ans]; ds.forEach(d=>{ if(d&&set.indexOf(d)<0&&set.length<5) set.push(d); }); const c=shuffle(set); return {c,a:c.indexOf(ans)}; }
function sQ(id,q,ans,ds,steps){ const o=mkS(ans,ds); return {q,c:o.c,a:o.a,m:steps.join(" "),k:"mm-"+id,sc:{t:[id],s:steps}}; }
const sgn=n=>n<0?"−"+Math.abs(n):String(n);
function poly(a,b,c){ let t=(a===1?"":a===-1?"−":sgn(a))+"x²"; if(b) t+=(b>0?" + ":" − ")+(Math.abs(b)===1?"":Math.abs(b))+"x"; if(c) t+=(c>0?" + ":" − ")+Math.abs(c); return t+" = 0"; }
const LET=n=>String.fromCharCode(64+n);
const PRIMES=[7,11,13,17,19,23];
const isPrime=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
/* Expressions : sens rédigés pour ce site. o = origine, quand elle est bien établie. */
var EXPR=[
 {e:"avoir un talon d’Achille",d:"avoir un point faible",o:"Mythologie grecque : Achille était invulnérable, sauf au talon."},
 {e:"tomber de Charybde en Scylla",d:"échapper à un danger pour tomber dans un pire",o:"Odyssée : deux monstres gardaient les deux rives d’un détroit."},
 {e:"ouvrir la boîte de Pandore",d:"déclencher une série de malheurs",o:"Mythologie grecque : Pandore libère tous les maux de l’humanité."},
 {e:"un travail de Sisyphe",d:"une tâche sans fin, toujours à recommencer",o:"Mythologie grecque : Sisyphe pousse un rocher qui redescend sans cesse."},
 {e:"une épée de Damoclès",d:"une menace qui peut s’abattre à tout moment",o:"Antiquité grecque : une épée suspendue par un crin au-dessus de Damoclès."},
 {e:"le fil d’Ariane",d:"ce qui guide pour sortir d’une situation compliquée",o:"Mythologie grecque : le fil qui permet à Thésée de sortir du Labyrinthe."},
 {e:"le supplice de Tantale",d:"voir ce qu’on désire sans jamais pouvoir l’atteindre",o:"Mythologie grecque : l’eau et les fruits se dérobent à Tantale."},
 {e:"un cheval de Troie",d:"un piège introduit chez l’adversaire sous une apparence inoffensive",o:"Guerre de Troie : des soldats cachés dans un cheval de bois."},
 {e:"être médusé",d:"être figé de stupeur",o:"Mythologie grecque : le regard de Méduse pétrifiait."},
 {e:"une odyssée",d:"un long voyage plein de péripéties",o:"L’Odyssée d’Homère raconte le retour mouvementé d’Ulysse."},
 {e:"un mentor",d:"un guide, un conseiller expérimenté",o:"Odyssée : Mentor est le conseiller de Télémaque."},
 {e:"dans les bras de Morphée",d:"endormi",o:"Mythologie grecque : Morphée, dieu des rêves."},
 {e:"jouer les Cassandre",d:"annoncer des malheurs sans être cru",o:"Mythologie grecque : Cassandre prédit la chute de Troie, personne ne la croit."},
 {e:"nettoyer les écuries d’Augias",d:"remettre de l’ordre dans une situation très corrompue",o:"Un des travaux d’Héraclès."},
 {e:"une victoire à la Pyrrhus",d:"une victoire si coûteuse qu’elle ressemble à une défaite",o:"Antiquité : Pyrrhus, roi d’Épire, vainc Rome au prix de lourdes pertes."},
 {e:"le chant des sirènes",d:"une tentation trompeuse et dangereuse",o:"Odyssée : les sirènes attirent les marins vers les récifs."},
 {e:"s’en laver les mains",d:"refuser toute responsabilité",o:"Évangiles : Ponce Pilate se lave les mains avant la condamnation de Jésus."},
 {e:"un baiser de Judas",d:"une marque d’affection qui cache une trahison",o:"Évangiles : Judas désigne Jésus par un baiser."},
 {e:"un bouc émissaire",d:"une personne qu’on accuse des fautes des autres",o:"Bible (Lévitique) : un bouc chargé symboliquement des fautes du peuple."},
 {e:"jeter la première pierre",d:"être le premier à accuser",o:"Évangile selon Jean : celui qui n’a jamais péché peut jeter la première pierre."},
 {e:"vieux comme Mathusalem",d:"très vieux",o:"Genèse : Mathusalem aurait vécu 969 ans."},
 {e:"un jugement de Salomon",d:"une décision équitable et habile",o:"Bible : le roi Salomon départage deux mères."},
 {e:"séparer le bon grain de l’ivraie",d:"distinguer le bon du mauvais",o:"Évangile selon Matthieu : une parabole sur la moisson."},
 {e:"un colosse aux pieds d’argile",d:"une puissance qui paraît solide mais reste fragile",o:"Livre de Daniel : une statue géante aux pieds d’argile."},
 {e:"pleurer comme une Madeleine",d:"pleurer abondamment",o:"Évangiles : Marie-Madeleine en pleurs aux pieds de Jésus."},
 {e:"vendre son droit d’aînesse pour un plat de lentilles",d:"sacrifier un bien précieux pour un avantage dérisoire",o:"Genèse : Ésaü cède son droit d’aînesse à Jacob."},
 {e:"adorer le veau d’or",d:"vénérer l’argent et la richesse",o:"Exode : les Hébreux adorent une idole en or."},
 {e:"rendre à César ce qui est à César",d:"rendre à chacun ce qui lui revient",o:"Évangiles : réponse de Jésus sur l’impôt."},
 {e:"c’est la tour de Babel",d:"un lieu de confusion où personne ne se comprend",o:"Genèse : les bâtisseurs de Babel se retrouvent à parler des langues différentes."},
 {e:"prendre la poudre d’escampette",d:"s’enfuir",o:"Tournure ancienne."},
 {e:"tirer le diable par la queue",d:"avoir des difficultés d’argent",o:"Tournure ancienne."},
 {e:"payer rubis sur l’ongle",d:"payer comptant et intégralement",o:"Tournure ancienne."},
 {e:"être dans ses petits souliers",d:"être mal à l’aise",o:"Tournure ancienne."},
 {e:"avoir maille à partir avec quelqu’un",d:"avoir un différend avec quelqu’un",o:"Tournure ancienne : la maille était une petite pièce de monnaie, « partir » voulait dire partager."},
 {e:"faire des gorges chaudes de quelque chose",d:"s’en moquer ouvertement",o:"Tournure ancienne."},
 {e:"battre la campagne",d:"divaguer, déraisonner",o:"Tournure ancienne."},
 {e:"faire florès",d:"obtenir un grand succès",o:"Tournure ancienne."},
 {e:"au pied levé",d:"sans préparation, à l’improviste",o:"Tournure ancienne."},
 {e:"tenir le haut du pavé",d:"occuper le premier rang",o:"Tournure ancienne."},
 {e:"mettre la puce à l’oreille",d:"éveiller les soupçons",o:"Tournure ancienne."},
 {e:"à la bonne franquette",d:"simplement, sans cérémonie",o:"Tournure ancienne."}
];
Object.assign(MM,{
 tables:{f(){ const t=Math.random();
   if(t<0.45){ const a=ri(11,19), b=ri(12,19), u=b-10, v=a*b; return mmQ("tables",a+" × "+b+" = ?",v,[v+a,v-a,v+10,v-10,a*(b+1)],[a+" × "+b+" = "+a+" × 10 + "+a+" × "+u+".",nf(a*10)+" + "+nf(a*u)+" = "+nf(v)+"."]); }
   if(t<0.8){ const n=pick([11,12,13,14,15,16,17,18,19,21,22,23,24,25]), u=n%10, d=u<=5?u:10-u, lo=n-d, hi=n+d, v=n*n;
     return mmQ("tables",n+"² = ?",v,[v+n,v-n,v+10,v-10,lo*hi],[n+"² = ("+n+" − "+d+") × ("+n+" + "+d+") + "+d+"².",lo+" × "+hi+" = "+nf(lo*hi)+", puis + "+d*d+" = "+nf(v)+"."]); }
   const n=ri(3,12), v=n*n*n; return mmQ("tables",n+"³ = ?",v,[n*n*(n-1),v+n*n,v-n*n,(n+1)*(n+1)*(n+1),3*n*n],[n+"³ = "+n+"² × "+n+" = "+(n*n)+" × "+n+".","= "+nf(v)+"."]); }},
 secdeg:{f(){ const t=Math.random();
   if(t<0.5){ let r1,r2; do{ r1=ri(-9,9); r2=ri(-9,9); }while(r1===r2||!r1||!r2); if(r1>r2){ const x=r1; r1=r2; r2=x; }
     const S=r1+r2, P=r1*r2, pr=(a,b)=>{ if(a>b){ const x=a; a=b; b=x; } return sgn(a)+" et "+sgn(b); };
     return sQ("secdeg","Solutions de "+poly(1,-S,P)+" ?",pr(r1,r2),[pr(-r1,-r2),pr(r1,-r2),pr(-r1,r2),pr(r1+1,r2+1),pr(r1-1,r2-1),pr(S,P)],["Lecture directe de x² − Sx + P : somme des solutions "+sgn(S)+", produit "+sgn(P)+".","Deux nombres de somme "+sgn(S)+" et de produit "+sgn(P)+" : "+pr(r1,r2)+".","Contrôle : "+sgn(r1)+" × "+sgn(r2)+" = "+sgn(P)+" ✓."]); }
   if(t<0.8){ const a=pick([1,2,3]); let r1,r2; do{ r1=ri(-6,6); r2=ri(-6,6); }while(r1===r2||!r1||!r2); const b=-a*(r1+r2), c=a*r1*r2, sum=Math.random()<0.5, v=sum?r1+r2:r1*r2;
     return mmQ("secdeg",(sum?"Somme":"Produit")+" des solutions de "+poly(a,b,c)+" ?",v,sum?[-v,c/a,-c/a,v+1,v-1]:[-v,-b/a,b/a,v+1,v-1],["Pas besoin de résoudre : somme = −b/a, produit = c/a.","Ici a = "+sgn(a)+", b = "+sgn(b)+", c = "+sgn(c)+".",(sum?"Somme = "+sgn(-b)+" ÷ "+sgn(a):"Produit = "+sgn(c)+" ÷ "+sgn(a))+" = "+sgn(v)+"."]); }
   let b=ri(-8,8), c; if(Math.random()<0.3&&b%2===0){ c=(b/2)*(b/2); } else c=ri(-10,12); const D=b*b-4*c, ans=D>0?"Deux":D===0?"Une seule":"Aucune";
   const CH=["Aucune","Une seule","Deux","Trois","Une infinité"]; return withM({q:"Combien de solutions réelles pour "+poly(1,b,c)+" ?",c:CH,a:CH.indexOf(ans),k:"mm-secdeg",sc:{t:["secdeg"],s:["Δ = b² − 4ac = "+(b*b)+" − "+(4*c<0?"(−"+Math.abs(4*c)+")":4*c)+" = "+sgn(D)+".",D>0?"Δ > 0 → deux solutions.":D===0?"Δ = 0 → une seule solution.":"Δ < 0 → aucune solution réelle.","Un second degré n’a jamais trois solutions ni une infinité."]}}); }},
 unites:{f(){ const t=pick([0,1,2,3,4,5,6,7]);
   if(t===0){ const x=pick([0.5,1.2,2.5,3.4,0.75,0.06]), v=Math.round(x*10000); return mmQ("unites",nf(x)+" m² = ? cm²",v,[x*100,x*1000,x*100000,x*10],["1 m = 100 cm → 1 m² = 100 × 100 = 10 000 cm².",nf(x)+" × 10 000 = "+nf(v)+" cm²."]); }
   if(t===1){ const x=pick([0.75,0.25,1.5,2.4,0.08]), v=Math.round(x*1000); return mmQ("unites",nf(x)+" L = ? cm³",v,[x*100,x*10,x*10000,x*100000],["1 L = 1 dm³ = 1 000 cm³.",nf(x)+" × 1 000 = "+nf(v)+" cm³."]); }
   if(t===2){ const v=pick([3.6,0.45,1.25,12,0.8]), x=Math.round(v*1000); return mmQ("unites",nf(x)+" cm³ = ? L",v,[v*10,v/10,v*100,v*1000],["1 000 cm³ = 1 L.",nf(x)+" ÷ 1 000 = "+nf(v)+" L."]); }
   if(t===3){ const x=pick([1.2,0.5,3,2.75,0.04]), v=Math.round(x*10000); return mmQ("unites",nf(x)+" ha = ? m²",v,[x*100,x*1000,x*100000,x*1000000],["1 ha = 1 hm² = 100 m × 100 m = 10 000 m².",nf(x)+" × 10 000 = "+nf(v)+" m²."]); }
   if(t===4){ const x=pick([0.1,0.2,0.3,0.4,0.6,0.75,1.25,1.5,2.4]), v=Math.round(x*60); return mmQ("unites",nf(x)+" h = ? min",v,[Math.round(x*100),v+6,v-6,v*2],["1 h = 60 min, pas 100.",nf(x)+" × 60 = "+v+" min."]); }
   if(t===5){ const v=pick([7.5,2.5,4.5,12.5,1.5]), x=Math.round(v*60); return mmQ("unites",x+" s = ? min",v,[x/100,Math.floor(v)+0.3,v*10,v+1],["1 min = 60 s.",x+" ÷ 60 = "+nf(v)+" min (soit "+Math.floor(v)+" min 30 s)."]); }
   if(t===6){ const x=pick([0.5,2,1.5,0.25,3.2]), v=Math.round(x*1000000); return mmQ("unites",nf(x)+" km² = ? m²",v,[x*1000,x*10000,x*100000,x*10000000],["1 km = 1 000 m → 1 km² = 1 000 × 1 000 = 1 000 000 m².",nf(x)+" × 1 000 000 = "+nf(v)+" m²."]); }
   const x=pick([2.4,0.5,1.25,3,0.08]), v=Math.round(x*1000); return mmQ("unites",nf(x)+" m³ = ? L",v,[x*10,x*100,x*10000,x],["1 m³ = 1 000 dm³ = 1 000 L.",nf(x)+" × 1 000 = "+nf(v)+" L."]); }},
 renc:{f(){ const t=pick([0,0,1,2,3]);
   if(t===0){ const n=ri(6,30), v=n*(n-1)/2; return mmQ("renc",n+" personnes se serrent la main, une fois chacune avec chaque autre. Combien de poignées de main ?",v,[n*(n-1),n*n,n*(n+1)/2,(n-1)*(n-2)/2],["Chacun serre "+(n-1)+" mains : "+n+" × "+(n-1)+" = "+n*(n-1)+".","Chaque poignée est comptée deux fois : ÷ 2 = "+v+"."]); }
   if(t===1){ const n=ri(6,20), v=n*(n-1); return mmQ("renc","Championnat de "+n+" équipes, matchs aller et retour. Combien de matchs ?",v,[v/2,n*n,(n-1)*(n-1),v+n],["Chaque équipe reçoit les "+(n-1)+" autres une fois.",n+" × "+(n-1)+" = "+v+" matchs."]); }
   if(t===2){ const n=ri(5,15), v=n*(n-3)/2; return mmQ("renc","Combien de diagonales a un polygone à "+n+" côtés ?",v,[n*(n-3),n*(n-1)/2,n*(n-2)/2,v+n],["Chaque sommet se relie à "+(n-3)+" sommets non voisins.",n+" × "+(n-3)+" ÷ 2 = "+v+"."]); }
   const n=ri(6,20), H=n*(n-1)/2; return mmQ("renc","Il y a eu "+H+" poignées de main, chacun serrant une fois la main de chaque autre. Combien de personnes ?",n,[n-1,n+1,2*n,n+2],["n(n − 1) = 2 × "+H+" = "+2*H+".","Deux entiers consécutifs de produit "+2*H+" : "+(n-1)+" × "+n+" → "+n+" personnes."]); }},
 mult:{f(){ if(Math.random()<0.6){ let p,q; do{ p=pick(PRIMES); q=pick(PRIMES); }while(p>q||p*q>400); const N=p*q, pr=(a,b)=>a+" × "+b, ds=[];
     const pool=[3].concat(PRIMES); for(const a of pool) for(const b of pool) if(a<=b&&a*b!==N&&Math.abs(a*b-N)<90) ds.push(pr(a,b)); ds.sort(()=>Math.random()-0.5);
     const sd=String(N).split("").reduce((x,y)=>x+ +y,0);
     return sQ("mult",N+" = ?",pr(p,q),ds.concat([pr(p,q+2),pr(p+2,q),pr(p,q-2)]),["Ni 2 (impair), ni 3 (somme des chiffres "+sd+"), ni 5.","Essaie 7, 11, 13, 17… : "+N+" ÷ "+p+" = "+q+".","→ "+pr(p,q)+"."]); }
   let p,q; do{ p=pick(PRIMES); q=pick(PRIMES); }while(p>q||p*q>400||p*q<60); const N=p*q, pr=[]; for(let x=N-40;x<=N+40;x++) if(isPrime(x)) pr.push(x); const ds=shuffle(pr).slice(0,4).map(String);
   return sQ("mult","Lequel de ces nombres n’est pas premier ?",String(N),ds,["Les autres choix sont premiers. Le piège : un nombre impair qui « a l’air » premier.",N+" = "+p+" × "+q+"."]); }},
 lc:{f(){ let L0,dl; do{ L0=ri(1,8); dl=ri(1,4); }while(L0+4*dl>26); const same=Math.random()<0.3, n0=same?L0:ri(1,9), dn=same?dl:ri(2,6);
   const T=i=>LET(L0+i*dl)+(n0+i*dn), L4=L0+4*dl, n4=n0+4*dn, ans=LET(L4)+n4, ds=[LET(L4)+(n4+dn),L4<26?LET(L4+1)+n4:null,LET(L4-1)+n4,LET(L4)+(n4-1),L4+dl<=26?LET(L4+dl)+(n4+dn):null,LET(L4)+(n4+1)];
   return sQ("lc",[0,1,2,3].map(T).join(", ")+", ?",ans,ds,["Lettres : "+[0,1,2,3].map(i=>LET(L0+i*dl)).join(", ")+" → rangs "+[0,1,2,3].map(i=>L0+i*dl).join(", ")+" (+"+dl+") → "+L4+" = "+LET(L4)+".","Nombres : "+[0,1,2,3].map(i=>n0+i*dn).join(", ")+" (+"+dn+") → "+n4+(same?" (le nombre est le rang de la lettre)":"")+".","→ "+ans+"."]); }},
 sep:{f(){ const t=pick([0,0,1,2,3]); let terms, next, ds, rule, cut;
   if(t===0){ const s=ri(2,5); const f=n=>String(n)+String(n*n); terms=[0,1,2,3].map(i=>f(s+i)); const n=s+4; next=f(n); ds=[String(n)+String((n+1)*(n+1)),String(n+1)+String(n*n),String(n)+String(n*n*n),String(n)+String(n*n+n),String(n-1)+String(n*n)]; rule="À droite : le carré du nombre de gauche."; cut=[0,1,2,3,4].map(i=>(s+i)+" | "+(s+i)*(s+i)); }
   else if(t===1){ const s=ri(2,4); const f=n=>String(n)+String(n*n*n); terms=[0,1,2,3].map(i=>f(s+i)); const n=s+4; next=f(n); ds=[String(n)+String(n*n),String(n+1)+String(n*n*n),String(n)+String((n+1)*(n+1)*(n+1)),String(n)+String(n*n*n+n)]; rule="À droite : le cube du nombre de gauche."; cut=[0,1,2,3,4].map(i=>(s+i)+" | "+(s+i)**3); }
   else if(t===2){ const s=ri(2,5); const f=a=>String(a)+String(a+1)+String(a*(a+1)); terms=[0,1,2,3].map(i=>f(s+i)); const a=s+4; next=f(a); ds=[String(a)+String(a+1)+String(2*a+1),String(a+1)+String(a+2)+String((a+1)*(a+2)),String(a)+String(a+1)+String(a*(a+1)+1),String(a)+String(a+2)+String(a*(a+2))]; rule="Le dernier morceau est le produit des deux premiers."; cut=[0,1,2,3,4].map(i=>(s+i)+" | "+(s+i+1)+" | "+(s+i)*(s+i+1)); }
   else { const s=ri(2,5), d=ri(1,3); const f=a=>String(a)+String(a-d)+String(2*a-d); terms=[0,1,2,3].map(i=>f(s+d+i)); const a=s+d+4; next=f(a); ds=[String(a)+String(a-d)+String(a*(a-d)),String(a+1)+String(a-d+1)+String(2*a-2*d+2),String(a)+String(a-d)+String(2*a-d+1),String(a)+String(a-d+1)+String(2*a-d+1)]; rule="Le dernier morceau est la somme des deux premiers."; cut=[0,1,2,3,4].map(i=>(s+d+i)+" | "+(s+i)+" | "+(2*(s+d+i)-d)); }
   return sQ("sep",terms.join(", ")+", ?",next,ds.filter(x=>x!==next),["Coupe chaque terme : "+cut.slice(0,4).join(", ")+".",rule,"Suivant : "+cut[4]+" → "+next+"."]); }},
 expr:{f(){ const it=pick(EXPR), others=shuffle(EXPR.filter(x=>x!==it)).slice(0,4);
   if(Math.random()<0.6) return sQ("expr","« "+it.e.charAt(0).toUpperCase()+it.e.slice(1)+" » signifie :",it.d,others.map(x=>x.d),[it.o,"Sens : "+it.d+"."]);
   return sQ("expr","Quelle expression signifie « "+it.d+" » ?",it.e,others.map(x=>x.e),[it.o,"→ « "+it.e+" »."]); }}
});
var MM_N={x25:"× 5, × 25, × 125",x9:"× 9, × 11, × 99",arrondi:"Arrondir puis corriger",id:"Carrés et identités",p10:"Découper un pourcentage",frac:"Diviser par 1,25 · 1,2 · 0,8",cm:"Évolutions successives",conv:"Conversions éclair",ecart:"Moyennes par les écarts",unite:"Éliminer par le dernier chiffre",tables:"Tables 11 à 20, carrés, cubes",
 secdeg:"Équation du second degré",unites:"Unités : aires, volumes, durées",renc:"Combien de rencontres ?",mult:"Multiples cachés",lc:"Séries doubles lettre-chiffre",sep:"Séparations",expr:"Expressions et proverbes"};
/* Section d'affichage et sous-test de chaque série */
var MM_G={secdeg:[2,"prog"],unites:[2,"prog"],renc:[2,"prog"],mult:[6,"prog"],lc:[6,"prog"],sep:[6,"prog"],expr:[5,"prog"]};
Object.keys(MM).forEach(id=>{ const g=MM_G[id]||[2,"calc"]; MM[id].st=g[0]; MM[id].g=g[1]; TYPES["mm-"+id]={st:g[0],mm:true,n:(g[0]===2?"Calcul · ":g[0]===6?"Logique · ":"Expression · ")+MM_N[id],r:TECH[id].r,v:"Refais une série de 10 jusqu’à tout réussir en moins de 20 s par question."}; });


/* ---------- Raisonnement et Expression : négations, registres, vocabulaire ---------- */
Object.assign(TECH,{
 neg:{n:"Négations et implications",r:"La contraposée (si non B, alors non A) est toujours vraie ; la réciproque et l’inverse ne le sont pas. Nier « tous » donne « au moins un… ne… pas », jamais « aucun ».",demo:["« Tous les dossiers sont complets » : négation ?","Un seul contre-exemple suffit","→ « Au moins un dossier n’est pas complet »"],drill:"neg"},
 registres:{n:"Registres de langue",r:"Soutenu (écrit, recherché), courant (neutre), familier (oral, relâché). Au TAGE MAGE, la bonne reformulation garde le registre du texte de départ.",demo:["« se marrer » : quel registre ?","Familier","Courant : rire. Soutenu : s’esclaffer"],drill:"registres"},
 vocab:{n:"Vocabulaire soutenu",r:"Les mots rares tombent souvent en reformulation et en compréhension. Apprends-les par petites séries, avec une définition courte et un exemple.",demo:["« Laconique » ?","Laconisme → peu de mots","Qui s’exprime en peu de mots"],drill:"vocab"}
});
TMAP["r-deduc"]=["neg"].concat(TMAP["r-deduc"]); TMAP["r-syllo"]=TMAP["r-syllo"].concat(["neg"]); TMAP["e-lex"]=TMAP["e-lex"].concat(["vocab"]); TMAP["e-reform"]=TMAP["e-reform"].concat(["registres","vocab"]);
const cap=x=>x.charAt(0).toUpperCase()+x.slice(1), sis=p=>(/^ils? /.test(p)?"s’":"si ")+p;
var NEG_Q=[{n:"dossier",np:"dossiers",a:"complet",ap:"complets"},{n:"candidat",np:"candidats",a:"admis",ap:"admis"},{n:"train",np:"trains",a:"à l’heure",ap:"à l’heure"},{n:"produit",np:"produits",a:"conforme",ap:"conformes"},{n:"compte",np:"comptes",a:"validé",ap:"validés"},{n:"magasin",np:"magasins",a:"ouvert",ap:"ouverts"}];
var NEG_I=[{a:"il pleut",na:"il ne pleut pas",b:"le match est annulé",nb:"le match n’est pas annulé"},{a:"le stock est vide",na:"le stock n’est pas vide",b:"on passe commande",nb:"on ne passe pas commande"},{a:"un client se plaint",na:"aucun client ne se plaint",b:"le gérant répond",nb:"le gérant ne répond pas"},{a:"le train a du retard",na:"le train n’a pas de retard",b:"les voyageurs sont remboursés",nb:"les voyageurs ne sont pas remboursés"},{a:"la note dépasse 15",na:"la note ne dépasse pas 15",b:"l’élève reçoit les félicitations",nb:"l’élève ne reçoit pas les félicitations"}];
var REG=[["une demeure","une maison","une baraque"],["dérober","voler","piquer"],["un ouvrage","un livre","un bouquin"],["s’esclaffer","rire","se marrer"],["une automobile","une voiture","une bagnole"],["être las","être fatigué","être crevé"],["importuner","déranger","embêter"],["se vêtir","s’habiller","se fringuer"],["converser","discuter","papoter"],["choir","tomber","se casser la figure"],["s’égarer","se perdre","se paumer"],["craindre","avoir peur","avoir la trouille"],["congédier","renvoyer","virer"],["se restaurer","manger","bouffer"],["s’enivrer","boire","picoler"],["sommeiller","dormir","roupiller"],["une bévue","une erreur","une boulette"],["la chevelure","les cheveux","les tifs"]];
var VOC=[["abscons","difficile à comprendre"],["acrimonie","aigreur mêlée d’hostilité"],["affable","aimable et accueillant"],["apocryphe","dont l’authenticité n’est pas établie"],["atermoyer","remettre à plus tard, chercher des délais"],["cacochyme","de santé fragile"],["chafouin","rusé et sournois"],["circonspect","prudent, qui pèse ses actes"],["désuet","passé de mode"],["dithyrambique","d’un éloge excessif"],["éhonté","qui n’a pas honte de ses fautes"],["érudit","très savant"],["éphémère","de courte durée"],["exhaustif","qui traite tout, complet"],["fallacieux","trompeur"],["gabegie","gaspillage dû à une mauvaise gestion"],["hétéroclite","fait d’éléments disparates"],["hiératique","d’une solennité figée"],["idoine","qui convient parfaitement"],["inexorable","qu’on ne peut arrêter"],["invétéré","ancré par une longue habitude"],["laconique","qui s’exprime en peu de mots"],["lénifiant","apaisant au point d’endormir la vigilance"],["loquace","qui parle volontiers et beaucoup"],["obséquieux","poli et empressé à l’excès"],["oiseux","inutile, sans intérêt"],["opprobre","honte, réprobation publique"],["pérenne","durable"],["pléthore","surabondance"],["pusillanime","qui manque de courage"],["rédhibitoire","qui constitue un obstacle absolu"],["sinécure","emploi rémunéré qui demande peu de travail"],["subreptice","fait en cachette"],["ubuesque","absurde jusqu’au grotesque"],["velléitaire","qui a des intentions sans passer à l’acte"],["vindicatif","porté à la vengeance"],["zélateur","partisan ardent d’une cause"]];
Object.assign(MM,{
 neg:{f(){ const t=pick([0,1,2,3,4,5]);
   if(t<=2){ const x=pick(NEG_Q), est=`${x.np} sont ${x.ap}`, nest=`${x.np} ne sont pas ${x.ap}`;
     if(t===0) return sQ("neg","Quelle est la négation de « Tous les "+est+" » ?",`Au moins un ${x.n} n’est pas ${x.a}.`,[`Aucun ${x.n} n’est ${x.a}.`,`Certains ${est}.`,`La plupart des ${nest}.`,`Au moins un ${x.n} est ${x.a}.`],["Un seul contre-exemple suffit à rendre « tous » faux.","« Aucun » va trop loin : c’est le contraire, pas la négation.",`→ Au moins un ${x.n} n’est pas ${x.a}.`]);
     if(t===1) return sQ("neg",`Quelle est la négation de « Aucun ${x.n} n’est ${x.a} » ?`,`Au moins un ${x.n} est ${x.a}.`,[`Tous les ${est}.`,`Certains ${nest}.`,`La plupart des ${est}.`,`Au moins un ${x.n} n’est pas ${x.a}.`],["« Aucun » est faux dès qu’un seul cas existe.","« Tous » va trop loin.",`→ Au moins un ${x.n} est ${x.a}.`]);
     return sQ("neg","Quelle est la négation de « Certains "+est+" » ?",`Aucun ${x.n} n’est ${x.a}.`,[`Certains ${nest}.`,`Tous les ${est}.`,`Au moins un ${x.n} n’est pas ${x.a}.`,`La plupart des ${nest}.`],["« Certains » veut dire « au moins un ».","Le nier, c’est dire qu’il n’y en a aucun.",`→ Aucun ${x.n} n’est ${x.a}.`]); }
   const x=pick(NEG_I), si=(p,q)=>(/^ils? /.test(p)?"S’"+p:"Si "+p)+", alors "+q+".";
   if(t===3) return sQ("neg","« "+si(x.a,x.b).slice(0,-1)+". » Laquelle est forcément vraie aussi ?",si(x.nb,x.na),[si(x.b,x.a),si(x.na,x.nb),si(x.a,x.nb),cap(x.b)+" seulement "+sis(x.a)+"."],["Seule la contraposée est garantie : si non B, alors non A.","La réciproque et l’inverse ne sont pas garanties.","→ "+si(x.nb,x.na)]);
   if(t===4) return sQ("neg","Quelle situation contredit « "+si(x.a,x.b).slice(0,-1)+" » ?",cap(x.a)+" et "+x.nb+".",[cap(x.na)+" et "+x.b+".",cap(x.na)+" et "+x.nb+".",cap(x.a)+" et "+x.b+".",si(x.nb,x.na)],["« Si A, alors B » n’est faux que dans un cas : A vrai et B faux.","Si A est faux, l’énoncé ne dit rien.","→ "+cap(x.a)+" et "+x.nb+"."]);
   return sQ("neg","« "+cap(x.a)+" seulement "+sis(x.b)+". » Cela signifie :",si(x.a,x.b),[si(x.b,x.a),si(x.na,x.nb),si(x.nb,x.a),cap(x.a)+" si et seulement "+sis(x.b)+"."],["« A seulement si B » : A ne peut se produire que si B est vrai.","B est nécessaire à A, donc si A, alors B.","→ "+si(x.a,x.b)]); }},
 registres:{f(){ const L=["soutenu","courant","familier"], it=pick(REG), oth=shuffle(REG.filter(r=>r!==it)), t=pick([0,1,2]);
   if(t===0){ const lv=pick([0,2]); return sQ("registres","Lequel de ces mots appartient au registre "+L[lv]+" ?",it[lv],oth.slice(0,4).map((r,i)=>r[lv===0?(i%2?2:1):(i%2?0:1)]),["Repère d’abord le registre de chaque mot.","« "+it[lv]+" » est "+L[lv]+" ; courant : « "+it[1]+" »."]); }
   if(t===1) return sQ("registres","Quel est l’équivalent courant de « "+it[2]+" » ?",it[1],oth.slice(0,4).map(r=>r[1]),["« "+it[2]+" » est familier.","Courant : « "+it[1]+" » ; soutenu : « "+it[0]+" »."]);
   return sQ("registres","Quel mot soutenu peut remplacer « "+it[1]+" » ?",it[0],[it[2]].concat(oth.slice(0,3).map(r=>r[0])),["Soutenu : « "+it[0]+" ».","« "+it[2]+" » a le même sens, mais il est familier."]); }},
 vocab:{f(){ const it=pick(VOC), oth=shuffle(VOC.filter(v=>v!==it)).slice(0,4);
   if(Math.random()<0.6) return sQ("vocab","Que signifie « "+it[0]+" » ?",it[1],oth.map(v=>v[1]),["« "+cap(it[0])+" » : "+it[1]+"."]);
   return sQ("vocab","Quel mot signifie « "+it[1]+" » ?",it[0],oth.map(v=>v[0]),["→ « "+it[0]+" »."]); }}
});
Object.assign(MM_N,{neg:"Négations et implications",registres:"Registres de langue",vocab:"Vocabulaire soutenu"});
Object.assign(MM_G,{neg:[3,"prog"],registres:[5,"prog"],vocab:[5,"prog"]});
["neg","registres","vocab"].forEach(id=>{ const g=MM_G[id]; MM[id].st=g[0]; MM[id].g=g[1]; TYPES["mm-"+id]={st:g[0],mm:true,n:(g[0]===3?"Raisonnement · ":"Expression · ")+MM_N[id],r:TECH[id].r,v:"Refais une série de 10 jusqu’à tout réussir en moins de 20 s par question."}; });

/* ---------- Formulaire de calcul (rédigé pour ce site) ---------- */
var FORMULAIRE=[
 ["Pourcentages",["Hausse de t % : × (1 + t/100). Baisse de t % : × (1 − t/100).","Évolutions successives : on multiplie les coefficients.","Valeur de départ : on divise par le coefficient (÷ 1,25 = × 0,8).","Taux d’évolution = (arrivée − départ) ÷ départ.","De 10 % à 12 % : +2 points, mais +20 %."]],
 ["Vitesses",["D = V × T, V = D ÷ T, T = D ÷ V.","km/h → m/s : × 5 ÷ 18 (÷ 3,6).","Vitesse moyenne = distance totale ÷ temps total.","Aller-retour à a et b : 2ab ÷ (a + b).","Face à face : vitesses additionnées. Poursuite : vitesses soustraites."]],
 ["Travail et débits",["Ensemble, les débits s’additionnent (une fuite se soustrait).","Deux durées a et b ensemble : ab ÷ (a + b)."]],
 ["Moyennes",["Moyenne = somme ÷ effectif.","Pondérée : somme des (coefficient × note) ÷ somme des coefficients.","Médiane : la valeur du milieu, données triées."]],
 ["Intérêts",["Simples : capital × taux × nombre d’années.","Composés : capital × (1 + taux)ⁿ.","Doublement en environ 72 ÷ t ans (t en %)."]],
 ["Géométrie",["Rectangle L × l. Triangle base × hauteur ÷ 2. Trapèze (B + b) × h ÷ 2.","Disque : aire πr², périmètre 2πr.","Pythagore : a² + b² = c² (3-4-5, 5-12-13, 8-15-17).","Diagonale d’un carré de côté a : a√2. Aire d’un carré = diagonale² ÷ 2.","Cube a³, pavé L × l × h, cylindre πr²h, cône πr²h ÷ 3, sphère 4πr³ ÷ 3.","Somme des angles d’un polygone à n côtés : (n − 2) × 180°."]],
 ["Dénombrement et probabilités",["Avec ordre : n × (n − 1) × … (autant de facteurs que de places).","Sans ordre : C(n, k) = n! ÷ (k! × (n − k)!).","Anagrammes avec lettres répétées : n! ÷ (a! × b! …).","Poignées de main : n(n − 1) ÷ 2. Diagonales : n(n − 3) ÷ 2.","P = cas favorables ÷ cas possibles. P(au moins un) = 1 − P(aucun).","Événements indépendants : P(A et B) = P(A) × P(B)."]],
 ["Suites",["Arithmétique : uₙ = u₁ + (n − 1)r. Somme = nombre de termes × (premier + dernier) ÷ 2.","Géométrique : uₙ = u₁ × qⁿ⁻¹. Somme = u₁ × (qⁿ − 1) ÷ (q − 1).","1 + 2 + … + n = n(n + 1) ÷ 2."]],
 ["Puissances et identités",["aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁻ⁿ = 1 ÷ aⁿ, a⁰ = 1.","(a + b)² = a² + 2ab + b². (a − b)² = a² − 2ab + b². (a + b)(a − b) = a² − b²."]],
 ["Second degré",["Δ = b² − 4ac. Δ > 0 : deux solutions (−b ± √Δ) ÷ 2a. Δ = 0 : une. Δ < 0 : aucune.","Somme des solutions −b/a, produit c/a."]],
 ["Arithmétique",["Nombre de diviseurs : décompose (2ᵃ × 3ᵇ …), puis (a + 1)(b + 1)…","PGCD × PPCM = a × b.","Divisible par 3 ou 9 : somme des chiffres. Par 4 : les deux derniers chiffres. Par 11 : somme alternée des chiffres."]],
 ["Conversions",["Aires : 1 m² = 10 000 cm², 1 ha = 10 000 m², 1 km² = 100 ha.","Volumes : 1 m³ = 1 000 L, 1 L = 1 dm³ = 1 000 cm³.","Durées : 1 h = 60 min = 3 600 s, 0,1 h = 6 min."]]
];

/* ---------- Mister TAGE MAGE (espace premium de l'utilisateur, Aurlom) ----------
   Liens publics relevés le 9 décembre 2026 ; certaines pages demandent d'être connecté. */
var MTM={base:"https://www.mistertagemage.fr",
 st:{1:"/sous-epreuves/comprehension-de-textes",2:"/sous-epreuves/calcul",3:"/sous-epreuves/raisonnement-et-argumentation",4:"/sous-epreuves/conditions-minimales",5:"/sous-epreuves/expression",6:"/sous-epreuves/logique"},
 tr:{2:[["/entrainement/calcul","Calcul ciblé"]],6:[["/entrainement/logique","Batteries de logique"],["/entrainement/series-doubles","Séries doubles"],["/entrainement/logique-intensif","Logique intensive"]]},
 home:[["/aujourdhui","Séance du jour"],["/entrainement/defi-du-jour","Défi du jour"],["/diagnostic","Diagnostic 30 min"],["/entrainement/tests-blancs","Tests blancs"],["/entrainement/tests-blancs/resultats","Mes résultats"],["/mes-erreurs","Mes erreurs"],["/entrainement/developper-vos-reflexes","Réflexes et points durs"]],
 more:[["/preparation/gestion-du-stress","Gestion du stress"],["/ecoles","Écoles"],["/scores/barometre-communautaire","Baromètre des scores"],["/tage-mage/calendrier-sessions","Calendrier des sessions"]]};
function mtmA(path,label,cls){ return '<a class="'+(cls||"chip mtm")+'" href="'+MTM.base+path+'" target="_blank" rel="noopener">'+esc(label)+' <span aria-hidden="true">↗</span></a>'; }
