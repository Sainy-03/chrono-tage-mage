"use strict";
/* ================= Débrief visuel ================= */
/* Repose sur $, esc, rich, LETTERS, BL, TYPES, secs, fmt, définis dans app.js (chargé avant ce fichier). */
const chip=(t,c)=>'<span class="fc'+(c?" "+c:"")+'">'+t+"</span>", arr=t=>'<span class="fa">'+(t?'<small>'+t+"</small>":"")+"→</span>", flow=(...x)=>'<div class="flow">'+x.join("")+"</div>";
const vnote=t=>'<p class="vn">'+t+"</p>";
const ok="✓", ko="✗";

/* --- Visuels de méthode, un par type de question --- */
function venn(lA,lB,mid){ return '<svg viewBox="0 0 220 110" class="vsvg" role="img" aria-label="Deux ensembles qui se chevauchent"><circle cx="80" cy="55" r="46" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" fill-opacity=".8"/><circle cx="140" cy="55" r="46" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2" fill-opacity=".7"/><text x="58" y="58" font-size="12" text-anchor="middle" fill="currentColor">'+lA+'</text><text x="162" y="58" font-size="12" text-anchor="middle" fill="currentColor">'+lB+'</text><text x="110" y="58" font-size="11" text-anchor="middle" font-weight="700" fill="currentColor">'+mid+"</text></svg>"; }
function cycle07(){ let s='<svg viewBox="0 0 150 150" class="vsvg" style="max-width:170px" role="img" aria-label="Cycle des dominos de 0 à 6">'; for(let i=0;i<7;i++){ const a=(-90+i*360/7)*Math.PI/180, x=75+55*Math.cos(a), y=75+55*Math.sin(a); s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="14" fill="var(--surface)" stroke="currentColor" stroke-width="1.6"/><text x="'+x.toFixed(1)+'" y="'+(y+5).toFixed(1)+'" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">'+i+"</text>"; } return s+'<text x="75" y="80" font-size="11" text-anchor="middle" fill="currentColor">6 → 0</text></svg>'; }
const ARG=(hit,txt)=>{ const parts=[["Preuve","p"],["Lien caché","l"],["Conclusion","c"]]; return flow(...parts.map((x,i)=>(i?arr():"")+chip(x[0],x[1]===hit?"hot":""))) + vnote(txt); };
const TV={
 pct:()=>flow(chip("100"),arr("+25 % = × 1,25"),chip("125"),arr("−20 % = × 0,8"),chip("100","g"))+vnote("Chaque évolution est un coefficient. Plusieurs évolutions : on <b>multiplie</b> les coefficients. Travaille en base 100 et souligne la base (« parmi », « de »)."),
 prop:()=>'<div class="parts">'+[1,1,1,0,0,0,0,0].map(x=>'<i class="'+(x?"a":"b")+'"></i>').join("")+"</div>"+vnote("Rapport 3 : 5 → 8 parts. Trouve la valeur d’<b>une part</b>, puis multiplie. Le total est forcément un multiple de 8."),
 vit:()=>'<div class="tl"><span style="flex:3" class="a">aller lent · 3 h</span><span style="flex:2" class="b">retour rapide · 2 h</span></div>'+vnote("La vitesse moyenne = distance totale ÷ temps total. On passe <b>plus de temps</b> à la vitesse lente, donc la moyenne est sous la moyenne simple. Croisement : vitesses additionnées ; poursuite : soustraites."),
 deb:()=>flow(chip("A : 1/6 par h"),arr("+"),chip("B : 1/3 par h"),arr("="),chip("1/2 par h → 2 h","g"))+vnote("On additionne des <b>débits</b> (fractions de travail par heure), jamais des durées. Ensemble, on va toujours plus vite que le plus rapide seul."),
 moy:()=>flow(chip("moyenne × effectif"),arr("="),chip("total"))+vnote("Transforme toute moyenne en <b>total</b> avant de calculer. Un mélange se calcule pareil : quantité totale ÷ volume total."),
 age:()=>flow(chip("Teste la réponse du milieu"),arr("trop grand ?"),chip("descends"),arr("trop petit ?"),chip("monte"))+vnote("Avec des réponses entières simples, tester est souvent plus rapide que poser l’équation : 2 tests au maximum."),
 eqn:()=>flow(chip("Ce qu’on demande"),arr("se factorise ?"),chip("(x+y)(x−y)"),arr(""),chip("pas besoin de x et y","g"))+vnote("Avant de résoudre, regarde si l’expression demandée s’obtient <b>directement</b> à partir des données."),
 pow:()=>flow(chip("2^10 − 2^8"),arr("factorise"),chip("2^8 × (4 − 1)"),arr("÷ 2^6"),chip("4 × 3 = 12","g"))+vnote("Factorise par la plus petite puissance. Ne développe jamais une grande puissance."),
 geo:()=>flow(chip("3-4-5"),chip("5-12-13"),chip("8-15-17"),chip("7-24-25"))+vnote("Triplets de Pythagore (et leurs multiples) : repère-les avant tout calcul. Agrandissement × k : longueurs × k, aires × k², volumes × k³."),
 denb:()=>flow(chip("__"),arr("×"),chip("__"),arr("×"),chip("__"))+vnote("Remplis les cases en commençant par la plus <b>contrainte</b>. L’ordre compte → arrangement ; il ne compte pas → divise par k!. « Au moins un » → 1 − P(aucun)."),
 arith:()=>flow(chip("décompose en premiers"),arr(""),chip("PPCM : exposants max"),chip("PGCD : exposants min"))+vnote("Nombre de diviseurs : ajoute 1 à chaque exposant et multiplie."),
 fin:()=>'<div class="tl"><span style="flex:1" class="b">simples : + même intérêt chaque année</span><span style="flex:1.1" class="a">composés : × (1 + t) chaque année</span></div>'+vnote("Souligne « simples » ou « composés » dans l’énoncé avant de calculer."),
 suite:()=>'<div class="ruler">'+["u3","","","","u7"].map((x,i)=>'<span>'+(x||"·")+"</span>"+(i<4?'<i>écart</i>':"")).join("")+"</div>"+vnote("De u3 à u7 il y a <b>4 écarts</b>, pas 5. Somme de a à b : (nombre de termes) × (moyenne des extrêmes)."),
 "cm-":()=>vnote("Teste (1) seule jusqu’au bout, puis cache (1) et teste (2) seule. Ne combine que si aucune ne suffit. Pour prouver « insuffisant », trouve deux exemples qui donnent deux réponses différentes."),
 "r-deduc":()=>'<div class="lg"><div>'+chip("Si A alors B")+'</div><div class="lgr">'+chip("non B → non A","g")+'<span class="ok">'+ok+' contraposée</span></div><div class="lgr">'+chip("B → A","r")+'<span class="ko">'+ko+' réciproque</span></div><div class="lgr">'+chip("non A → non B","r")+'<span class="ko">'+ko+' faux aussi</span></div><div class="lgr">'+chip("« Seuls A font B » = si B alors A")+"</div></div>",
 "r-syllo":()=>venn("A","B","certains A sont B")+vnote("Dessine les ensembles. Ne garde que ce qui est vrai dans <b>tous</b> les dessins possibles. Total = A + B − les deux + aucun."),
 "r-ordre":()=>'<div class="slots">'+[1,2,3,4,5].map(i=>"<span>"+i+"</span>").join("")+"</div>"+vnote("Place d’abord les positions fixes, puis les blocs collés (« juste après »). Vérifie toujours qu’aucun échange n’est possible."),
 "r-menteur":()=>'<table class="mt"><tr><th>Si coupable =</th><th>qui dit vrai ?</th><th>ok ?</th></tr><tr><td>X</td><td>…</td><td class="ko">'+ko+'</td></tr><tr><td>Y</td><td>…</td><td class="ok">'+ok+"</td></tr></table>"+vnote("Raccourci : cherche deux affirmations contradictoires, l’une des deux est forcément le mensonge (ou la vérité)."),
 "r-affaiblir":()=>ARG("l","Affaiblir = casser le <b>lien</b> entre la preuve et la conclusion : autre cause, groupe témoin sans la cause, mauvais indicateur."),
 "r-renforcer":()=>ARG("l","Renforcer = consolider le <b>lien</b> : écarter les autres causes, montrer un groupe témoin sans effet."),
 "r-hyp":()=>ARG("l","L’hypothèse implicite est le <b>pont</b> invisible. Test : nie la proposition ; si l’argument s’effondre, c’est elle."),
 "r-faille":()=>ARG("l","Cherche l’erreur de <b>lien</b> : corrélation prise pour causalité, cause commune, généralisation hâtive."),
 "r-concl":()=>ARG("c","La bonne conclusion est la plus <b>modeste</b> qui découle des faits. Une prédiction ou une généralisation est presque toujours fausse."),
 "r-paral":()=>flow(chip("Tous les A sont B"),chip("x est B"),arr("donc"),chip("x est A ?","r"))+vnote("Remplace les mots par des lettres et compare les <b>squelettes</b>, pas les thèmes."),
 "e-gram":()=>flow(chip("participe + avoir"),arr("COD avant ?"),chip("oui : accord","g"),chip("non : invariable","r"))+vnote("Bien que → subjonctif ; après que → indicatif ; « il a fallu », « fait + infinitif », « se rendre compte » : invariables."),
 "e-homo":()=>flow(chip("quoique = bien que"),chip("quoi que = quelle que soit la chose que"),chip("quel que + être"))+vnote("Remplace par un équivalent pour trancher."),
 "e-lex":()=>flow(chip("conjoncture ≠ conjecture"),chip("imminent ≠ éminent"),chip("perpétrer ≠ perpétuer"),chip("infliger ≠ affliger"))+vnote("Tiens une liste de tes paronymes ratés."),
 "e-pleo":()=>flow(chip("prévoir (à l’avance)","r"),chip("monter (en haut)","r"),chip("collaborer (ensemble)","r"))+vnote("Si un mot contient déjà l’idée d’un autre, c’est un pléonasme."),
 "e-reform":()=>'<table class="mt"><tr><th>Nuance</th><th>Original</th><th>Réponse</th></tr><tr><td>négations</td><td>?</td><td>?</td></tr><tr><td>certitude</td><td>?</td><td>?</td></tr><tr><td>lien logique</td><td>?</td><td>?</td></tr></table>'+vnote("La bonne reformulation garde <b>toutes</b> les nuances : nombre de négations, degré de certitude, cause ou concession."),
 "e-expr":()=>vnote("Le concepteur choisit des expressions dont le sens courant est faux. Méfie-toi de la réponse « intuitive »."),
 "e-connect":()=>'<table class="mt"><tr><th>Opposition</th><th>Cause</th><th>Conséquence</th><th>Ajout</th></tr><tr><td>mais, néanmoins, en revanche</td><td>car, puisque</td><td>donc, si bien que, ainsi</td><td>de plus, en outre</td></tr></table>'+vnote("Nomme le lien entre les deux idées <b>avant</b> de lire les propositions."),
 "e-suite":()=>flow(chip("Au départ"),arr(""),chip("Ensuite"),arr(""),chip("Enfin"),arr(""),chip("Ce choix…"))+vnote("Les mots de liaison et les reprises (ce, cette, son) imposent l’ordre."),
 "l-dom":()=>cycle07()+vnote("Les valeurs bouclent de 0 à 6. Traite le haut et le bas séparément, puis compare le haut avec le bas précédent."),
 "l-cart":()=>flow(chip("valeurs : une suite"),chip("couleurs : un cycle de 2 ou 4"))+vnote("Valide les deux règles séparément."),
 "l-spat":()=>vnote("Méthode : une ligne par propriété (forme, rotation, remplissage, points). Chaque ligne devient une suite simple ; cherche aussi les cycles de 2 et les liens entre deux lignes."),
 "l-grille":()=>flow(chip("règle sur la ligne 1"),arr("vérifie"),chip("ligne 2"),arr("applique"),chip("ligne 3","g"))+vnote("Teste dans l’ordre : somme, produit, différence, carrés."),
 "l-cube":()=>flow(chip("3 paires opposées"),arr(""),chip("élimine"),arr(""),chip("sens autour d’un coin","g"))+vnote("Ligne droite : deux faces séparées d’une case sont opposées. Escalier : les bouts d’un Z de quatre cases sont opposés. Pour départager deux reflets, lis les faces autour d’un coin dans le sens des aiguilles d’une montre, sur le patron puis sur le cube (dessus → droite → devant)."),
 "l-cpt":()=>vnote("Dessine la grille vue de dessus et écris la hauteur de chaque pile : le total est la somme de la grille, cubes cachés compris."),
 "l-intrus":()=>vnote("Trouve le critère commun à quatre éléments : premier, carré, multiple, écart constant, nombre de côtés…"),
 "c-":()=>flow(chip("question"),arr(""),chip("phrase du texte"),arr(""),chip("éliminer le hors-texte","g"))+vnote("Chaque bonne réponse a une phrase du texte qui la justifie.")
};
function typeVis(k){ if(TV[k]) return TV[k](); const pre=Object.keys(TV).find(p=>p.endsWith("-")&&k.startsWith(p)); return pre?TV[pre]():""; }

/* --- Visuels calculés à partir de la question --- */
function cubeVis(q){ if(!window.SPACE) return ""; if(q.cube) return SPACE.foldBlock(q.cube.net,q.cube.s,q.cube.view.split("")); if(q.stack) return SPACE.stackBlock(q.stack); return ""; }
const CMP={0:[1,0,null],1:[0,1,null],2:[0,0,1],3:[1,1,null],4:[0,0,0]};
function cmPath(a,ch){
  const p=CMP[a], row=(lab,v)=>'<div class="cmr"><span>'+lab+'</span><span class="cmv '+(v===null?"na":v?"y":"n")+'">'+(v===null?"pas besoin de tester":v?ok+" suffit":ko+" ne suffit pas")+"</span></div>";
  return row("(1) seule",p[0])+row("(2) seule",p[1])+row("(1) et (2) ensemble",p[2])+'<div class="cmres">→ Réponse <b>'+LETTERS[a]+"</b>"+(ch!=null&&ch!==a?' · tu as coché <b class="kot">'+LETTERS[ch]+"</b>":"")+"</div>";
}
/* Tableau des propriétés des figures, construit à partir de la question */
const FRE=/\[F:([a-z]+),(\d+),([ef]),(\d)\]/;
const fpar=s=>{ const m=FRE.exec(String(s)); return m?{sp:m[1]+","+m[2]+","+m[3]+","+m[4],sh:m[1],r:+m[2],f:m[3],n:+m[4]}:null; };
const FN={arrow:"flèche",tri:"triangle",sq:"carré",pent:"pentagone",hand:"aiguille"};
function figVis(q){
  const seq=[...String(q.q).matchAll(new RegExp(FRE.source,"g"))].map(m=>fpar(m[0]));
  let cols=[], mode="";
  if(seq.length>=3){ mode="seq"; seq.forEach((f,i)=>cols.push({f,lab:String(i+1),cls:""})); const an=fpar(q.c[q.a]); if(an) cols.push({f:an,lab:"?",cls:"g"}); }
  else { const ch=q.c.map(fpar); if(ch.every(Boolean)){ mode="intrus"; ch.forEach((f,i)=>cols.push({f,lab:LETTERS[i],cls:i===q.a?"g":""})); } }
  if(cols.length<3) return "";
  const td=(c,v)=>'<td class="'+c.cls+'">'+v+"</td>";
  const sameSh=cols.every(c=>c.f.sh===cols[0].f.sh);
  const row=(name,fn)=>"<tr><th>"+name+"</th>"+cols.map(c=>td(c,fn(c.f))).join("")+"</tr>";
  let h='<div class="fgt"><table class="mt"><tr><th></th>'+cols.map(c=>'<th class="'+c.cls+'">'+c.lab+"</th>").join("")+"</tr>"
   +row("Figure",f=>fig(f.sp))+(sameSh?"":row("Forme",f=>FN[f.sh]||f.sh))
   +row("Rotation",f=>f.r+"°")+row("Remplissage",f=>f.f==="f"?"plein":"vide")+row("Points",f=>f.n)+"</table></div>";
  if(mode==="seq"){
    const k=seq, dr=k.slice(1).map((f,i)=>((f.r-k[i].r)%360+360)%360), notes=[];
    if(dr.length&&dr.every(x=>x===dr[0])) notes.push("rotation <b>+"+dr[0]+"°</b> à chaque figure");
    const fl=k.map(f=>f.f).join("");
    if(/^(ef)+e?$|^(fe)+f?$/.test(fl)) notes.push("remplissage <b>alterné</b>"); else if(/^e+$|^f+$/.test(fl)) notes.push("remplissage <b>constant</b>");
    notes.push("points : <b>"+k.map(f=>f.n).join(", ")+"</b>");
    h+=vnote("Lis le tableau ligne par ligne : "+notes.join(" · ")+". La colonne verte respecte toutes les lignes à la fois.");
  } else h+=vnote("Compare les colonnes : quatre figures partagent la même relation entre leurs lignes ; la colonne verte (l’intrus) la casse.");
  return h;
}
function seriesVis(q){
  const line=String(q.q).split("\n").find(l=>/ · /.test(l)); if(!line) return "";
  const toks=line.split(" · ").map(t=>t.trim()); const ans=String(q.c[q.a]).trim();
  if(q.k==="l-num"){
    const nums=toks.map(t=>t==="?"?null:+t.replace(/\s/g,"")); if(nums.some(x=>x!==null&&isNaN(x))) return "";
    const kn=nums.filter(x=>x!==null); const d=kn.slice(1).map((x,i)=>x-kn[i]);
    const sg=x=>(x>0?"+":x<0?"−":"")+Math.abs(x);
    let h='<div class="ser">'+kn.map((x,i)=>'<span class="sn">'+x+"</span>"+(i<d.length?'<span class="sd">'+sg(d[i])+"</span>":"")).join("")+'<span class="sd">?</span><span class="sn g">'+esc(ans)+"</span></div>";
    const alt=d.length>=3&&d.some(x=>x>0)&&d.some(x=>x<0);
    if(alt){ const odd=kn.filter((x,i)=>i%2===0), even=kn.filter((x,i)=>i%2===1); h+=vnote("Les écarts changent de signe : deux suites imbriquées. Rangs impairs : <b>"+odd.join(", ")+"</b> · rangs pairs : <b>"+even.join(", ")+"</b>."); }
    else if(d.length>=2&&!d.every(x=>x===d[0])){ const d2=d.slice(1).map((x,i)=>x-d[i]); const rat=kn.every(x=>x!==0)&&kn.slice(1).every((x,i)=>x%kn[i]===0)?kn.slice(1).map((x,i)=>x/kn[i]):null;
      h+=vnote("Écarts des écarts : <b>"+d2.map(sg).join(", ")+"</b>"+(rat?" · rapports : <b>× "+rat.join(", × ")+"</b>":"")+"."); }
    return h;
  }
  if(q.k==="l-let"||(q.k==="l-intrus"&&/^[A-Z]{2,4}$/.test(toks[0]))){
    const rk=c=>c.charCodeAt(0)-64; const cell=t=>t==="?"?'<span class="lt"><b>?</b><i>?</i></span>':'<span class="lt"><b>'+esc(t)+"</b><i>"+t.split("").map(rk).join("·")+"</i></span>";
    return '<div class="ser">'+toks.map(cell).join("")+(q.k==="l-let"?'<span class="lt g"><b>'+esc(ans)+"</b><i>"+(/^[A-Z]+$/.test(ans)?ans.split("").map(rk).join("·"):"")+"</i></span>":"")+"</div>"+vnote("Rangs : A1 · E5 · J10 · O15 · T20 · Z26. Au-delà de 26, retire 26.");
  }
  return "";
}
const NK=s=>String(s).replace(/[’‘]/g,"'").replace(/[«»]/g,"").toLowerCase();
function textVis(q){
  if(q.st!==1||!q.x) return ""; const b=BL.find(x=>x.id===q.bid), T=b&&b.texts[q.x]; if(!T) return "";
  const qs=[...String(q.m).matchAll(/«\s*([^»]{8,}?)\s*»/g)].map(m=>m[1].replace(/…/g,"").trim()).filter(x=>x.length>=8);
  for(const quote of qs){ const nq=NK(quote); for(let pi=0;pi<T.p.length;pi++){ const p=T.p[pi], i=NK(p).indexOf(nq); if(i>=0){
    return '<div class="hlp"><span class="tiny muted">Paragraphe '+(pi+1)+" de « "+esc(T.t.replace(/^Texte \d+ · /,""))+" »</span><p>"+esc(p.slice(0,i))+"<mark>"+esc(p.slice(i,i+quote.length))+"</mark>"+esc(p.slice(i+quote.length))+"</p></div>"; } } }
  return "";
}
function timeBar(ms,s){
  const sec=ms/1000, max=Math.max(70,sec*1.08), pc=x=>Math.min(100,x/max*100).toFixed(1);
  const col=sec<=s?"var(--good)":sec<=55?"var(--warn)":"var(--red)";
  return '<div class="tb"><div class="kv small"><span>Ton temps : <b>'+Math.round(sec)+' s</b></span><span class="muted">cible '+s+(s<55?" s · limite 55 s":" s")+"</span></div><div class=\"tbb\"><i style=\"width:"+pc(sec)+"%;background:"+col+"\"></i><u style=\"left:"+pc(s)+"%\" title=\"cible\"></u><u class=\"l\" style=\"left:"+pc(55)+"%\" title=\"55 s\"></u></div></div>";
}
function steps(t){ const L=String(t).split(/(?<=[.!?✓])\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ0-9(«])/).filter(x=>x.trim()); return L.length>1?'<ol class="stp">'+L.map(x=>"<li>"+rich(x)+"</li>").join("")+"</ol>":rich(t); }

/* --- Ton choix face à la bonne réponse --- */
const NUMRE=/^([+-]?\d+(?:[.,]\d+)?)(?:\/(\d+(?:[.,]\d+)?))?\s*([^\d]*)$/;
function pnum(s){
  s=String(s); if(/[$\[*]/.test(s)) return null;
  s=s.replace(/[   ]/g," ").replace(/−/g,"-").trim().replace(/(\d) (?=\d{3}(?!\d))/g,"$1");
  const hm=/^(\d+)\s*h(?:\s*(\d{1,2})(?:\s*min)?)?$/.exec(s); if(hm) return {v:+hm[1]*60+(+hm[2]||0),u:"min",fr:false};
  const m=NUMRE.exec(s); if(!m) return null;
  let v=parseFloat(m[1].replace(",",".")); const fr=!!m[2];
  if(fr){ const d=parseFloat(m[2].replace(",",".")); if(!d) return null; v/=d; }
  return {v,u:m[3].trim(),fr};
}
function numSep(me,go){
  const x=pnum(me), y=pnum(go); if(!x||!y||x.u!==y.u||x.v===y.v) return "";
  const near=(p,q)=>Math.abs(p-q)<1e-9*Math.max(1,Math.abs(q)), r=y.v!==0?x.v/y.v:null; let what="";
  if(r!==null){
    if(near(r,2)) what="le double de la bonne"; else if(near(r,0.5)) what="la moitié de la bonne"; else if(near(r,-1)) what="l’opposé de la bonne";
    else if(Math.abs(r)>=3&&near(r,Math.round(r))) what=Math.round(r)+" fois la bonne";
    else if(r!==0&&Math.abs(1/r)>=3&&near(1/r,Math.round(1/r))) what=Math.round(1/r)+" fois plus petite que la bonne";
  }
  const d=x.v-y.v, dur=n=>{ const t=Math.abs(n), h=Math.floor(t/60), mn=Math.round(t-h*60); return (n<0?"−":"+")+(h?h+" h"+(mn?" "+mn:""):mn+" min"); };
  const gap=(x.fr||y.fr)?"":" · écart : <b>"+(x.u==="min"&&Number.isInteger(d)?dur(d):(d>0?"+":"")+fmt(d,3)+(x.u?" "+esc(x.u):""))+"</b>";
  if(x.u==="%"&&!what) return "Ta réponse est trop "+(d>0?"haute":"basse")+" de <b>"+fmt(Math.abs(d),3)+" point"+(Math.abs(d)>=2?"s":"")+"</b>.";
  if(what) return "Ta réponse vaut <b>"+what+"</b>"+gap+".";
  if(r!==null&&r>0) return "Ta réponse est <b>"+fmt(Math.abs((r-1)*100),1)+" % trop "+(r>1?"haute":"basse")+"</b>"+gap+".";
  return gap?"Écart avec la bonne réponse"+gap.replace(" · écart","")+".":"";
}
const SUITN={H:"cœur",D:"carreau",C:"trèfle",S:"pique"};
function tokSep(me,go){
  const out=[], diff=(lab,p,q)=>{ if(p!==q) out.push(lab+" : <b>"+p+"</b> au lieu de <b>"+q+"</b>"); };
  const f1=fpar(me), f2=fpar(go);
  if(f1&&f2){ diff("Forme",FN[f1.sh]||f1.sh,FN[f2.sh]||f2.sh); diff("Rotation",f1.r+"°",f2.r+"°"); diff("Remplissage",f1.f==="f"?"plein":"vide",f2.f==="f"?"plein":"vide"); diff("Points",f1.n,f2.n); return out; }
  const DR=/^\s*\[D:([0-6?])\|([0-6?])\]\s*$/, d1=DR.exec(me), d2=DR.exec(go);
  if(d1&&d2){ diff("1re moitié",d1[1],d2[1]); diff("2e moitié",d1[2],d2[2]); return out; }
  const CR=/^\s*\[C:(\d{1,2})([HDCS]?)\]\s*$/, c1=CR.exec(me), c2=CR.exec(go), cv=v=>v==="1"?"As":v;
  if(c1&&c2){ diff("Valeur",cv(c1[1]),cv(c2[1])); if(c1[2]&&c2[2]) diff("Couleur",SUITN[c1[2]],SUITN[c2[2]]); return out; }
  const KR=/^\s*\[K:([orpxsd])([orpxsd])([orpxsd])\]\s*$/, k1=KR.exec(me), k2=KR.exec(go), SY=(window.SPACE&&SPACE.SYM)||{};
  if(k1&&k2){
    const A=k1.slice(1), B=k2.slice(1);
    if(A.slice().sort().join("")===B.slice().sort().join("")){
      const cyc=s=>[s.join(""),s[1]+s[2]+s[0],s[2]+s[0]+s[1]];
      if(!cyc(B).includes(A.join(""))) out.push("Les mêmes trois symboles, mais dans l’ordre inverse autour du coin : ton cube est <b>l’image miroir</b> du bon.");
      return out;
    }
    ["Dessus","Devant","Côté droit"].forEach((lab,i)=>diff(lab,SY[A[i]]||A[i],SY[B[i]]||B[i])); return out;
  }
  if(/^[A-Z]{1,4}$/.test(me)&&/^[A-Z]{1,4}$/.test(go)&&me.length===go.length){
    const rk=c=>c.charCodeAt(0)-64;
    for(let i=0;i<me.length;i++) if(me[i]!==go[i]){ const o=rk(me[i])-rk(go[i]); out.push((me.length>1?(i+1)+(i?"e":"re")+" lettre : ":"")+"<b>"+me[i]+"</b> (rang "+rk(me[i])+") au lieu de <b>"+go[i]+"</b> (rang "+rk(go[i])+") · décalage de "+(o>0?"+":"−")+Math.abs(o)); }
  }
  return out;
}
const CMT={0:[1,0,1],1:[0,1,1],2:[0,0,1],3:[1,1,1],4:[0,0,0]};
function cmSep(a,g){
  const A=CMT[a], G=CMT[g], out=[], j=(x,y)=>"tu l’as jugée <b>"+(x?"suffisante":"insuffisante")+"</b>, elle "+(y?"suffit":"ne suffit pas");
  if(A[0]!==G[0]) out.push("(1) seule : "+j(A[0],G[0])+".");
  if(A[1]!==G[1]) out.push("(2) seule : "+j(A[1],G[1])+".");
  if(A[0]===G[0]&&A[1]===G[1]&&A[2]!==G[2]) out.push("(1) et (2) ensemble : tu les as jugées <b>"+(A[2]?"suffisantes":"insuffisantes")+"</b>, elles "+(G[2]?"suffisent":"ne suffisent pas")+".");
  return out;
}
/* Différence mot à mot entre deux réponses proches (phrases, formulations). */
function wdiff(me,go){
  if(/[$\[]|\*\*/.test(me+go)) return null;
  const A=String(me).split(/\s+/).filter(Boolean), B=String(go).split(/\s+/).filter(Boolean);
  if(A.length<3||B.length<3||A.length>60||B.length>60) return null;
  const N=t=>t.toLowerCase().replace(/^[«"(]+|[.,;:!?»")]+$/g,""), n=A.length, m=B.length, L=[];
  for(let i=0;i<=n;i++){ L.push(new Array(m+1).fill(0)); }
  for(let i=n-1;i>=0;i--) for(let k=m-1;k>=0;k--) L[i][k]=N(A[i])===N(B[k])?L[i+1][k+1]+1:Math.max(L[i+1][k],L[i][k+1]);
  const com=L[0][0]; if(com<Math.ceil(0.6*Math.max(n,m))||(com===n&&com===m)) return null;
  const ka=new Array(n).fill(false), kb=new Array(m).fill(false); let i=0,k=0;
  while(i<n&&k<m){ if(N(A[i])===N(B[k])){ ka[i]=kb[k]=true; i++; k++; } else if(L[i+1][k]>=L[i][k+1]) i++; else k++; }
  const show=(T,keep,cls)=>T.map((t,x)=>keep[x]?esc(t):'<mark class="dx '+cls+'">'+esc(t)+"</mark>").join(" ");
  return [show(A,ka,"me"),show(B,kb,"gd")];
}
function quoteOf(m){ const x=/«\s*([^»]{8,}?)\s*»/.exec(String(m||"")); return x?x[1].trim():""; }
function trapOfM(m){ const s=String(m||"").split(/(?<=[.!?])\s+/).find(x=>/piège/i.test(x)); return s||""; }
function cmpBlock(q,a,stamp){
  if(a===null||a===undefined||a===q.a||!q.c||q.c[a]===undefined) return "";
  const me=q.c[a], go=q.c[q.a]; let hm=rich(me), hg=rich(go), sep=[];
  if(q.st===4) sep=cmSep(a,q.a);
  else { const wd=wdiff(me,go); if(wd){ hm=wd[0]; hg=wd[1]; sep.push("Les mots surlignés sont ce qui change entre les deux réponses : c’est là que se joue la question."); }
    else { const ns=numSep(me,go); sep=ns?[ns]:tokSep(me,go); } }
  const trap=(q.w&&q.w[a])||trapOfM(q.m), ev=q.st===1?quoteOf(q.m):"";
  const why=!ev&&[1,3,5].includes(q.st)?(String(q.m||"").split(/(?<=[.!?])\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ«(])/)[0]||""):"";
  return '<div class="blk cmpb"><b class="t">Ton choix face à la bonne réponse</b><div class="cmp">'
   +'<div class="cmpc me">'+(stamp||"")+'<div class="cmph"><span class="L">'+LETTERS[a]+'</span>Ton choix</div><div class="cmpx">'+hm+"</div>"+(trap?'<div class="cmpw"><b>Pourquoi tu t’es fait avoir :</b> '+rich(trap)+"</div>":"")+"</div>"
   +'<div class="cmpc gd"><div class="cmph"><span class="L">'+LETTERS[q.a]+'</span>Bonne réponse</div><div class="cmpx">'+hg+"</div>"+(ev?'<div class="cmpw"><b>Ce que dit le texte :</b> « '+esc(ev)+" »</div>":why.length>=25?'<div class="cmpw"><b>Pourquoi c’est elle :</b> '+rich(why)+"</div>":"")+"</div>"
   +"</div>"+(sep.length?'<div class="cmps"><b>Ce qui les sépare</b><ul>'+sep.map(x=>"<li>"+x+"</li>").join("")+"</ul></div>":"")+"</div>";
}

/* --- La méthode, dessinée : calculée à partir de la question (cubes, patrons, empilements) ; sinon le texte, avec ses calculs mis en avant --- */
const METHV=(()=>{
  const PCOL=["var(--accent)","#8b5cf6","#0ea5e9"];
  const ic=c=>'<svg class="y3" width="24" height="24" viewBox="0 0 100 100" role="img" aria-label="'+SPACE.SYM[c]+'" style="color:var(--c3-sym)">'+SPACE.symSVG(c)+"</svg>";
  const seq=a=>'<span class="mv-s">'+a.map(ic).join("<b>→</b>")+"</span>";
  const ttl=(t,sub)=>'<b class="mv-t">'+t+"</b>"+(sub?'<span class="mv-n">'+sub+"</span>":"");
  const K=/^\s*\[K:([orpxsd])([orpxsd])([orpxsd])\]\s*$/, Y=/^\s*\[Y:([orpxsd])\]/;
  const cub=v=>SPACE.cubeSVG(v[0],v[1],v[2]);
  /* Patron dont les cases sont teintées : tint(i) → [couleur, opacité] ou null */
  function net(key,syms,tint){
    const C=SPACE.NETS[key].c, s=36, w=(Math.max(...C.map(c=>c[0]))+1)*s, h=(Math.max(...C.map(c=>c[1]))+1)*s;
    return '<svg class="mv-net" width="'+(w+4)+'" height="'+(h+4)+'" viewBox="-2 -2 '+(w+4)+" "+(h+4)+'" role="img" aria-label="Patron en couleurs">'+C.map((c,i)=>{ const t=tint(i), R='<rect x="'+c[0]*s+'" y="'+c[1]*s+'" width="'+s+'" height="'+s+'"';
      return R+' fill="var(--c3-top)"/>'+(t?R+' fill="'+t[0]+'" fill-opacity="'+t[1]+'"/>':"")+R+' fill="none" stroke="var(--c3-line)" stroke-width="1.4"/><g transform="translate('+c[0]*s+","+c[1]*s+") scale("+(s/100)+')" style="color:var(--c3-sym)">'+SPACE.symSVG(syms[i])+"</g>"; }).join("")+"</svg>";
  }
  /* Quel cube ? : paires en couleur, élimination, puis sens autour du coin */
  function cubes(q,cube,views){
    const syms=q.cube.s, neg=/ne peut pas/i.test(q.q), pairs=[], seen={};
    [...syms].forEach(s=>{ if(seen[s]) return; const o=SPACE.oppOf(cube,s); seen[s]=seen[o]=1; pairs.push([s,o]); });
    const good=views.map(v=>SPACE.okView(cube,v[0],v[1],v[2])), bad=views.map(v=>pairs.find(p=>v.includes(p[0])&&v.includes(p[1])));
    if(good.some((g,i)=>g!==(neg?i!==q.a:i===q.a))) return null;
    const out=[ttl("Colorie les 3 paires opposées","Même couleur = faces opposées, jamais visibles ensemble.")+'<div class="mv-w">'+net(q.cube.net,syms,i=>[PCOL[pairs.findIndex(p=>p.includes(syms[i]))],.38])+'<div class="mv-p">'+pairs.map((p,i)=>'<span style="--c:'+PCOL[i]+'">'+ic(p[0])+"<b>↔</b>"+ic(p[1])+"</span>").join("")+"</div></div>"];
    const left=views.map((v,i)=>i).filter(i=>!bad[i]), solo=neg?!!bad[q.a]:left.length===1;
    if(bad.some(Boolean)) out.push(ttl(neg?"Cherche la paire interdite":"Barre les cubes qui montrent une paire",neg?"Un seul cube montre deux faces opposées : c’est l’impossible.":"")+'<div class="mv-g">'+views.map((v,i)=>{ const win=solo&&i===q.a, off=!!bad[i]&&!win;
      return '<div class="mv-c'+(win?" g":off?" x":"")+'"><span class="mv-l">'+LETTERS[i]+(off?" ✗":win?" ✓":"")+"</span>"+cub(v)+'<span class="mv-f">'+(bad[i]?ic(bad[i][0])+"↔"+ic(bad[i][1]):win?"la réponse":neg?"possible":"reste")+"</span></div>"; }).join("")+"</div>");
    if(!solo) out.push(ttl("Compare le sens autour du coin","Sur le cube, lis dessus → droite → devant. Sur le patron, lis les 3 mêmes faces dans le sens des aiguilles d’une montre.")+'<div class="mv-rs">'+left.map(i=>{ const [t,f,r]=views[i], win=i===q.a, same=good[i];
      return '<div class="mv-r'+(win?" g":same?"":" x")+'"><span class="mv-l">'+LETTERS[i]+"</span>"+cub(views[i])+'<div><div><span class="mv-k">Cube</span>'+seq([t,r,f])+'</div><div><span class="mv-k">Patron</span>'+seq(same?[t,r,f]:[t,f,r])+'</div><b class="mv-v">'+(same?"Même sens ✓":"Sens inverse : reflet ✗")+(win?" · la réponse":"")+"</b></div></div>"; }).join("")+"</div>");
    return out;
  }
  /* Quelle face est opposée ? */
  function opposite(q,cube){
    const g=Y.exec(q.c[q.a])[1], t=SPACE.oppOf(cube,g), syms=[...q.cube.s], rest=syms.filter(s=>s!==g&&s!==t);
    const end='<div class="mv-w"><span class="mv-o">'+ic(t)+"<b>↔</b>"+ic(g)+'</span><span class="mv-x">'+rest.map(ic).join("")+"</span></div>";
    const vs=[...String(q.q).matchAll(/\[K:([orpxsd]{3})\]/g)].map(m=>[...m[1]]);
    if(vs.length){
      const nb=new Set(vs.flat().filter(s=>s!==t)); if(vs.some(v=>!v.includes(t))||nb.size!==4||nb.has(g)) return null;
      return [ttl("Suis la face commune","Elle est dans les deux vues. Note les faces qui la touchent.")+'<div class="mv-rs">'+vs.map(v=>'<div class="mv-r">'+cub(v)+'<div><span class="mv-k">'+ic(t)+' touche</span><span class="mv-s">'+v.filter(s=>s!==t).map(ic).join("")+"</span></div></div>").join("")+"</div>",
        ttl("La face jamais vue à côté est l’opposée","Barrées : les 4 voisines.")+end];
    }
    if(!/\[N:/.test(q.q)) return null;
    const F=SPACE.fold(q.cube.net), C=SPACE.NETS[q.cube.net].c, anc=i=>{ const r=[]; while(i>=0){ r.push(i); i=F[i].p; } return r; };
    const a=syms.indexOf(t), b=syms.indexOf(g), A=anc(a), B=anc(b), top=A.find(x=>B.includes(x)), path=A.slice(0,A.indexOf(top)+1).concat(B.slice(0,B.indexOf(top)));
    const line=path.length===3&&(C[a][0]===C[b][0]||C[a][1]===C[b][1]);
    return [ttl(line?"Même ligne, une case d’écart":"Les deux bouts d’un Z",line?"Pars de la face demandée et saute une case : tu tombes sur l’opposée.":"Pars de la face demandée et suis le Z : l’opposée est à l’autre bout.")+'<div class="mv-w">'+net(q.cube.net,syms,i=>i===a||i===b?["var(--accent)",.55]:path.includes(i)?["var(--accent)",.18]:null)+"</div>",
      ttl("Vérifie avec les 4 autres","Barrées : elles touchent la face demandée une fois le cube plié.")+end];
  }
  /* Combien de cubes ? */
  function pile(q){
    const H=SPACE.parseStack(q.stack), tot=SPACE.stackInfo(q.stack).tot, ans=parseInt(q.c[q.a],10), sum=r=>r.reduce((x,y)=>x+y,0), n=Math.round(Math.cbrt(tot+ans)), comp=ans!==tot;
    if(comp&&!(n*n*n===tot+ans&&/ajouter|manque/i.test(q.q))) return null;
    const out=[ttl("Écris la hauteur de chaque pile","Vue de dessus : les cubes cachés sont comptés d’office.")+'<div class="mv-w">'+SPACE.stackSVG(q.stack,false)+'<table class="mt hm"><caption>Vue de dessus</caption>'+H.map(r=>"<tr>"+r.map(x=>"<td>"+(x||"·")+"</td>").join("")+"</tr>").join("")+"</table></div>",
      ttl("Additionne ligne par ligne")+'<div class="mv-a">'+H.map(r=>'<span class="mx">'+r.join(" + ")+" <b>= "+sum(r)+"</b></span>").join("")+'<span class="mx'+(comp?"":" g")+'">'+H.map(sum).join(" + ")+" <b>= "+tot+"</b></span></div>"];
    if(comp) out.push(ttl("Complète le grand cube")+'<div class="mv-a"><span class="mx">'+[n,n,n].join(" × ")+" <b>= "+n*n*n+'</b></span><span class="mx g">'+n*n*n+" − "+tot+" <b>= "+ans+"</b></span></div>");
    return out;
  }
  function vis(q){ try{
    if(!window.SPACE) return null; if(q.stack) return pile(q); if(!q.cube) return null;
    const cube=SPACE.cubeOf(q.cube.net,q.cube.s), v=q.c.map(c=>K.exec(c));
    if(v.every(Boolean)) return cubes(q,cube,v.map(m=>m.slice(1)));
    return Y.test(q.c[q.a])&&/oppos/i.test(q.q)?opposite(q,cube):null;
  }catch(e){ return null; } }
  /* « Dans ta tête » : décompose les calculs écrits dans la méthode. Tout est recalculé ; si le résultat ne colle pas ou si le calcul est évident, rien ne s’affiche. Chaque étape = [geste, calcul]. */
  const tete=(()=>{
    const NUM="(?:\\d{1,3}(?:[ \\u00a0\\u202f]\\d{3})+(?!\\d)|\\d+)(?:,\\d+)?", U="(?:\\s?(?:€|km\\/h|km|cm|h)(?![a-zé]))?";
    const EX=new RegExp(NUM+U+"(?:\\s*[×÷]\\s*"+NUM+U+")+\\s*=\\s*"+NUM,"g"), ES=new RegExp(NUM+U+"\\s*[+−]\\s*"+NUM+U+"\\s*=\\s*"+NUM,"g"), EP=new RegExp("\\d+\\s?%\\s(?:de|du|des)\\s"+NUM+U+"\\s*=\\s*"+NUM,"g");
    const val=s=>(s.match(new RegExp(NUM,"g"))||[]).map(x=>+x.replace(/\s/g,"").replace(",",".")), int=Number.isInteger, R=x=>Math.round(x*1e6)/1e6;
    const F=n=>{ const p=fmt(n,4).split(","); return p[0].replace(/\B(?=(\d{3})+$)/g,"\u00a0")+(p[1]?","+p[1]:""); };
    const dig=n=>String(n).split("").map((d,i,a)=>+d*Math.pow(10,a.length-1-i)).filter(Boolean), plus=a=>a.map(F).join(" + "), zer=z=>z>1?"les "+z+" zéros":"le zéro";
    function pct(n,p){
      if(p===50) return [["Prends la moitié",F(n)+" ÷ 2 = "+F(n/2)]];
      if(p===25) return [["La moitié, puis encore la moitié",F(n)+" → "+F(n/2)+" → "+F(n/4)]];
      if(p===75) return [["Prends un quart",F(n)+" ÷ 4 = "+F(n/4)],["Fois 3","3 × "+F(n/4)+" = "+F(n*.75)]];
      if(!int(p)||p<1||p>99) return null;
      const t=Math.floor(p/10), u=p%10, L=[["10 %",F(n)+" ÷ 10 = "+F(n/10)]], S=[];
      if(p===90) return L.concat([["Retire ces 10 %",F(n)+" − "+F(n/10)+" = "+F(n*.9)]]);
      if(t){ if(t>1) L.push([t*10+" %",t+" × "+F(n/10)+" = "+F(R(n*t/10))]); S.push(R(n*t/10)); }
      if(u===5){ L.push(["5 %, la moitié de 10 %",F(n/10)+" ÷ 2 = "+F(n/20)]); S.push(n/20); }
      else if(u){ L.push(["1 %",F(n)+" ÷ 100 = "+F(n/100)]); if(u>1) L.push([u+" %",u+" × "+F(n/100)+" = "+F(R(n*u/100))]); S.push(R(n*u/100)); }
      if(S.length>1) L.push(["Additionne",plus(S)+" = "+F(R(n*p/100))]);
      return L;
    }
    function mulInt(a,b){
      const c=a*b, mn=Math.min(a,b); if(c<=100||mn<2) return null;
      let z=0; while(a%10===0){ a/=10; z++; } while(b%10===0){ b/=10; z++; } if(a>b) [a,b]=[b,a];
      const core=a*b, L=[]; if(a===1||(core<=100&&mn<=10)) return null;
      if(z) L.push(["Oublie "+zer(z),F(a)+" × "+F(b)+(core<=100?" = "+F(core):"")]);
      if(core>100){
        const nine=[a,b].find(x=>x%10===9&&x<100), q=a===25&&b%4===0?b:b===25&&a%4===0?a:0;
        if(a===5) L.push(["Fais × 10",F(b)+" × 10 = "+F(b*10)],["Coupe en deux",F(b*10)+" ÷ 2 = "+F(core)]);
        else if(q) L.push(["25 = 100 ÷ 4 : divise par 4",F(q)+" ÷ 4 = "+F(q/4)],["Fois 100",F(q/4)+" × 100 = "+F(core)]);
        else if(nine){ const o=core/nine; L.push(["Arrondis "+nine+" à "+(nine+1),F(o)+" × "+(nine+1)+" = "+F(o*(nine+1))],["Retire "+F(o)+" en trop",F(o*(nine+1))+" − "+F(o)+" = "+F(core)]); }
        else { if(a>99) return null; const s=a<10?b:a, o=core/s, P=dig(s); L.push(["Découpe "+F(s),F(s)+" = "+plus(P)],["Multiplie chaque morceau",P.map(p=>F(p)+" × "+F(o)+" = "+F(p*o)).join(" · ")],["Additionne",plus(P.map(p=>p*o))+" = "+F(core)]); }
      }
      if(z) L.push(["Remets "+zer(z),F(core)+" → "+F(c)]);
      return L;
    }
    function mul(a,b){
      if(int(a)&&int(b)) return mulInt(a,b);
      const c=R(a*b), n=int(a)?a:b, d=int(a)?b:a, p=R(d*100);
      if(int(n)&&n>=10&&int(p)&&d<2){
        if(d<1){ const L=pct(n,p); return L&&[["Lis-le en pourcentage","× "+F(d)+" = "+F(p)+" %"]].concat(L); }
        const L=pct(n,R(p-100)); return L&&[["Lis-le en pourcentage","× "+F(d)+" = + "+F(p-100)+" %"]].concat(L,[["Ajoute au départ",F(n)+" + "+F(R(c-n))+" = "+F(c)]]);
      }
      const dec=x=>{ let k=0; while(k<6&&!int(R(x*Math.pow(10,k)))) k++; return k; }, i=dec(a), j=dec(b), A=R(a*Math.pow(10,i)), B=R(b*Math.pow(10,j)), sub=mulInt(A,B);
      return [["Oublie la virgule",F(A)+" × "+F(B)+(sub?"":" = "+F(A*B))]].concat(sub||[],[["Remets "+(i+j)+" chiffre"+(i+j>1?"s":"")+" après la virgule",F(A*B)+" → "+F(c)]]);
    }
    function div(a,b){
      if(!b) return null; const c=R(a/b), L=[]; let A=a, B=b; if(Math.abs(c*b-a)>1e-9*Math.max(1,a)) return null;
      const both=(t,x,y)=>{ L.push([t,F(A)+" ÷ "+F(B)+" = "+F(x)+" ÷ "+F(y)]); A=x; B=y; }, p10=x=>x===10||x===100||x===1000;
      const end=()=>{ if(!L.length) return null; if(!L[L.length-1][1].endsWith(" "+F(c))) L.push(["Termine",F(A)+" ÷ "+F(B)+" = "+F(c)]); return L; };
      if(!int(B)){ const k=[2,4,10,100,1000].find(k=>int(R(A*k))&&int(R(B*k))); if(!k) return null; both("Enlève la virgule : les deux × "+k,R(A*k),R(B*k)); }
      if(!int(A)||(!L.length&&(B===1||p10(B)||(A<=100&&B<=10&&int(c))))) return null;
      let z=0; while(A%Math.pow(10,z+1)===0&&B%Math.pow(10,z+1)===0) z++;
      if(z) both("Barre "+(z>1?z+" zéros":"un zéro")+" de chaque côté",A/Math.pow(10,z),B/Math.pow(10,z));
      if(B===1||p10(B)) return end();
      if(!int(c)){ const q=Math.floor(c), r=A-B*q; if(!q||B>20||c>=100||!int(R(c*100))) return null;
        L.push(["Combien de fois "+B+" dans "+F(A)+" ?",B+" × "+q+" = "+F(B*q)+", reste "+r],["Partage le reste",r+" ÷ "+B+" = "+F(R(c-q))],["Assemble",q+" + "+F(R(c-q))+" = "+F(c)]); return L; }
      const m={5:2,25:4,50:2,125:8}[B]; if(m&&c>10){ both("Les deux × "+m,A*m,B*m); return end(); }
      if(B>10){ const g=[2,3,4,5,6,7,8,9].find(g=>B%g===0&&B/g<=10);
        if(g) both("Divise les deux par "+g,A/g,B/g);
        else { const P=c>5&&c<10?[5,c-5]:dig(c); L.push(["Combien de fois "+F(B)+" dans "+F(A)+" ?",P.map(p=>F(B)+" × "+F(p)+" = "+F(B*p)).join(" · ")]); if(P.length>1) L.push(["Additionne les fois",plus(P)+" = "+F(c)]); return end(); } }
      if(p10(B)||A<=10*B) return end();
      let X=A, t=0; while(X%10===0&&(X/10)%B===0){ X/=10; t++; }
      if(t&&X/B<=12) L.push(["Oublie "+zer(t),F(X)+" ÷ "+B+" = "+F(X/B)]);
      else { const P=dig(X/B); if(t) L.push(["Oublie "+zer(t),F(X)+" ÷ "+B]); L.push(["Découpe "+F(X),F(X)+" = "+plus(P.map(p=>p*B))],["Divise chaque morceau par "+B,P.map(p=>F(p*B)+" ÷ "+B+" = "+F(p)).join(" · ")],["Additionne",plus(P)+" = "+F(X/B)]); }
      if(t) L.push(["Remets "+zer(t),F(X/B)+" → "+F(c)]);
      return end();
    }
    /* Additions et soustractions : seulement avec retenue et au-dessus de 100 */
    function som(a,b,op){
      if(!int(a)||!int(b)||a<11||b<11||a<100&&(op==="−"||a+b<100)||(op==="+"?a%10+b%10<10:a%10>=b%10)) return null;
      let v=a; return dig(b).map((p,i)=>{ const w=op==="+"?v+p:v-p, s=[(i?"Puis ":"")+op+" "+F(p),F(v)+" "+op+" "+F(p)+" = "+F(w)]; v=w; return s; });
    }
    const box=(e,L)=>'<span class="tete"><b>Dans ta tête : '+e+"</b>"+L.map((s,i)=>'<span class="tt-r" style="--k:'+i+'"><i>'+(i+1)+"</i><span>"+s[0]+"</span><b>"+s[1]+"</b></span>").join("")+"</span>";
    return (x,raw)=>{ try{
      const t=String(x||"").replace(/\$[^$]*\$/g," ").replace(/\*\*/g,""), out=[], seen={};
      const add=(e,L)=>{ if(L&&L.length&&L.length<=8&&!seen[e]&&out.length<2){ seen[e]=1; out.push(raw?[e,L]:box(e,L)); } };
      (t.match(EX)||[]).forEach(s=>{ const N=val(s), O=s.match(/[×÷]/g), c=N.pop(); let v=N[0], any=false, L=[];
        O.forEach((o,i)=>{ const n=N[i+1], w=R(o==="×"?v*n:v/n), S=o==="×"?mul(v,n):div(v,n); if(S){ any=true; L=L.concat(S); } else L.push(["Calcule",F(v)+" "+o+" "+F(n)+" = "+F(w)]); v=w; });
        if(any&&Math.abs(v-c)<1e-6) add(N.map((n,i)=>(i?" "+O[i-1]+" ":"")+F(n)).join(""),L); });
      (t.match(EP)||[]).forEach(s=>{ const [p,n,c]=val(s); if(Math.abs(p*n/100-c)<1e-6) add(p+" % de "+F(n),pct(n,p)); });
      (t.match(ES)||[]).forEach(s=>{ const [a,b,c]=val(s), o=s.match(/[+−]/)[0]; if((o==="+"?a+b:a-b)===c) add(F(a)+" "+o+" "+F(b),som(a,b,o)); });
      return raw?out:out.join("");
    }catch(e){ return raw?[]:""; } };
  })();
  /* Autres questions : titre avant les deux-points, calculs dans une pastille */
  const CALC=/[\d(][\d\s.,×÷+−()\/%€²³-]*[=≈]\s?[−-]?\d[\d\s.,×÷+−=≈()\/%€²³-]*/g;
  const pill=h=>h.split(/(<[^>]*>)/).map(p=>p[0]==="<"?p:p.replace(CALC,m=>{ const t=m.replace(/[\s.,(×÷+−\/-]+$/,""), k=Math.max(t.lastIndexOf("="),t.lastIndexOf("≈")); return '<span class="mx">'+t.slice(0,k)+"<b>"+t.slice(k)+"</b></span>"+m.slice(t.length); })).join("");
  function step(x){ const m=/^([^:$\[«*(]{3,42}) : ([\s\S]+)$/.exec(String(x||"")); return (m?'<b class="mv-t">'+rich(m[1])+"</b>"+pill(rich(m[2])):pill(rich(x)))+tete(x); }
  return {vis,step,tete,txt:x=>pill(rich(x))};
})();

/* --- Le débrief complet, en pas à pas --- */
function splitSteps(t){ return String(t||"").split(/(?<=[.!?✓])\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ0-9(«])/).filter(x=>x.trim()); }
function ordN(n){ return n===1?"1re":n+"e"; }
/* ctx (sessions en direct) : {streak, broke, rec:{n, prev, same, since}} */
function debrief(q,a,ms,ctx){
  if(window.COR&&stepPref()==="pas") return COR.compact(q,a,ms,ctx); /* une étape = un écran */
  ctx=ctx||{};
  const s=q.s||55, kind=a===null||a===undefined?"vide":a!==q.a?"faux":ms>s*1000&&q.st!==1?"lent":"ok";
  const verdict={ok:'<span class="badge ok">Juste'+(q.st!==1?" et dans le temps":"")+"</span>",faux:'<span class="badge ko">Fausse : tu as coché '+LETTERS[a]+"</span>",vide:'<span class="badge">Laissée vide</span>',lent:'<span class="badge wa">Juste, mais trop lente</span>'}[kind];
  let auto="";
  if(q.st===4) auto=cmPath(q.a,a);
  else if(q.st===6) auto=cubeVis(q)||figVis(q)||seriesVis(q);
  else if(q.st===1) auto=textVis(q);
  const tv=typeVis(q.k||""), ty=TYPES[q.k]||{}, tname=ty.n||"";
  const rec=kind==="faux"&&ctx.rec?ctx.rec:null, streak=kind==="faux"?(ctx.streak||0):0;
  const pas=(stepPref()==="pas"&&kind!=="ok")||streak>=2||!!rec;
  let n=0; const S=lab=>{ n++; return ' data-s="'+n+'" data-lab="'+esc(lab)+'"'+(n===1?" data-on":""); };
  /* En-tête toujours visible */
  let h='<div class="row">'+verdict+'<span class="tiny muted">'+esc(tname)+"</span></div>";
  if(streak>=2) h+='<div class="strk" role="status"><span class="sdots" aria-hidden="true">'+Array.from({length:Math.min(streak,6)},(_,i)=>'<i style="--d:'+i+'"></i>').join("")+'</span><span><b>'+streak+" erreurs d’affilée</b><br><span class=\"small\">On ralentit : la correction passe en pas à pas. Lis chaque étape avant d’avancer.</span></span></div>";
  if(kind==="ok"&&ctx.broke) h+='<div class="brk" role="status"><span class="burst" aria-hidden="true">'+Array.from({length:10},(_,i)=>'<i style="--a:'+(i*36)+'deg"></i>').join("")+'</span><span><b>Série d’erreurs cassée.</b><br><span class="small">C’est exactement ce qu’il fallait : continue à ce rythme.</span></span></div>';
  if(q.st!==1&&ms) h+=timeBar(ms,s);
  /* Étapes */
  if(kind==="faux"){
    let stamp="", note="";
    if(rec){
      stamp='<div class="stamp" aria-hidden="true">'+(rec.same?"Même piège":"Récidive")+"<small>"+ordN(rec.n)+" fois</small></div>";
      note='<div class="recn small">'+(rec.same?"Tu as refait <b>exactement le même choix ("+LETTERS[a]+")</b> que la dernière fois. C’est ce piège précis qu’il faut casser : lis bien « Pourquoi tu t’es fait avoir ».":rec.prev!=null?"La dernière fois tu avais mis <b>"+LETTERS[rec.prev]+"</b>, cette fois <b>"+LETTERS[a]+"</b> : deux pièges différents. La méthode n’est pas encore en place, suis-la étape par étape.":"Cette question t’a déjà posé problème. Suis la méthode étape par étape.")+(rec.since?" <span class=\"muted\">Dans ton cahier depuis le "+esc(rec.since)+".</span>":"")+"</div>";
    }
    h+='<div class="cmpwrap'+(rec?" rec":"")+(rec&&rec.same?" same":"")+(streak>=2?" shk":"")+'"'+S("Ton erreur")+">"+cmpBlock(q,a,stamp)+note+"</div>";
  }
  h+='<div class="qwrap"'+S("La question")+'><div class="qtext small">'+rich(q.q)+'</div><div class="chs">'+q.c.map((c,i)=>'<div class="ch '+(i===q.a?"good":i===a?"bad":"")+'"><span class="L">'+LETTERS[i]+'</span><span class="grow small">'+rich(c)+"</span></div>").join("")+"</div></div>";
  if(auto||tv) h+='<div class="blk bv"'+S("Le voir")+'><b class="t">Le voir</b>'+auto+tv+"</div>";
  const tids=techIds(q);
  if(tids.length){
    const chips='<div class="tchips">'+tids.map(id=>'<button type="button" class="tchip" data-act="tech" data-t="'+id+'" aria-expanded="false"><span aria-hidden="true">⚡</span> '+esc(TECH[id].n)+"</button>").join("")+"</div>";
    if(q.sc&&q.sc.s&&q.sc.s.length){ const F=q.sc.s, nf2=F.length;
      h+='<div class="blk bx"'+S(nf2>1?"Raccourci 1/"+nf2:"Raccourci")+'><b class="t">Technique express · la route la plus courte</b>'+chips+'<ol class="stp fst">'+F.map((x,i)=>"<li"+(i?S("Raccourci "+(i+1)+"/"+nf2):"")+">"+rich(x)+(q.m===F.join(" ")?METHV.tete(x):"")+"</li>").join("")+'</ol><div class="tslot"></div></div>';
    } else h+='<div class="blk bx"'+S("Technique express")+'><b class="t">Technique express</b>'+chips+'<p class="small" style="margin:2px 0 0">'+esc(TECH[tids[0]].r)+'</p><div class="tslot"></div></div>';
  }
  const mv=METHV.vis(q), L=mv||splitSteps(q.m), tot=L.length, dupM=!!(q.sc&&q.sc.s&&q.m===q.sc.s.join(" "));
  if(dupM&&!mv){}
  else if(tot>1) h+='<div class="blk b1"'+S("Méthode 1/"+tot)+'><b class="t">La méthode d’un candidat à 600 · cible '+s+' s</b><ol class="stp">'+L.map((x,i)=>"<li"+(i?S("Méthode "+(i+1)+"/"+tot):"")+">"+(mv?x:METHV.step(x))+"</li>").join("")+"</ol>"+(mv?'<details class="tiny"><summary>Lire l’explication en mots</summary><p class="small">'+rich(q.m)+"</p></details>":"")+"</div>";
  else h+='<div class="blk b1"'+S("La méthode")+'><b class="t">La méthode d’un candidat à 600 · cible '+s+" s</b>"+METHV.step(q.m)+"</div>";
  const hasW=q.w&&Object.keys(q.w).length;
  if(q.p||hasW){
    const traps=q.c.map((c,i)=>i===q.a?"":'<div class="trp'+(i===a?" me":"")+'"><span class="L">'+LETTERS[i]+'</span><div class="grow"><div class="small">'+rich(c)+'</div><div class="tiny">'+rich((q.w&&q.w[i])||"Distracteur sans piste solide.")+"</div></div>"+(i===a?'<span class="badge ko">ton choix</span>':"")+"</div>").join("");
    h+='<div class="blk b2"'+S("Les pièges")+'><b class="t">Comment le concepteur l’a construite</b>'+rich(q.p||"")+'<div class="trps">'+traps+"</div></div>";
  }
  if(kind==="vide") h+='<div class="blk b3"'+S("Case vide")+'><b class="t">Case vide</b>Une case vide rapporte 0. Une réponse au hasard rapporte en moyenne 0,8 point, et 2 éliminations en rapportent 1,3. Coche toujours.</div>';
  if(kind==="lent") h+='<div class="blk b3"'+S("Trop lent")+'><b class="t">Trop lent</b>Juste, mais ce temps manque ailleurs le jour J. Refais-la avec la méthode ci-dessus en visant '+s+" s.</div>";
  const r=q.r||ty.r, v=q.v||ty.v;
  const mt='<p class="tiny" style="margin:0">Approfondir : '+(TYPES[q.k]&&!TYPES[q.k].mm?'<button type="button" class="lnk" data-act="mopen" data-k="'+q.k+'">méthode et formules du type</button>':"")+(window.MTM&&MTM.st[q.st]?(TYPES[q.k]&&!TYPES[q.k].mm?" · ":"")+mtmA(MTM.st[q.st],"cours sur Mister TAGE MAGE","lnk"):"")+"</p>";
  if(r||v) h+='<div class="rwrap"'+S("À retenir")+">"+(r?'<div class="blk b4"><b class="t">À revoir</b>'+rich(r)+"</div>":"")+(v?'<div class="blk b4"><b class="t">La prochaine fois</b>'+rich(v)+"</div>":"")+mt+"</div>";
  if(!pas) return '<div class="deb">'+h+"</div>";
  return '<div class="deb pas" data-n="'+n+'">'+h+stepCtl(1,n,firstLab(h))+"</div>";
}
/* --- Techniques express (données dans tech.js) --- */
function techIds(q){ if(!window.TECH) return []; return ((q.sc&&q.sc.t)||(window.TMAP&&TMAP[q.k])||[]).filter(id=>TECH[id]); }
function techDemo(id){ const D=TECH[id].demo||[]; return '<div class="tdm">'+D.map((x,i)=>'<div class="tdl" style="--k:'+i+'">'+(i?'<span class="tda" aria-hidden="true">↓</span>':"")+'<span class="tdx'+(i===0?" st":i===D.length-1?" fin":"")+'">'+esc(x)+"</span></div>").join("")+"</div>"; }
function techCard(id){ const T=TECH[id]; return '<div class="tcd"><b>'+esc(T.n)+'</b><p class="small">'+esc(T.r)+"</p>"+techDemo(id)+(T.drill&&window.MM&&MM[T.drill]?'<button type="button" class="btn sm" data-act="mmgo" data-t="'+T.drill+'">S’entraîner : 10 calculs</button>':"")+"</div>"; }
function firstLab(h){ const m=/data-lab="([^"]*)"/.exec(h); return m?m[1]:""; }
function stepCtl(cur,n,lab){
  const done=cur>=n;
  return '<div class="stc" aria-live="polite"><div class="stbar" aria-hidden="true"><i style="width:'+Math.round(cur/n*100)+'%"></i></div><div class="stcr">'
   +(done?'<span class="small"><b>Correction complète</b> · '+n+" étapes</span><span class=\"grow\"></span><button type=\"button\" class=\"btn sm\" data-act=\"dre\">Revoir pas à pas</button>"
   :'<span class="small stl"><b>'+cur+"/"+n+"</b> · "+lab+'</span><button type="button" class="btn sm" data-act="dall">Tout voir</button><button type="button" class="btn sm pri" data-act="dstep" aria-label="Étape suivante">Continuer <span aria-hidden="true">→</span></button>')
   +"</div></div>";
}
/* Navigation dans les étapes (appelée par app.js) */
function stepDo(btn,act){
  const d=btn.closest(".deb.pas"); if(!d) return;
  const st=[...d.querySelectorAll("[data-s]")], n=st.length;
  if(act==="dall") st.forEach(x=>x.setAttribute("data-on",""));
  else if(act==="dre"){ st.forEach((x,i)=>{ if(i) x.removeAttribute("data-on"); }); }
  else { const nx=st.find(x=>!x.hasAttribute("data-on")); if(nx) nx.setAttribute("data-on",""); }
  const on=st.filter(x=>x.hasAttribute("data-on")), cur=on.length, last=on[on.length-1];
  const old=d.querySelector(":scope>.stc"); old.outerHTML=stepCtl(cur,n,last?esc(last.getAttribute("data-lab")):"");
  const red=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches, beh=red?"auto":"smooth";
  const target=act==="dre"?d:last;
  if(target) requestAnimationFrame(()=>{
    /* La barre d'étapes est collante : on fait défiler pour que la nouvelle étape apparaisse juste au-dessus d'elle. */
    const sc=d.closest(".ex"), by=y=>sc?sc.scrollBy({top:y,behavior:beh}):window.scrollBy({top:y,behavior:beh});
    const c=d.querySelector(":scope>.stc"), r=target.getBoundingClientRect(), lim=(c?c.getBoundingClientRect().top:window.innerHeight)-12, top0=sc?sc.getBoundingClientRect().top+12:12;
    if(act==="dre"||r.top<top0||r.height>lim-top0) by(r.top-top0-60); else if(r.bottom>lim) by(r.bottom-lim);
  });
  const nb=d.querySelector('[data-act="dstep"]'); if(nb&&act!=="dall") nb.focus({preventScroll:true});
}
/* Pause après plusieurs erreurs d'affilée */
function pauseHtml(streak){
  return '<div class="pause" role="dialog" aria-label="Pause"><div class="breath" aria-hidden="true"><i></i><i></i><span id="brt">Inspire</span></div><h2>'+streak+' erreurs d’affilée</h2><p class="muted" style="max-width:34ch;margin:0 auto">Quand les erreurs s’enchaînent, on lit trop vite. Trois respirations lentes, puis la correction étape par étape.</p><div class="tiny muted" id="brc">Respiration 1 sur 3</div><button type="button" class="btn pri" data-act="unpause">Voir la correction</button></div>';
}
function pauseRun(){
  clearInterval(pauseRun.iv); let t=0; const ph=()=>{ const tx=document.getElementById("brt"), c=document.getElementById("brc"); if(!tx){ clearInterval(pauseRun.iv); return; } const cyc=Math.floor(t/8); if(cyc>=3){ tx.textContent="Prêt"; c.textContent="Tu peux y aller."; clearInterval(pauseRun.iv); return; } tx.textContent=t%8<4?"Inspire":"Expire"; c.textContent="Respiration "+(cyc+1)+" sur 3"; };
  ph(); pauseRun.iv=setInterval(()=>{ t++; ph(); },1000);
}
