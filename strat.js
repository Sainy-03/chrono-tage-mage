/* ================= Stratégie : méthode de réponse par sous-test + entraînement « Réflexe » (reconnaître la bonne méthode en moins de 10 s) ================= */
(function(){
const NM=["","Compréhension","Calcul","Raisonnement","Conditions minimales","Expression","Logique"];
/* Pour chaque sous-test : déroulé, signaux → réflexe, pièges. Rédigé par Claude à partir des méthodes de l’appli (TYPES, TECH). */
const PB={
1:{run:["Lis la question avant le texte : tu sauras quoi chercher.","Survole le texte : 1re phrase de chaque paragraphe et connecteurs (mais, pourtant, donc).","Pour chaque question, pose le doigt sur la phrase qui répond. Pas de phrase trouvée = pas de réponse sûre.","Élimine avant de choisir : trop fort, hors sujet, vrai mais partiel."],
 sig:[["« idée principale », « thèse »","1er et dernier paragraphes ; la réponse couvre tout le texte, pas un paragraphe."],["« selon le texte », un détail","Retrouve le mot-clé dans le texte et lis la phrase entière."],["« le mot X signifie »","Remplace le mot par chaque choix dans la phrase : garde celui qui ne change pas le sens."],["« l’auteur pense »","Distingue ce que l’auteur rapporte (« certains disent ») de ce qu’il conclut."],["« rôle du paragraphe »","Regarde le connecteur d’ouverture : aussi = ajout, mais = objection, donc = conclusion."]],
 trap:["Les mots absolus (toujours, jamais, il faut, seul) sont presque toujours faux.","Une réponse vraie dans le monde mais absente du texte est fausse.","Une opinion rapportée n’est pas celle de l’auteur."]},
2:{run:["Lis la question en premier : quelle grandeur, quelle unité ?","Regarde les choix avant de calculer : écart entre eux = précision nécessaire.","Choisis la voie la plus courte : tester les réponses, encadrer, dernier chiffre, valeurs simples.","Ne pose une opération qu’en dernier recours. Au-delà de 2 min, passe et reviens."],
 sig:[["Des choix très écartés","Arrondis franchement et encadre : pas besoin du calcul exact."],["Une équation ou un âge","Teste les réponses en partant du choix du milieu."],["Deux évolutions en %","Multiplie les coefficients (× 1,2 × 0,8 = × 0,96), n’additionne jamais."],["Une moyenne","Raisonne par les écarts à une valeur ronde."],["Un débit, deux robinets, deux ouvriers","Additionne les vitesses (1/6 + 1/3), jamais les durées."],["Un carré, un produit à 2 chiffres","Technique de Calcul rapide (fin en 5, duplex, croisée…)."]],
 trap:["Le piège classique est dans les choix : 1,3 h pour 1 h 30, +20 % puis −20 % = 0, oublier ÷ 2.","Vérifie l’unité demandée (min ou h, cm² ou m²).","Un résultat qui « tombe bien » mais ne répond pas à la question (âge du père au lieu du fils)."]},
3:{run:["Identifie le type : déduire, affaiblir, renforcer, hypothèse, faille, parallèle.","Réduis l’argument à « preuve → conclusion » en une ligne.","Pour une déduction, fais un schéma (flèches, cercles) en 10 secondes.","Choisis la réponse la plus modeste qui est certaine."],
 sig:[["« Que peut-on conclure ? »","Contraposée oui (non B → non A), réciproque non (B ne prouve pas A)."],["« affaiblit le plus »","Cherche une autre cause, un facteur commun ou une causalité inversée."],["« renforce le plus »","Cherche le groupe témoin ou le tirage au sort qui écarte les autres causes."],["« repose sur l’hypothèse »","Teste la négation : si la nier fait tomber l’argument, c’est elle."],["« même structure »","Remplace par des lettres (Tous les A sont B…) et compare les squelettes."],["Menteurs, classements, placements","Suppose un cas, vérifie le nombre de vérités ; fixe d’abord les positions sûres."]],
 trap:["« Certains » ne devient jamais « tous ».","« On ne peut pas savoir » n’est juste qu’après avoir testé tous les cas.","Une réponse vraie mais qui ne touche pas le lien preuve → conclusion ne renforce ni n’affaiblit."]},
4:{run:["Ne résous pas : demande-toi seulement si on PEUT trouver une valeur unique (ou un oui/non certain).","Toujours dans le même ordre : (1) seule, (2) seule, puis ensemble.","Pour une question oui/non, cherche deux exemples qui donnent des réponses opposées.","Coche : A (1) seule, B (2) seule, C ensemble, D chacune, E aucune."],
 sig:[["x² = …","Deux valeurs (positive et négative) : souvent insuffisant seul."],["Question oui/non","Un « non » certain suffit aussi : la réponse est connue."],["Un pourcentage sans effectif","Insuffisant pour un nombre, suffisant pour un autre pourcentage."],["Une moyenne de groupes","Il faut les effectifs, sauf si les groupes sont de même taille."],["Géométrie","Une seule mesure suffit pour un carré, un cercle ; un triangle rectangle cache souvent un triplet."]],
 trap:["Ne pas utiliser l’info (1) quand tu testes (2) seule.","Ne pas oublier les négatifs, zéro et les non-entiers quand l’énoncé ne les exclut pas.","D (chacune suffit) est souvent oublié : vérifie (2) même si (1) suffit."]},
5:{run:["Lis la phrase entière avant les choix.","Nomme la règle en jeu (accord, homophone, connecteur, sens) avant de regarder les réponses.","Utilise un test de remplacement (était/avait, cela, bien que…).","Pour un ordre de phrases, cherche la 1re (sans reprise) et les mots de reprise (ce, ces, donc)."],
 sig:[["a/à, et/est, ces/ses, peu/peut","Remplace par avait, était, ces-là, pouvait."],["Participe passé","Avec avoir : accord seulement si le COD est placé avant."],["Un trou entre deux propositions","Nomme la relation (cause, conséquence, opposition, ajout) puis choisis."],["« même sens que »","Traduis en 3 mots simples, attention aux doubles négations (n’est pas sans = est)."],["Deux mots proches (paronymes)","Pense au mot de la même famille (infraction → enfreindre)."]],
 trap:["Une phrase courante à l’oral peut être fautive (après qu’il soit, malgré que).","« Pallier à », « se rappeler de » : constructions fautives selon la norme.","Le choix qui « sonne bien » n’est pas toujours correct : applique la règle."]},
6:{run:["Écris les écarts entre les termes, puis les écarts des écarts.","Une propriété à la fois pour les figures : forme, rotation, remplissage, nombre.","Pour les lettres : passe en rangs (A = 1… Z = 26).","Vérifie ta règle sur tous les termes avant de choisir."],
 sig:[["Écarts constants","Suite arithmétique : ajoute l’écart."],["Écarts qui doublent","× 2 (ou × 2 ± 1)."],["Écarts croissants (+1, +2, +3)","Continue la série des écarts."],["Dominos","Haut et bas séparés, cycle 0 à 6 (après 6 vient 0)."],["Cartes","Valeur et couleur séparées : souvent une règle chacune."],["Intrus","Cherche la propriété commune aux quatre autres (carrés, premiers, catégorie)."]],
 trap:["Une règle qui marche sur 2 termes peut échouer sur le 3e.","Deux propriétés peuvent avoir des cycles de longueurs différentes.","Dans les grilles, une règle peut coller à une ligne et pas à l’autre."]}
};

let OPEN=null;
window.pageStrat=function(){
  if(OPEN) vuMark("s",OPEN);
  let h='<section class="card stack"><h3>Réflexe</h3><p style="margin:0">Une question, 10 secondes : quelle méthode utiliser ?</p>'
   +'<p class="tiny muted" style="margin:0">Partout : environ 80 s par question en moyenne, deux passages (faciles d’abord, puis les autres), et aucune case vide puisqu’une mauvaise réponse ne retire pas de points.</p>'
   +'<button type="button" class="btn pri" data-act="s-rx" data-st="0">Réflexe mélangé · 15 questions</button></section>';
  for(let s=1;s<=6;s++){ const P=PB[s], op=OPEN===s;
    h+='<article class="card stack"><button type="button" class="crh" data-act="s-open" data-st="'+s+'" aria-expanded="'+op+'"><span class="grow"><b>'+s+' · '+NM[s]+'</b><span class="tiny muted">'+P.sig.length+' réflexes · '+P.trap.length+' pièges</span></span><span aria-hidden="true">'+(op?"−":"+")+'</span></button>';
    if(op) h+='<div class="stack" style="gap:10px"><div><b class="small">Le déroulé</b><ol class="small" style="margin:6px 0 0;padding-left:20px;line-height:1.5">'+P.run.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div>'
      +'<div><b class="small">Si tu vois… alors</b><div class="stack" style="gap:6px;margin-top:6px">'+P.sig.map(x=>'<div class="sgr"><span>'+esc(x[0])+'</span><span>'+esc(x[1])+'</span></div>').join("")+'</div></div>'
      +'<div><b class="small">Pièges</b><ul class="small" style="margin:6px 0 0;padding-left:20px;line-height:1.5">'+P.trap.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>'
      +'<button type="button" class="btn pri" data-act="s-rx" data-st="'+s+'">Réflexe '+NM[s]+' · 10 questions</button></div>';
    h+='</article>'; }
  APP().innerHTML='<div class="stack">'+h+'</div>';
};

/* ---------- Réflexe : sur une vraie question, choisir la méthode du type (TYPES[k].r) ---------- */
const CONF=[["cm-ent","cm-arith"],["cm-alg","cm-vit"],["pct","fin"],["eqn","age"],["arith","pow"],["c-infer","c-auteur"]]; /* types trop proches : jamais proposés l’un contre l’autre */
const near=(a,b)=>CONF.some(g=>g.includes(a)&&g.includes(b));
const lab=k=>TYPES[k].n+" — "+TYPES[k].r;
function rxItems(st,n){
  const pool=[]; BL.forEach(t=>[1,2,3,4,5,6].forEach(s=>{ if(st&&s!==st) return; (t.q[s]||[]).forEach(q=>{ if(TYPES[q.k]&&TYPES[q.k].r) pool.push({s,q,t}); }); }));
  return shuffle(pool).slice(0,n).map(({s,q,t})=>{
    const good=TYPES[q.k], others=shuffle(Object.keys(TYPES).filter(k=>TYPES[k].st===s&&TYPES[k].r&&k!==q.k&&!near(k,q.k)).map(lab)).filter((r,i,a)=>a.indexOf(r)===i&&r!==lab(q.k)).slice(0,3);
    const c=shuffle([lab(q.k)].concat(others)), txt=t.texts&&q.x&&t.texts[q.x]?"(Texte : "+t.texts[q.x].t+") ":"";
    return {rx:1,q:"Quelle méthode appliquer ? ("+NM[s]+")\n"+txt+q.q,c,a:c.indexOf(lab(q.k)),m:"Type : "+good.n+". "+good.r+(good.v?" Vérification : "+good.v:"")};
  });
}
document.addEventListener("click",e=>{ const b=e.target.closest("[data-act^='s-']"); if(!b) return;
  if(b.dataset.act==="s-go"){ OPEN=+b.dataset.st; if(location.hash==="#strat") pageStrat(); else location.hash="#strat"; return; }
  if(b.dataset.act==="s-open"){ const s=+b.dataset.st; OPEN=OPEN===s?null:s; pageStrat(); return; }
  if(b.dataset.act==="s-rx"){ const st=+b.dataset.st, it=rxItems(st,st?10:15); if(it.length<4){ toast("Pas assez de questions pour ce sous-test."); return; } startDrill(it,"Réflexe · "+(st?NM[st]:"mélangé")+" (vise moins de 10 s)"); } });
window.STRAT={PB,rxItems}; /* exposé pour les tests */
})();
