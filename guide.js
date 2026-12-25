/* Méthode 500 : ce que disent le règlement officiel et la recherche sur l’apprentissage.
   Synthèse de deux recherches documentaires (décembre 2026). Chiffres arrondis, sources en bas de page. */
const G_LEV=[
 ["Zéro case vide","Une erreur ne retire aucun point, une case vide rapporte 0. Au hasard, tu as 1 chance sur 5 ; 1 sur 3 si tu as éliminé 2 propositions. À 1 min de la fin de chaque sous-test : tout est coché.","Règle officielle FNEGE","Le test te prévient à 1 min de la fin.",null],
 ["Tests blancs complets, puis corrigés","Se tester fait plus retenir que relire, et l’effet est fort pour les QCM. Un test blanc n’est pas qu’une mesure : c’est ton meilleur entraînement, à condition de corriger chaque question, même celles réussies par chance.","Preuve élevée (méta-analyses)","Calendrier : mercredi et dimanche.","blancs"],
 ["Carnet d’erreurs + pourquoi","Pour chaque erreur, explique-toi pourquoi la bonne réponse est juste et quel piège t’a eu. C’est l’auto-explication : elle transforme une erreur en règle.","Preuve modérée à élevée","Après chaque révision ratée, choisis la cause.","erreurs"],
 ["Révisions espacées","Revoir une erreur à J+1, J+7 puis J+21 retient bien plus que la revoir trois fois le même jour. Plus l’examen est loin, plus les écarts peuvent grandir.","Preuve élevée","Le cahier d’erreurs et les cartes du Mémo le font tout seuls.","memo"],
 ["Mélanger les types","Des séries mélangées (pourcentages, vitesses, CM, suites…) t’apprennent à reconnaître la méthode, ce que le test exige. Ça paraît plus dur sur le moment, c’est normal.","Preuve modérée","S’entraîner → « Calcul + CM + Logique ».","revision"],
 ["Sommeil 7 à 9 h, heures fixes","Pendant le sommeil profond, le cerveau consolide ce que tu as appris. Le manque de sommeil frappe surtout l’attention et la vitesse : exactement ce que mesure le test.","Preuve élevée","Aucune nuit blanche, surtout les 2 dernières semaines.",null],
 ["80 s par question, deux passages","15 questions en 20 min, toutes valent pareil. Premier passage : ce qui se fait vite. Second passage : les questions longues. Au-delà d’environ 1 min 30 sur une question, coche et passe.","Barème + conseils de prépas","L’anneau du chrono vire à l’orange à 80 s.",null],
 ["Automatismes quotidiens","Tables, carrés, fractions ↔ pourcentages, accords : su par cœur, un calcul ne consomme plus ta mémoire de travail, qui reste libre pour raisonner.","Preuve modérée","Apprendre → Cartes, 10 min par jour.","memo"],
 ["Stress du jour J","Penser « mon cœur qui bat m’aide à aller vite » a amélioré des scores de maths dans une étude. Si tu es très anxieux, écrire 10 min tes inquiétudes juste avant aide aussi.","Preuve modérée (peu d’études)","Voir la routine ci-dessous.",null],
 ["Hygiène de base","Sport 3 fois par semaine, caféine seulement le matin, eau, écrans coupés 30 à 60 min avant de dormir. Chaque effet est petit, mais ensemble ils évitent de perdre des points.","Preuve modérée à faible",null,null]
];
/* Ce que fait la séance guidée, et la preuve derrière (vérifié en décembre 2026). g = taille d’effet : 0,2 petit, 0,5 moyen, 0,8 grand. */
const G_SEA=[
 ["Rappel espacé, puis réappris","Tu sors la réponse de ta tête, plusieurs jours différents, jusqu’à réussir à chaque fois. Dans une étude, des étudiants ont retenu 68 % après 3 séances espacées, contre 26 % quand les 3 réussites étaient dans la même séance.","Preuve forte"],
 ["Exemple résolu, puis à toi","Pour un type nouveau, tu vois d’abord une question corrigée. En maths, c’est mieux que de se jeter dans les exercices (55 études, g ≈ 0,48). Dès que tu progresses, l’exemple disparaît : il ne sert plus.","Preuve forte"],
 ["Types mélangés","La séance ne donne jamais deux fois de suite le même sous-test. Tu apprends à choisir la méthode, pas seulement à l’appliquer (g ≈ 0,42 en général, plus petit en maths).","Preuve moyenne"],
 ["Sûr, j’hésite, au hasard","Dire à quel point tu es sûr montre tes angles morts. Une erreur dont on était sûr se corrige mieux après une bonne correction, mais elle peut revenir si on ne la revoit pas : l’appli la repose.","Preuve moyenne"],
 ["Question jumelle","Après une erreur, la même mécanique revient 2 questions plus tard avec d’autres nombres. Tu prouves que tu as compris la méthode, pas appris la réponse.","Logique, peu testée telle quelle"],
 ["Plan « si… alors… »","Accrocher la séance à un moment précis aide à s’y tenir (94 études, effet moyen à grand).","Preuve forte"],
 ["Pause yeux fermés","Quelques minutes de repos calme après avoir appris aident un peu la mémoire. Chez les jeunes adultes, l’effet est plus petit.","Preuve moyenne"],
 ["Respiration lente","Les exercices de respiration réduisent un peu le stress ressenti (12 essais). Ils ne donnent pas de points tout seuls.","Preuve faible à moyenne"]
];
const G_DAY=[
 ["v1","La veille : relire tes cartes « pièges », rien de nouveau, pas de test blanc."],
 ["v2","La veille : convocation, pièce d’identité officielle (pas la carte étudiante), trajet repéré."],
 ["v3","La veille : coucher à l’heure habituelle. Une nuit agitée coûte peu ; c’est la fatigue accumulée qui coûte cher."],
 ["j1","Le matin : petit-déjeuner et café habituels. Pas de nouvelle boisson énergisante ni de dose plus forte."],
 ["j2","Arriver 15 min en avance. Pas de calculatrice, de montre chrono ni de bouchons d’oreilles."],
 ["j3","Si tu es stressé : 10 min à écrire tes inquiétudes avant d’entrer, puis « mon activation m’aide »."],
 ["j4","Pendant : deux passages, et à 1 min de la fin de chaque sous-test, tout est coché."],
 ["j5","Entre deux sous-tests : 2 ou 3 respirations lentes, et oublie le précédent. Chaque bloc repart de zéro."]
];
const G_SRC=[
 ["Rawson & Dunlosky 2022 (réapprentissage espacé)","https://journals.sagepub.com/doi/full/10.1177/09637214221100484"],
 ["Barbieri et al. 2023 (exemples résolus en maths)","https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf"],
 ["Brunmair & Richter 2019 (types mélangés)","https://pubmed.ncbi.nlm.nih.gov/31556629/"],
 ["Butler, Fazio & Marsh 2011 (erreurs dont on était sûr)","https://pubmed.ncbi.nlm.nih.gov/21989771/"],
 ["Gollwitzer & Oettingen 2011 (plans si… alors…)","https://www.socmot.uni-konstanz.de/sites/default/files/Gollwitzer_Oettingen_11_Planning_Goal_Striving.pdf"],
 ["Parra, Zhang & Radvansky 2026 (repos calme après l’apprentissage)","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12808189/"],
 ["Fincham et al. 2023 (respiration et stress)","https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/"],
 ["Courbe d’oubli FSRS, la formule expliquée","https://borretti.me/article/implementing-fsrs-in-100-lines"],
 ["FAQ officielle TAGE MAGE (FNEGE)","https://www.tagemage.fr/page/foire-aux-questions"],
 ["Calendrier des sessions FNEGE","https://www.tagemage.fr/session/fnege-france"],
 ["Dunlosky et al. 2013, les techniques d’apprentissage évaluées","https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html"],
 ["Wikipédia : Effet test","https://fr.wikipedia.org/wiki/Effet_test"],
 ["Wikipédia : Effet d’espacement","https://fr.wikipedia.org/wiki/Effet_d'espacement"],
 ["Wikipédia : Sleep and memory","https://en.wikipedia.org/wiki/Sleep_and_memory"],
 ["Wikipédia : Neurobiological effects of physical exercise","https://en.wikipedia.org/wiki/Neurobiological_effects_of_physical_exercise"],
 ["Wikipédia : Nootropic","https://en.wikipedia.org/wiki/Nootropic"],
 ["FAQ du concours AST de SKEMA","https://concours.skema.edu/faq?pcKey=ast"],
 ["Règlement officiel du TAGE MAGE (FNEGE)","https://www.tagemage.fr/page/reglement"],
 ["Ramirez & Beilock 2011 (écriture expressive)","https://www.sciencedaily.com/releases/2011/01/110113141605.htm"]
];
function pageGuide(){
  const ck=(S.meta&&S.meta.gck)||{};
  let h='<div class="stack guide"><div><div class="eyebrow">TAGE MAGE · '+EXAM_FR+'</div><h1>Méthode 500</h1><p class="muted">Ce qui rapporte vraiment des points en 11 semaines, d’après le règlement officiel et la recherche sur la mémoire. Aucun raccourci miracle : ce qui marche est simple, mais il faut le faire.</p></div>'
   +'<section class="card stack"><h3>Ton objectif en chiffres</h3><div class="gk"><div><b>≈ 75</b><span>bonnes réponses sur 90 pour 500</span></div><div><b>≈ 50</b><span>sur 60 dans chacun des 3 domaines</span></div><div><b>80 s</b><span>par question en moyenne</span></div></div>'
   +'<p class="small" style="margin:0">Sur les sites d’emlyon et de SKEMA, je n’ai trouvé ni score minimum ni score moyen des admis. SKEMA écrit qu’il n’y a pas de score éliminatoire. Les moyennes que l’on trouve en ligne viennent de prépas qui vendent des cours : prends-les avec prudence. 500 est ton choix, pas une exigence des écoles.</p></section>'
   +'<section class="card stack"><h3>Le format 2027, sans erreur</h3><ul class="gl"><li>6 sous-tests de 15 questions, 20 min chacun, dans un ordre fixe, sans retour en arrière.</li><li><b>Plus de points négatifs</b> depuis 2025 : ne laisse jamais une case vide. Beaucoup de livres et de sites disent encore l’inverse : ignore-les.</li><li>Une tentative par trimestre ; les écoles ne voient que ton meilleur score, valable l’année du test et la suivante.</li><li>Session visée par le programme : le <b>jeudi '+EXAM_FR+'</b> (clôture le 28 février à Paris, le 21 ailleurs).</li><li>Résultats environ 2 à 3 semaines après.</li></ul></section>'
   +'<h2 class="gh">Les 10 leviers, du plus rentable au moins rentable</h2><div class="stack" style="gap:8px">'
   +G_LEV.map((l,i)=>'<section class="card glev"><span class="gn">'+(i+1)+'</span><div class="stack" style="gap:6px"><b>'+esc(l[0])+'</b><p class="small" style="margin:0">'+esc(l[1])+'</p><div class="row" style="gap:6px;flex-wrap:wrap"><span class="badge">'+esc(l[2])+'</span>'+(l[3]?'<span class="tiny muted">Dans l’appli : '+esc(l[3])+'</span>':'')+(l[4]?(l[4]==="memo"?'<button type="button" class="btn sm" data-act="a-view" data-v="cartes">Ouvrir</button>':'<button type="button" class="btn sm" data-go="'+l[4]+'">Ouvrir</button>'):'')+'</div></div></section>').join("")+'</div>'
   +'<section class="card stack"><h3>Ce que fait ta séance, et pourquoi</h3>'+G_SEA.map(x=>'<div><b>'+esc(x[0])+'</b> <span class="badge">'+esc(x[2])+'</span><p class="small" style="margin:4px 0 0">'+esc(x[1])+'</p></div>').join("")+'<button type="button" class="btn" data-go="seance">Ouvrir la séance</button></section>'
   +'<section class="card stack"><h3>Et 600 sur 600 ?</h3><p class="small" style="margin:0">600, c’est 90 bonnes réponses sur 90 en 2 heures. Un manuel de préparation connu affiche 507 comme score record, et une prépa compte environ 9 % de candidats au-dessus de 420. Vise 600 à l’entraînement si ça te motive, mais ne juge pas ta préparation là-dessus : chaque tranche de 3 bonnes réponses de plus vaut 20 points.</p></section>'
   +'<section class="card stack"><h3>Ton cerveau, en 4 idées</h3><ul class="gl"><li><b>Retrouver &gt; relire.</b> Chaque fois que tu retrouves une réponse de mémoire, la trace se renforce. Relire et surligner donnent une impression de maîtrise, mais rapportent peu.</li><li><b>L’oubli est rapide, puis ralentit.</b> Chaque révision réussie l’aplatit : d’où les écarts J+1, J+7, J+21.</li><li><b>Corriger tout de suite.</b> Un souvenir rappelé redevient modifiable un moment : une erreur non corrigée risque de se graver telle quelle.</li><li><b>Dormir fait partie de l’apprentissage.</b> La nuit, le cerveau rejoue et range ce que tu as travaillé le jour. Réviser le soir puis dormir, c’est la combinaison gagnante.</li></ul></section>'
   +'<section class="card stack"><h3>Santé : ce qui aide, ce qui ne sert à rien</h3><ul class="gl"><li><b>Sport :</b> régulier, il améliore la mémoire sur plusieurs mois ; une séance la veille ou le jour J n’apporte presque rien.</li><li><b>Caféine :</b> elle aide la vigilance, mais prise moins de 6 h avant le coucher, elle te vole du sommeil sans que tu le sentes. Le jour J, ta dose habituelle, pas plus.</li><li><b>Eau :</b> la déshydratation pèse surtout sur l’attention. Une bouteille d’eau pendant tes tests blancs.</li><li><b>Sieste :</b> 20 à 30 min en début d’après-midi peuvent aider ; pas juste avant un test.</li><li><b>Pilules « pour le cerveau » :</b> chez une personne en bonne santé, effets nuls ou très petits, avec de vrais risques. Prendre des stimulants prescrits à quelqu’un d’autre est dangereux et illégal. Si tu penses avoir un trouble de l’attention ou du sommeil, vois un médecin.</li></ul></section>'
   +'<section class="card stack"><h3>Routine de la veille et du jour J</h3><p class="tiny muted" style="margin:0">Coche-la pendant tes derniers tests blancs pour qu’elle devienne automatique.</p><div class="stack" style="gap:6px">'
   +G_DAY.map(d=>'<div class="gitem'+(ck[d[0]]?" done":"")+'"><button type="button" class="cchk" data-act="gck" data-k="'+d[0]+'" aria-pressed="'+!!ck[d[0]]+'" aria-label="Fait">✓</button><span class="small">'+esc(d[1])+'</span></div>').join("")+'</div></section>'
   +'<section class="card stack"><h3>Mythes à oublier</h3><ul class="gl"><li>« Je suis visuel ou auditif » : aucune preuve que s’adapter à un « style » aide. Choisis la méthode selon le contenu (un schéma pour un problème de vitesse).</li><li>« On n’utilise que 10 % de son cerveau » : faux.</li><li>« Mozart rend plus intelligent » : effet négligeable.</li><li>Les applis de « brain training » : on progresse au jeu, pas au test. Le seul entraînement qui transfère, c’est le format exact du TAGE MAGE.</li><li>« Je réviserai mieux en dormant moins » : c’est l’inverse.</li></ul></section>'
   +'<section class="card stack"><h3>Sources</h3><ul class="gl">'+G_SRC.map(s=>'<li><a href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer">'+esc(s[0])+'</a></li>').join("")+'</ul><p class="tiny muted" style="margin:0">Les chiffres des études sont des moyennes de laboratoire : ils ne se traduisent pas en « X points ». Les scores d’écoles viennent de sondages de prépas, pas de chiffres officiels. Vérifie dates et tarifs sur le site officiel avant de payer.</p></section></div>';
  APP().innerHTML=h;
  /* Page longue : chaque section se replie, sauf la première */
  $$(".guide>section.card.stack").slice(1).forEach(c=>{ const t=c.querySelector("h3"); if(!t) return; const d=document.createElement("details"); d.className="card dt"; d.innerHTML='<summary><b>'+t.innerHTML+'</b></summary>'; t.remove(); const w=document.createElement("div"); w.className="stack"; while(c.firstChild) w.appendChild(c.firstChild); d.appendChild(w); c.replaceWith(d); });
}
window.pageGuide=pageGuide;
