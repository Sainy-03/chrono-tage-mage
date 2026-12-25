/* ================= Mémo : formules et cartes =================
   Repris du site « Automatismes TAGE MAGE » et intégré dans Chrono (même logique, interface de Chrono).
   Module isolé : ses noms ne touchent pas ceux d'app.js ; ses actions commencent par « a- ». */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");

/* Mini moteur de formules : lettres en italique, ^ _ pour exposants/indices, {a~b} fraction,
   √x / √{...} racine, ∛ racine cubique, "texte" droit. */
function tex(src){
  let i=0; const n=src.length;
  function group(){
    i++; const parts=[""];
    while(i<n && src[i]!=="}"){
      if(src[i]==="~"){ parts.push(""); i++; } else parts[parts.length-1]+=unit();
    }
    i++;
    return parts.length===2 ? '<span class="fr"><span class="n">'+parts[0]+'</span><span class="d">'+parts[1]+'</span></span>' : parts.join("");
  }
  function arg(){
    if(src[i]==="{") return group();
    let s="";
    if(src[i]==="-"||src[i]==="−"||src[i]==="+"){ s=src[i]==="+"?"+":"−"; i++; }
    if(/[0-9]/.test(src[i]||"")){ let d=""; while(i<n && /[0-9]/.test(src[i])) d+=src[i++]; return s+d; }
    if(src[i]==='"') return s+unit();
    const c=src[i++]; return s+(/[A-Za-z]/.test(c)?"<i>"+c+"</i>":esc(c));
  }
  function unit(){
    const c=src[i];
    if(c==="{") return group();
    if(c==="^"||c==="_"){ i++; const t=c==="^"?"sup":"sub"; return "<"+t+">"+arg()+"</"+t+">"; }
    if(c==="√"||c==="∛"){ i++; const a=arg(); return '<span class="sq">'+(c==="∛"?'<sup class="ix">3</sup>':"")+"√"+'<span class="ov">'+a+"</span></span>"; }
    if(c==='"'){ i++; let t=""; while(i<n && src[i]!=='"') t+=src[i++]; i++; return '<span class="up">'+esc(t)+"</span>"; }
    i++;
    if(/[A-Za-z]/.test(c)) return "<i>"+c+"</i>";
    return esc(c);
  }
  let out=""; while(i<n) out+=unit(); return out;
}
function rich(s){
  return String(s).split("$").map((p,k)=> k%2 ? tex(p) : esc(p).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")).join("");
}
function fmt(x,d){
  if(d===undefined) d=2;
  let s=x.toFixed(d); if(s.indexOf(".")>=0) s=s.replace(/0+$/,"").replace(/\.$/,"");
  if(s==="-0") s="0";
  return s.replace(".",",").replace(/^-/,"−");
}
const nf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function factorize(n){const f={};let m=n,p=2;while(p*p<=m){while(m%p===0){f[p]=(f[p]||0)+1;m/=p;}p++;}if(m>1)f[m]=(f[m]||0)+1;return f;}
const isPrime=n=>n>1&&range(2,Math.floor(Math.sqrt(n))).every(d=>n%d!==0||d===n);
function factTex(n){const f=factorize(n);return Object.keys(f).map(Number).sort((a,b)=>a-b).map(p=>f[p]>1?p+"^"+f[p]:String(p)).join(" × ");}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const CH=[
 {id:"pct",t:"Pourcentages"},
 {id:"prop",t:"Proportions et fractions"},
 {id:"pow",t:"Puissances et racines"},
 {id:"ident",t:"Identités remarquables"},
 {id:"eq",t:"Équations"},
 {id:"mov",t:"Moyennes, vitesses, travail, intérêts"},
 {id:"geo",t:"Géométrie"},
 {id:"den",t:"Dénombrement et probabilités"},
 {id:"suite",t:"Suites et sommes"},
 {id:"ar",t:"Arithmétique"},
 {id:"log",t:"Ensembles, logique, temps"}
];
const F=(id,ch,t,f,o,w,e,p,v)=>({id,ch,t,f,o,w,e,p,v});
const FICHES=[
/* ---------- Pourcentages ---------- */
F("pct-part","pct","Pourcentage d'une quantité",
 [`x % "de" y = y × {x~100}`],
 ["Chaque lettre : x = le nombre devant le signe %. y = la quantité de départ. Exemple : dans « 15 % de 80 », x = 15 et y = 80.","D'où ça vient : « pour cent » veut dire « sur 100 ». Donc 15 % = 15 parts sur 100 = 15 ÷ 100. Prendre 15 % de 80, c'est prendre 15 parts sur 100 de 80. On fait 80 × 15 ÷ 100.","Exemple : 15 % de 80 €. 80 × 15 = 1 200, puis ÷ 100 = 12 €. Plus rapide de tête : 10 % de 80 = 8 (on enlève un zéro). 5 % = la moitié de 10 % = 4. Donc 15 % = 8 + 4 = 12 €.","À quoi ça sert : chaque fois que tu lis « x % de … » : une réduction, une part d'élèves, une commission. Raccourcis : 10 % = ÷ 10. 50 % = la moitié. 25 % = le quart (÷ 4). 1 % = ÷ 100."],
 ["« x % de … » dans un énoncé","Une part, une remise, une commission","15 % = 10 % + 5 % (calcul de tête)"],
 ["15 % de 80 ?","10 % = 8 ; 5 % = 4 ; donc 15 % = **12**."],null,"part"),
F("pct-hausse","pct","Hausse, baisse et coefficient multiplicateur",
 [`+t % → × (1 + {t~100})`,`−t % → × (1 − {t~100})`],
 ["Chaque lettre : t = le pourcentage de hausse ou de baisse. CM = le « coefficient multiplicateur » : le nombre par lequel tu multiplies pour avoir le nouveau prix. Hausse : CM = 1 + t ÷ 100. Baisse : CM = 1 − t ÷ 100.","D'où ça vient : un prix de 50 € augmente de 20 %. Tu gardes tes 50 € (c'est le « 1 ») et tu ajoutes 20 % de 50 € (c'est le « 0,2 »). Au total, tu as 1,2 fois le prix. Pour une baisse de 30 %, tu gardes 1 − 0,3 = 0,7 fois le prix.","Exemple : 50 € + 20 % → CM = 1,2 → 50 × 1,2 = 60 €. Vérification : 20 % de 50 = 10, et 50 + 10 = 60. Baisse de 30 % : CM = 0,7 → 50 × 0,7 = 35 €.","À quoi ça sert : une seule multiplication au lieu de deux calculs. Tous les exercices de pourcentages au TAGE MAGE utilisent ce CM."],
 ["Une hausse ou une baisse de x %","Prix après remise ou augmentation","Plusieurs évolutions de suite : on multiplie les CM"],
 ["Un article à 60 € baisse de 15 %. Nouveau prix ?","CM = 1 − 0,15 = 0,85 ; 60 × 0,85 = **51 €**."],null,"pct"),
F("pct-taux","pct","Taux d'évolution",
 [`"taux" = {"valeur finale" − "valeur initiale"~"valeur initiale"} × 100`],
 ["Chaque lettre : « valeur initiale » = le prix avant. « Valeur finale » = le prix après. « Taux » = de combien de % ça a changé. Positif = ça monte. Négatif = ça baisse.","D'où ça vient : d'abord, tu calcules de combien ça a bougé : après − avant. Ensuite, tu compares avec le prix de départ : tu divises par « avant ». Enfin, tu multiplies par 100 pour avoir un %.","Exemple : un loyer passe de 500 € à 550 €. Ça a bougé de 550 − 500 = 50 €. 50 ÷ 500 = 0,1. × 100 = 10 %. Le loyer a augmenté de 10 %. Attention : on divise par 500 (avant), pas par 550 (après).","À quoi ça sert : quand on te demande « de combien de % a augmenté… ? ». Le piège classique : diviser par le prix d'après."],
 ["« de combien en % a augmenté / diminué »","On donne une valeur avant et une valeur après"],
 ["Un prix passe de 80 € à 68 €. Évolution ?","$ {68 − 80~80} $ = −0,15 → **−15 %**."],
 "On divise toujours par la valeur de DÉPART, jamais par la valeur d'arrivée.",null),
F("pct-reverse","pct","Retrouver la valeur initiale",
 [`V_i = {V_f~"CM"}`],
 ["Chaque lettre : Vi = le prix avant (celui que tu cherches). Vf = le prix après (celui que tu connais). CM = le coefficient multiplicateur (1,25 pour +25 %).","D'où ça vient : on sait que avant × CM = après. Pour retrouver « avant », on fait le contraire de « multiplier » : on divise. Avant = après ÷ CM.","Exemple : après une hausse de 25 %, un jean coûte 100 €. CM = 1,25. Avant = 100 ÷ 1,25 = 80 €. Vérification : 80 × 1,25 = 100. Le piège : enlever 25 % de 100 € donne 75 €. C'est faux, car les 25 % étaient calculés sur 80 €, pas sur 100 €.","À quoi ça sert : « quel était le prix avant les soldes ? », « quel est le prix sans la TVA ? ». Toujours diviser par le CM."],
 ["« Après une hausse de 20 %, le prix est 144 € : prix de départ ? »","Passer d'un prix TTC à un prix HT","On connaît la valeur APRÈS et le taux"],
 ["Après +20 %, un prix vaut 144 €. Prix initial ?","144 ÷ 1,2 = **120 €**."],
 "Faux réflexe : 144 − 20 % de 144 = 115,2. Ce n'est pas 120.",null),
F("pct-succ","pct","Évolutions successives",
 [`"CM"_{"total"} = "CM"_1 × "CM"_2`],
 ["Chaque lettre : CM1 = le coefficient de la 1re hausse ou baisse. CM2 = celui de la 2e. CM total = celui des deux ensemble.","D'où ça vient : la 2e hausse se calcule sur le prix qui a déjà augmenté, pas sur le prix de départ. Donc tu multiplies deux fois : prix × CM1, puis le résultat × CM2.","Exemple : +10 % puis encore +10 %. 1,1 × 1,1 = 1,21, donc +21 % (et pas +20 %). Avec 100 € : 100 → 110 → 121 €. Autre exemple : +20 % puis −20 % : 1,2 × 0,8 = 0,96, donc −4 % (et pas 0 %).","À quoi ça sert : quand deux hausses ou baisses se suivent. Règle : on multiplie les CM, on n'additionne jamais les %."],
 ["« puis », « ensuite » : deux évolutions à la suite","« évolution globale »","Hausse puis baisse du même taux : on perd un peu"],
 ["+20 % puis −20 %. Évolution globale ?","1,2 × 0,8 = 0,96 → **−4 %**."],
 "+20 % puis −20 % ne ramène PAS à zéro.","evol2"),
F("pct-annuler","pct","Évolution réciproque (revenir au départ)",
 [`"hausse" t % → "baisse" {100t~100+t} %`,`"baisse" t % → "hausse" {100t~100−t} %`],
 ["Chaque lettre : t = le % de la 1re hausse (ou baisse). Le résultat = le % qu'il faut ensuite pour revenir exactement au prix de départ.","D'où ça vient : après +25 %, le prix est passé de 100 à 125. Pour revenir à 100, tu dois enlever 25 €. Mais ces 25 € sont calculés sur 125 €, pas sur 100 €. 25 sur 125 = 20 %. La formule fait ce calcul : 100 × t ÷ (100 + t).","Exemple : t = 25. 100 × 25 ÷ (100 + 25) = 2 500 ÷ 125 = 20 %. Vérification : 100 € → +25 % → 125 € → −20 % → 125 × 0,8 = 100 €.","À quoi ça sert : « de combien doit-il baisser pour revenir à son prix ? ». À retenir par cœur : +25 % ↔ −20 %. +50 % ↔ −33 %. +100 % ↔ −50 %."],
 ["« Quelle baisse compense une hausse de 25 % ? »","« Pour revenir au prix initial »"],
 ["Un prix augmente de 25 %. Quelle baisse le ramène au départ ?","$ {100×25~125} $ = 20 → **baisse de 20 %**."],null,"pct"),
F("pct-points","pct","Points de pourcentage et pourcentage",
 [`20 % → 25 % : +5 "points" mais +{5~20} = +25 %`],
 ["Chaque lettre : « points » = la simple différence entre deux pourcentages. « % » = de combien ce pourcentage a augmenté, comparé à lui-même.","D'où ça vient : de 20 % à 25 %, la différence est 25 − 20 = 5. On dit « +5 points ». Mais 5 comparé à 20, c'est 5 ÷ 20 = 0,25, donc une hausse de 25 %.","Exemple : le chômage passe de 8 % à 10 %. Différence : 10 − 8 = 2 points. Hausse : 2 ÷ 8 = 0,25, donc +25 %. Les deux phrases sont vraies, mais elles ne disent pas la même chose.","À quoi ça sert : en Compréhension et en Calcul. « +2 points » et « +2 % » sont différents : lis bien le mot."],
 ["Taux de chômage, de marge, d'intérêt qui évolue","Le mot « points » ou « en pourcentage » dans la question"],
 ["Un taux passe de 8 % à 10 %. Variation en points ? en % ?","**+2 points** ; $ {2~8} $ = **+25 %**."],null,null),
F("pct-pct","pct","Pourcentage d'un pourcentage",
 [`x % "de" y % = {x × y~100} %`],
 ["Chaque lettre : y % = la part d'un groupe dans le total. x % = la part d'un petit groupe à l'intérieur de ce groupe.","D'où ça vient : « 30 % de 40 % », c'est 0,3 × 0,4 = 0,12, donc 12 %. On multiplie les deux pourcentages, puis on divise par 100.","Exemple : dans un lycée, 40 % des élèves sont internes. Parmi les internes, 30 % sont en terminale. 30 × 40 ÷ 100 = 12 % du lycée. Sur 1 500 élèves : 12 % de 1 500 = 180 élèves.","À quoi ça sert : quand tu lis « parmi ceux qui…, x % ». Tu multiplies les deux pourcentages."],
 ["« 30 % des 40 % des clients… »","Sous-groupe d'un sous-groupe"],
 ["40 % des élèves sont des filles, dont 25 % jouent au foot. Part des filles footballeuses ?","40 × 25 ÷ 100 = **10 %** des élèves."],null,null),
F("pct-tva","pct","TVA, HT / TTC et remises",
 [`"TTC" = "HT" × (1 + "taux")`,`"HT" = {"TTC"~1 + "taux"}`,`"prix soldé" = "prix" × (1 − "remise")`],
 ["Chaque lettre : HT = « hors taxe », le prix sans la taxe. TTC = « toutes taxes comprises », le prix que tu paies. Taux = la taxe écrite en décimal (20 % = 0,2). Remise = la réduction en décimal.","D'où ça vient : la TVA est une hausse sur le prix HT. Donc TTC = HT × 1,2 (avec 20 %). Pour retrouver le HT, tu fais le contraire : tu divises par 1,2. Une remise est une baisse : prix × (1 − remise).","Exemple : un objet coûte 120 € TTC, TVA 20 %. HT = 120 ÷ 1,2 = 100 €. Le piège : 120 − 20 % de 120 = 96 €. C'est faux. Remise de 15 % sur 80 € : 80 × 0,85 = 68 €.","À quoi ça sert : factures et soldes. Pour passer du TTC au HT : diviser, jamais enlever le %."],
 ["HT / TTC","Soldes, remise, rabais"],
 ["Un produit coûte 90 € TTC (TVA 20 %). Prix HT ?","90 ÷ 1,2 = **75 €**."],null,null),
/* ---------- Proportions et fractions ---------- */
F("prop-croix","prop","Produit en croix",
 [`{a~b} = {c~d}  ⇔  a × d = b × c`],
 ["Chaque lettre : a ÷ b et c ÷ d sont deux fractions égales (la même proportion). Une des 4 lettres est inconnue : c'est ce que tu cherches.","D'où ça vient : si a ÷ b = c ÷ d, alors a × d = b × c. On « croise » : en haut à gauche × en bas à droite = en bas à gauche × en haut à droite. Puis tu divises pour trouver l'inconnue.","Exemple : 3 cahiers coûtent 7,50 €. Combien coûtent 7 cahiers ? 3 ÷ 7,50 = 7 ÷ x. On croise : 3 × x = 7 × 7,50 = 52,50. Donc x = 52,50 ÷ 3 = 17,50 €.","À quoi ça sert : prix, recettes, échelles de cartes. Souvent encore plus rapide : calcule le prix d'1 cahier (2,50 €), puis × 7."],
 ["Tableau de proportionnalité, échelle, recette","« si 3 kg coûtent 12 €, combien coûtent 5 kg ? »"],
 ["3 kg coûtent 12 €. Prix de 5 kg ?","$ {3~12} = {5~x} $ → $x = {12 × 5~3}$ = **20 €**."],null,null),
F("prop-ratio","prop","Partage selon un ratio",
 [`T × {a~a+b}   "et"   T × {b~a+b}`],
 ["Chaque lettre : T = le total à partager. a et b = les nombres du ratio (« 2 pour 3 »). a + b = le nombre total de parts égales.","D'où ça vient : un partage « 2 pour 3 » coupe le total en 2 + 3 = 5 parts égales. Une part = T ÷ 5. Le premier prend 2 parts, le second prend 3 parts.","Exemple : partager 600 € entre Léa et Tom, ratio 2 pour 3. Une part = 600 ÷ 5 = 120 €. Léa : 2 × 120 = 240 €. Tom : 3 × 120 = 360 €. Vérification : 240 + 360 = 600 €.","À quoi ça sert : héritages, mélanges, « 3 garçons pour 2 filles ». Commence toujours par a + b."],
 ["« partagé dans le rapport 2:3 »","« proportionnellement à »"],
 ["Un bénéfice de 500 € est partagé 2:3. Parts ?","2 + 3 = 5 parts ; 1 part = 100 € → **200 € et 300 €**."],null,"ratio"),
F("prop-regle3","prop","Règle de trois et proportionnalité inverse",
 [`"direct" : {y~x} = k`,`"inverse" : x × y = k`],
 ["Chaque lettre : x et y = deux quantités liées. k = le nombre qui ne change jamais.","D'où ça vient : proportionnel : si x double, y double aussi. Le prix au kilo (y ÷ x) reste le même. Inversement proportionnel : si x double, y est divisé par 2. Le produit x × y (le « travail total ») reste le même.","Exemple proportionnel : 4 kg coûtent 10 €, donc 2,50 € le kilo, et 6 kg coûtent 15 €. Exemple inverse : 6 ouvriers mettent 10 jours, donc 60 « jours de travail ». 12 ouvriers mettent 60 ÷ 12 = 5 jours.","À quoi ça sert : avant de calculer, demande-toi : si l'un monte, l'autre monte ou descend ? S'il descend, c'est inverse : garde le produit."],
 ["« 5 ouvriers font le travail en 12 jours : et avec 10 ? » → inverse","Prix selon la quantité → direct"],
 ["6 ouvriers terminent en 10 jours. Avec 15 ouvriers ?","Produit constant : 6 × 10 = 60 ; 60 ÷ 15 = **4 jours**."],null,null),
F("frac-ops","prop","Opérations sur les fractions",
 [`{a~b} + {c~d} = {ad + bc~bd}`,`{a~b} − {c~d} = {ad − bc~bd}`,`{a~b} × {c~d} = {ac~bd}`,`{a~b} ÷ {c~d} = {a~b} × {d~c}`],
 ["Chaque lettre : a ÷ b et c ÷ d = deux fractions. a et c = les nombres du haut (numérateurs). b et d = les nombres du bas (dénominateurs).","D'où ça vient : pour additionner, il faut des parts de la même taille. On met le même nombre en bas (b × d). Pour multiplier, on multiplie le haut avec le haut et le bas avec le bas. Pour diviser, on retourne la 2e fraction et on multiplie.","Exemple : 2/3 + 1/4 = 8/12 + 3/12 = 11/12. 2/3 × 3/4 = 6/12 = 1/2. 2/3 ÷ 1/4 = 2/3 × 4/1 = 8/3.","À quoi ça sert : robinets, parts d'un gâteau, probabilités. Simplifie avant de multiplier : les nombres restent petits."],
 ["Additionner ou soustraire : dénominateur commun d'abord","Diviser par une fraction : on retourne et on multiplie","Simplifier en croix avant de multiplier"],
 ["$ {2~3} + {3~4} $ ?","$ {8~12} + {9~12} = {17~12} $."],null,"frac"),
F("frac-comp","prop","Comparer des fractions",
 [`{a~b} < {c~d}  ⇔  a × d < c × b`],
 ["Chaque lettre : a ÷ b et c ÷ d = les deux fractions à comparer.","D'où ça vient : si les deux fractions avaient le même nombre en bas, on comparerait juste les nombres du haut. Le produit en croix fait ça plus vite : tu compares a × d et c × b.","Exemple : 5/8 ou 3/5, lequel est plus grand ? 5 × 5 = 25 et 3 × 8 = 24. 25 > 24, donc 5/8 est plus grand. Vérification : 5/8 = 0,625 et 3/5 = 0,6.","À quoi ça sert : classer des fractions sans calculer les nombres à virgule."],
 ["« Classer », « la plus grande fraction »","Astuce : comparer à ½ ou à 1, ou passer en décimal"],
 ["$ {5~8} $ ou $ {3~5} $ ?","5 × 5 = 25 et 3 × 8 = 24 → 25 > 24 donc $ {5~8} > {3~5} $."],null,null),
/* ---------- Puissances et racines ---------- */
F("pow-prod","pow","Produit, quotient et puissance de puissance",
 [`a^m × a^n = a^{m+n}`,`{a^m~a^n} = a^{m−n}`,`(a^m)^n = a^{m × n}`],
 ["Chaque lettre : a = le nombre qu'on multiplie (la base). m et n = combien de fois on le multiplie (les exposants). 2³ veut dire 2 × 2 × 2.","D'où ça vient : 2³ × 2⁴ = (2 × 2 × 2) × (2 × 2 × 2 × 2) : ça fait sept 2, donc 2⁷. On additionne les exposants. Pour diviser, des 2 en haut et en bas s'annulent : on soustrait. (2³)² = 2³ × 2³ : on multiplie.","Exemple : 2³ × 2⁴ = 2⁷ = 128 (vérification : 8 × 16 = 128). 2⁵ ÷ 2² = 2³ = 8 (32 ÷ 4 = 8). (2³)² = 2⁶ = 64 (8 × 8 = 64).","À quoi ça sert : simplifier vite, surtout avec les puissances de 10. Attention : ça marche seulement si c'est le même nombre en bas (la même base)."],
 ["Même base : on additionne les exposants (produit)","Simplifier $2^{10} / 2^7$ ou $10^5 × 10^3$","Passer à la même base : 8 = $2^3$, 9 = $3^2$, 25 = $5^2$"],
 ["$ {2^{10} × 2^3~2^7} $ ?","$2^{13−7} = 2^6$ = **64**."],null,"pow"),
F("pow-spec","pow","Exposants 0, négatifs et fractionnaires",
 [`a^0 = 1`,`a^{−n} = {1~a^n}`,`(ab)^n = a^n b^n`,`a^{{1~2}} = √a`],
 ["Chaque lettre : a = un nombre (pas zéro). n = un nombre entier. a⁰ = « a puissance zéro ». a⁻ⁿ = « a puissance moins n ».","D'où ça vient : 2³ ÷ 2³ = 1 (un nombre divisé par lui-même). Avec la règle des puissances, c'est aussi 2⁰. Donc 2⁰ = 1. Puissance négative = on retourne : 2⁻³ = 1 ÷ 2³. Puissance 1/2 = racine carrée.","Exemple : 5⁰ = 1. 2⁻³ = 1 ÷ 8 = 0,125. 9 puissance 1/2 = √9 = 3. (2 × 5)³ = 2³ × 5³ = 8 × 125 = 1 000.","À quoi ça sert : 10⁻³ = 0,001 pour les conversions, et les questions de calcul avec des puissances bizarres."],
 ["Exposant négatif → passer à l'inverse","Racine = puissance ½","$(2 × 3)^n = 2^n × 3^n$ pour factoriser"],
 ["$2^{−3}$ ?","$ {1~2^3} = {1~8} $ = **0,125**."],null,null),
F("pow-pieges","pow","Pièges avec les puissances",
 [`(−a)^2 = a^2`,`−a^2 ≠ (−a)^2`,`(a + b)^2 ≠ a^2 + b^2`],
 ["Chaque lettre : a et b = deux nombres. −a = le contraire de a (si a = 3, −a = −3).","D'où ça vient : (−3)² = (−3) × (−3) = 9, car moins × moins = plus. Mais −3² = −(3 × 3) = −9 : le carré se calcule avant le signe moins. Et (a + b)², ce n'est pas a² + b² : il manque toujours 2 × a × b.","Exemple : (−3)² = 9, mais −3² = −9. (3 + 4)² = 7² = 49, alors que 3² + 4² = 9 + 16 = 25. Il manque 2 × 3 × 4 = 24.","À quoi ça sert : éviter les erreurs de signe. Retiens aussi : x² = 9 a deux réponses, x = 3 ou x = −3."],
 ["Signe devant un carré","Développer une somme au carré"],
 ["$−3^2 + (−3)^2$ ?","−9 + 9 = **0**."],null,null),
F("root-ops","pow","Règles des racines",
 [`√{ab} = √a × √b`,`√{{a~b}} = {√a~√b}`,`√{a^2} = |a|`,`√a + √b ≠ √{a+b}`],
 ["Chaque lettre : a et b = deux nombres positifs. √a (« racine de a ») = le nombre positif qui, multiplié par lui-même, donne a. √9 = 3 car 3 × 3 = 9.","D'où ça vient : √(a × b) = √a × √b, car (√a × √b) × (√a × √b) = a × b. Même chose pour la division. Pour l'addition, il n'y a pas de règle.","Exemple : √50 = √(25 × 2) = 5 × √2 ≈ 7,07. √(9/16) = 3/4. Le piège : √9 + √16 = 3 + 4 = 7, mais √(9 + 16) = √25 = 5. Ce n'est pas pareil.","À quoi ça sert : simplifier une racine en sortant un carré (√72 = √(36 × 2) = 6√2). Ne coupe jamais une racine sur un « + »."],
 ["Simplifier une racine : chercher un carré parfait dedans","Calculer vite une racine non entière"],
 ["Simplifier $√{72}$","72 = 36 × 2 → $√{72} = 6√2$ ≈ **8,49**."],null,null),
F("root-rat","pow","Rationaliser un dénominateur",
 [`{1~√a} = {√a~a}`,`{1~√a − √b} = {√a + √b~a − b}`],
 ["Chaque lettre : a et b = des nombres positifs. On veut enlever la racine qui est en bas de la fraction.","D'où ça vient : si tu multiplies le haut ET le bas par le même nombre, la fraction ne change pas. Comme √2 × √2 = 2, multiplier par √2 enlève la racine du bas.","Exemple : 1 ÷ √2. On multiplie en haut et en bas par √2 : √2 ÷ 2 ≈ 0,707. C'est le même nombre, écrit autrement.","À quoi ça sert : reconnaître qu'une réponse écrite « √2/2 » est la même chose que « 1/√2 ». Utile pour comparer les choix."],
 ["Une racine au dénominateur","Comparer deux expressions avec des racines"],
 ["$ {1~√2} $ ?","$ {√2~2} $ ≈ **0,707**."],null,null),
F("sci","pow","Notation scientifique et puissances de 10",
 [`a × 10^n   (1 ≤ a < 10)`,`10^m × 10^n = 10^{m+n}`],
 ["Chaque lettre : a = un nombre entre 1 et 10. n = la puissance de 10, qui dit combien de zéros (ou combien de rangs après la virgule).","D'où ça vient : n'importe quel nombre peut s'écrire « petit nombre × puissance de 10 ». 45 000 = 4,5 × 10 000 = 4,5 × 10⁴. Pour multiplier, tu multiplies les petits nombres et tu additionnes les puissances.","Exemple : 45 000 × 0,003. 45 000 = 4,5 × 10⁴ et 0,003 = 3 × 10⁻³. 4,5 × 3 = 13,5 et 4 + (−3) = 1. Donc 13,5 × 10 = 135.","À quoi ça sert : calculer avec beaucoup de zéros sans se tromper, et trouver vite l'ordre de grandeur pour éliminer des réponses."],
 ["Très grands ou très petits nombres","Estimer pour éliminer des réponses"],
 ["$(3 × 10^4) × (2 × 10^3)$ ?","6 × $10^7$ = **60 000 000**."],null,null),
/* ---------- Identités ---------- */
F("id-carre","ident","Carré d'une somme ou d'une différence",
 [`(a + b)^2 = a^2 + 2ab + b^2`,`(a − b)^2 = a^2 − 2ab + b^2`],
 ["Chaque lettre : a et b = deux morceaux d'un nombre. Souvent, a = les dizaines (20) et b = les unités (3). 2ab = « deux fois a fois b ».","D'où ça vient : dessine un carré de côté 20 + 3. Il se coupe en 4 morceaux : un carré 20 × 20, un carré 3 × 3, et deux rectangles 20 × 3. Total : 20² + 2 × 20 × 3 + 3².","Exemple : 23² = 400 + 120 + 9 = 529. Et 19² = (20 − 1)² = 400 − 40 + 1 = 361.","À quoi ça sert : calculer de tête les carrés de 11 à 99. Utile aussi pour développer (a + b)² en Calcul."],
 ["Calcul de tête : $51^2 = (50 + 1)^2 = 2500 + 100 + 1$","$19^2 = (20 − 1)^2 = 400 − 40 + 1$","Développer ou factoriser une expression"],
 ["Calculer $48^2$ de tête","$(50 − 2)^2 = 2500 − 200 + 4$ = **2304**."],null,"ident:sum"),
F("id-diff","ident","Différence de carrés",
 [`a^2 − b^2 = (a − b)(a + b)`],
 ["Chaque lettre : a et b = deux nombres. a² − b² = « le carré de a moins le carré de b ».","D'où ça vient : (a − b) × (a + b) = a² + ab − ab − b². Les deux « ab » s'annulent. Il reste a² − b².","Exemple : 47 × 53. 47 = 50 − 3 et 53 = 50 + 3. Donc 47 × 53 = 50² − 3² = 2 500 − 9 = 2 491.","À quoi ça sert : multiplier deux nombres qui sont à la même distance d'un nombre rond (47 et 53 autour de 50). Calcul de tête en 5 secondes."],
 ["Calculs autour d'un nombre rond : 99 × 101, 47 × 53","Simplifier $ {a^2 − b^2~a − b} = a + b$","Rationaliser un dénominateur"],
 ["Calculer 47 × 53","$(50 − 3)(50 + 3) = 2500 − 9$ = **2491**."],null,"ident:diff"),
F("id-cube","ident","Cubes : somme, différence et factorisation",
 [`(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3`,`(a − b)^3 = a^3 − 3a^2 b + 3ab^2 − b^3`,`a^3 − b^3 = (a − b)(a^2 + ab + b^2)`,`a^3 + b^3 = (a + b)(a^2 − ab + b^2)`],
 ["Chaque lettre : a et b = deux nombres. Les chiffres 1, 3, 3, 1 sont les quantités de chaque morceau.","D'où ça vient : coupe un cube de côté a + b. Tu obtiens 1 gros cube a³, 3 plaques a²b, 3 barres ab² et 1 petit cube b³.","Exemple : 11³ = (10 + 1)³ = 1 000 + 300 + 30 + 1 = 1 331.","À quoi ça sert : rarement au TAGE MAGE. Retiens juste 1-3-3-1 pour les cubes proches d'un nombre rond."],
 ["Rare mais utile pour factoriser et simplifier","Calcul de tête : $12^3 = (10 + 2)^3 = 1000 + 600 + 120 + 8$"],
 ["Calculer $11^3$","$(10 + 1)^3 = 1000 + 300 + 30 + 1$ = **1331**."],null,null),
F("id-astuce","ident","Astuces avec somme et différence",
 [`(x + y)^2 − (x − y)^2 = 4xy`,`(x + y)^2 + (x − y)^2 = 2(x^2 + y^2)`],
 ["Chaque lettre : x et y = deux nombres. x + y = leur somme. x − y = leur différence. xy = x × y.","D'où ça vient : (x + y)² = x² + 2xy + y² et (x − y)² = x² − 2xy + y². Si tu fais le premier moins le second, il reste 4xy.","Exemple : x = 5 et y = 3. (5 + 3)² − (5 − 3)² = 64 − 4 = 60. Et 4 × 5 × 3 = 60. C'est pareil.","À quoi ça sert : en Conditions minimales, quand tu connais x + y et x − y, tu peux trouver x × y sans chercher x et y."],
 ["On te donne la somme et la différence de deux nombres","Retrouver un produit connaissant somme et différence"],
 ["$x + y = 10$ et $x − y = 2$ ; $xy$ ?","$4xy = 100 − 4 = 96$ → $xy$ = **24**."],null,null),
/* ---------- Équations ---------- */
F("eq-1","eq","Équation du 1er degré et inéquations",
 [`ax + b = 0   ⇒   x = −{b~a}`],
 ["Chaque lettre : x = le nombre que tu cherches. a = le nombre devant x. b = le nombre tout seul.","D'où ça vient : tu fais la même chose des deux côtés du « = », pour laisser x seul. Tu enlèves b. Puis tu divises par a. Attention : si tu divises par un nombre négatif dans une inégalité (> ou <), le sens change.","Exemple : 3x − 12 = 0. On ajoute 12 : 3x = 12. On divise par 3 : x = 4. Vérification : 3 × 4 − 12 = 0. Inégalité : −2x > 6 donne x < −3 (le signe se retourne).","À quoi ça sert : tous les problèmes à une inconnue (âges, prix). Astuce : souvent, tester les réponses proposées est plus rapide."],
 ["Mettre un énoncé en équation : « le triple d'un nombre augmenté de 5 vaut 20 »","Inéquation : regarder le signe de $a$"],
 ["−2x + 6 > 0 ?","−2x > −6, on divise par −2 et on inverse : **x < 3**."],null,null),
F("eq-2","eq","Équation du 2e degré",
 [`Δ = b^2 − 4ac`,`x = {−b ± √Δ~2a}`,`x_1 + x_2 = −{b~a}`,`x_1 × x_2 = {c~a}`],
 ["Chaque lettre : a, b, c = les nombres de l'équation ax² + bx + c = 0. Δ (« delta ») = b² − 4ac : il dit combien il y a de solutions. x1 et x2 = les solutions.","D'où ça vient : la formule vient d'un calcul long (on « complète le carré »). Pas besoin de le refaire : retiens que si Δ > 0, il y a 2 solutions, si Δ = 0, une seule, si Δ < 0, aucune. Retiens surtout : x1 + x2 = −b ÷ a et x1 × x2 = c ÷ a.","Exemple : x² − 5x + 6 = 0. Ici a = 1, b = −5, c = 6. Cherche deux nombres de somme 5 et de produit 6 : 2 et 3. Vérification : 2 + 3 = 5 et 2 × 3 = 6. Les solutions sont 2 et 3.","À quoi ça sert : au TAGE MAGE, cherche d'abord deux nombres avec la bonne somme et le bon produit. C'est plus rapide que Δ."],
 ["Une équation avec $x^2$","Δ > 0 : 2 solutions ; Δ = 0 : 1 ; Δ < 0 : aucune","Deux nombres dont on connaît somme et produit"],
 ["x² − 5x + 6 = 0","Δ = 25 − 24 = 1 ; x = (5 ± 1)/2 → **2 ou 3** (somme 5, produit 6 ✓)."],null,"quad"),
F("eq-sys","eq","Système de deux équations",
 [`"substitution" : y = … puis on remplace`,`"combinaison" : on additionne ou soustrait les équations`],
 ["Chaque lettre : x et y = les deux nombres que tu cherches. Il faut deux équations différentes pour les trouver.","D'où ça vient : on fait disparaître une des deux lettres, pour qu'il n'en reste qu'une. Méthode 1 : on additionne ou on soustrait les deux équations. Méthode 2 : on écrit y avec x, puis on remplace.","Exemple : x + y = 10 et x − y = 4. On additionne : 2x = 14, donc x = 7. Puis y = 10 − 7 = 3. Vérification : 7 + 3 = 10 et 7 − 3 = 4.","À quoi ça sert : problèmes avec deux inconnues (prix de deux objets). En Conditions minimales : compte juste les équations, sans résoudre."],
 ["« leur somme vaut 30 et leur différence 6 »","Âges, prix de deux articles"],
 ["x + y = 30 et x − y = 6","On additionne : 2x = 36 → **x = 18, y = 12**."],null,null),
F("eq-abs","eq","Valeur absolue",
 [`|x| = a   ⇔   x = a  "ou"  x = −a   (a ≥ 0)`],
 ["Chaque lettre : x = le nombre cherché. a = un nombre positif. |x| (« valeur absolue de x ») = la distance entre x et zéro, toujours positive.","D'où ça vient : sur une règle graduée, il y a deux points à la distance 5 de zéro : 5 et −5. Donc |x| = 5 a deux solutions.","Exemple : |x − 2| = 5 veut dire « x est à 5 de distance de 2 ». x = 7 ou x = −3. Vérification : |7 − 2| = 5 et |−3 − 2| = 5.","À quoi ça sert : en Conditions minimales, une valeur absolue donne souvent deux réponses. Donc l'information seule ne suffit pas."],
 ["« écart », « distance »","|x − 3| = 2 : points à distance 2 de 3"],
 ["|x − 3| = 2","x − 3 = 2 ou x − 3 = −2 → **x = 5 ou x = 1**."],null,null),
/* ---------- Moyennes, vitesses, travail ---------- */
F("moy-ar","mov","Moyenne arithmétique et pondérée",
 [`m = {"somme des valeurs"~"effectif"}`,`m = {Σ "valeur × coef"~Σ "coef"}`,`"somme" = m × "effectif"`],
 ["Chaque lettre : m = la moyenne. Effectif = combien il y a de valeurs. Coef = combien de fois une note compte.","D'où ça vient : la moyenne, c'est ce que chacun aurait si on partageait le total en parts égales. Donc total = moyenne × nombre de valeurs. Avec des coefficients, une note de coef 2 compte comme deux notes.","Exemple : notes 12, 15 et 9. Total 36, 3 notes, moyenne 36 ÷ 3 = 12. Avec coefficients : 14 (coef 2) et 8 (coef 1) : (14 × 2 + 8) ÷ 3 = 36 ÷ 3 = 12.","À quoi ça sert : « quelle note faut-il pour avoir 12 ? ». Calcule le total voulu (12 × nombre de notes), puis enlève le total que tu as déjà."],
 ["« moyenne de la classe », « on ajoute un élève »","Quand une moyenne change : raisonner sur les SOMMES"],
 ["La moyenne de 5 notes est 12. On ajoute un 18. Nouvelle moyenne ?","Somme = 60 ; 60 + 18 = 78 ; 78 ÷ 6 = **13**."],null,null),
F("moy-med","mov","Médiane et étendue",
 [`"étendue" = "max" − "min"`,`"médiane" = "valeur centrale"`],
 ["Chaque lettre : médiane = la valeur du milieu, quand on range tout dans l'ordre. Étendue = la plus grande valeur moins la plus petite.","D'où ça vient : la médiane coupe la liste en deux moitiés égales. S'il y a un nombre pair de valeurs, on prend le milieu entre les deux du centre.","Exemple : 3, 7, 8, 12, 20. La médiane est 8 (3e sur 5). L'étendue est 20 − 3 = 17. Avec 3, 7, 8, 12 : médiane = (7 + 8) ÷ 2 = 7,5.","À quoi ça sert : si une seule valeur devient énorme, la moyenne bouge beaucoup, la médiane non. C'est un piège fréquent."],
 ["« la moitié des valeurs sont inférieures à… »","Valeurs extrêmes qui faussent la moyenne"],
 ["Médiane de 3 ; 5 ; 8 ; 12 ?","Effectif pair : (5 + 8) ÷ 2 = **6,5**."],null,null),
F("vit-base","mov","Vitesse, distance, temps",
 [`v = {d~t}`,`d = v × t`,`t = {d~v}`],
 ["Chaque lettre : v = la vitesse. d = la distance. t = le temps. Garde des unités qui vont ensemble : km, heures et km/h.","D'où ça vient : 60 km/h veut dire « 60 km en 1 heure ». Donc vitesse = distance ÷ temps. On en tire distance = vitesse × temps, et temps = distance ÷ vitesse.","Exemple : 150 km en 2 h : v = 150 ÷ 2 = 75 km/h. À 80 km/h pendant 2 h 15 (= 2,25 h) : d = 80 × 2,25 = 180 km.","À quoi ça sert : tous les problèmes de trajet. Attention : 15 minutes = 0,25 h, pas 0,15 h."],
 ["Unités cohérentes : km avec h, m avec s","Convertir 20 min = $ {1~3} $ h, 45 min = 0,75 h"],
 ["Un trajet de 90 km à 60 km/h dure ?","t = 90 ÷ 60 = 1,5 h = **1 h 30**."],null,null),
F("vit-moy","mov","Vitesse moyenne et aller-retour",
 [`v_{"moy"} = {"distance totale"~"temps total"}`,`"aller-retour" : v_{"moy"} = {2 v_1 v_2~v_1 + v_2}`],
 ["Chaque lettre : v1 = la vitesse à l'aller. v2 = la vitesse au retour (même distance). v moyenne = distance totale ÷ temps total.","D'où ça vient : tu roules plus longtemps à la vitesse lente. Donc la moyenne est plus proche de la vitesse lente. La formule 2 × v1 × v2 ÷ (v1 + v2) tient compte de ça.","Exemple : aller à 30 km/h, retour à 60 km/h. 2 × 30 × 60 ÷ 90 = 40 km/h (pas 45). Vérification avec 60 km : aller 2 h, retour 1 h. 120 km en 3 h = 40 km/h.","À quoi ça sert : les allers-retours. La moyenne simple des deux vitesses est presque toujours la réponse piège."],
 ["« à l'aller 60 km/h, au retour 40 km/h : vitesse moyenne ? »","Deux parties de trajet à des vitesses différentes"],
 ["Aller à 60 km/h, retour à 40 km/h. Vitesse moyenne ?","$ {2 × 60 × 40~100} $ = **48 km/h**."],
 "La moyenne arithmétique (50) est fausse : on passe plus de temps à la vitesse lente.","speedavg"),
F("vit-conv","mov","Conversions km/h et m/s",
 [`"km/h" → "m/s" : ÷ 3,6`,`36 "km/h" = 10 "m/s"`],
 ["Chaque lettre : km/h = kilomètres par heure. m/s = mètres par seconde. 3,6 = le nombre pour passer de l'un à l'autre.","D'où ça vient : 1 km = 1 000 m et 1 h = 3 600 s. 1 000 ÷ 3 600 = 1 ÷ 3,6. Donc km/h vers m/s : tu divises par 3,6. m/s vers km/h : tu multiplies par 3,6.","Exemple : 72 km/h ÷ 3,6 = 20 m/s. 25 m/s × 3,6 = 90 km/h. À retenir : 36 km/h = 10 m/s.","À quoi ça sert : quand l'énoncé mélange mètres, secondes et km/h (trains, coureurs)."],
 ["Données en m/s et en km/h mélangées","Train, piéton, athlète"],
 ["54 km/h en m/s ?","54 ÷ 3,6 = **15 m/s**."],null,null),
F("vit-rel","mov","Vitesse relative : croisement et rattrapage",
 [`"se croisent" : v_1 + v_2`,`"se rattrapent" : v_1 − v_2`,`t = {"écart"~"vitesse relative"}`],
 ["Chaque lettre : v1 et v2 = les vitesses des deux personnes. Écart = la distance entre elles au départ. t = le temps pour se rejoindre.","D'où ça vient : si elles avancent l'une vers l'autre, la distance diminue des deux côtés à la fois : v1 + v2 par heure. Si l'une poursuit l'autre, la distance diminue seulement de la différence : v1 − v2 par heure.","Exemple : 300 km entre deux villes, voitures à 70 et 80 km/h face à face. 300 ÷ (70 + 80) = 2 h. Poursuite : 20 km d'avance, 90 contre 80 km/h. 20 ÷ 10 = 2 h.","À quoi ça sert : croisements et rattrapages. Face à face : +. Même sens : −. Puis tu divises l'écart."],
 ["Deux trains ou personnes qui partent de deux points","« à quelle heure se rencontrent-ils ? »","« rattrape »"],
 ["A et B sont à 300 km. Ils roulent l'un vers l'autre à 70 et 80 km/h. Quand se croisent-ils ?","300 ÷ 150 = **2 h**."],null,"meet"),
F("vit-train","mov","Train qui traverse un pont ou un tunnel",
 [`d = L_{"train"} + L_{"pont"}`],
 ["Chaque lettre : L train = la longueur du train. L pont = la longueur du pont. d = la distance que fait l'avant du train.","D'où ça vient : le train a fini de traverser quand sa dernière voiture sort du pont. À ce moment, l'avant a fait tout le pont, plus la longueur du train.","Exemple : train de 200 m, pont de 400 m, vitesse 20 m/s. Distance = 200 + 400 = 600 m. Temps = 600 ÷ 20 = 30 secondes.","À quoi ça sert : questions de ponts et de tunnels. L'erreur classique : oublier la longueur du train."],
 ["« traverse un tunnel de … m », « dépasse un piéton »"],
 ["Un train de 200 m traverse un tunnel de 400 m à 20 m/s. Durée ?","600 m ÷ 20 m/s = **30 s**."],null,null),
F("vit-travail","mov","Travail à plusieurs : robinets, ouvriers",
 [`{1~T} = {1~t_1} + {1~t_2}`,`T = {t_1 × t_2~t_1 + t_2}`],
 ["Chaque lettre : t1 et t2 = le temps de chacun s'il travaille seul. T = le temps s'ils travaillent ensemble.","D'où ça vient : si un robinet remplit en 6 h, il remplit 1/6 de la cuve en 1 heure. Ensemble, on additionne ce qu'ils font en 1 heure. Puis on retourne pour avoir le temps.","Exemple : robinet A en 6 h, robinet B en 3 h. En 1 h : 1/6 + 2/6 = 3/6 = 1/2 cuve. Donc la cuve est pleine en 2 h. Formule rapide : 6 × 3 ÷ (6 + 3) = 18 ÷ 9 = 2 h.","À quoi ça sert : robinets, ouvriers, imprimantes. On additionne ce qu'ils font en 1 heure, jamais les temps."],
 ["« A seul en 6 h, B seul en 3 h : ensemble ? »","Robinets, remplissage, travail partagé"],
 ["A seul : 6 h ; B seul : 3 h. Ensemble ?","$ {6 × 3~6 + 3} $ = **2 h**."],null,"work"),
F("vit-minutes","mov","Minutes en heures",
 [`15 "min" = 0,25 h`,`20 "min" = {1~3} h`,`40 "min" = {2~3} h`,`6 "min" = 0,1 h`],
 ["Chaque lettre : m = un nombre de minutes. m ÷ 60 = ce temps écrit en heures.","D'où ça vient : 1 heure = 60 minutes. Donc 15 minutes = 15/60 d'heure = 1/4 = 0,25 h.","Exemple : 1 h 45 = 1 + 45/60 = 1,75 h. À 60 km/h, ça fait 60 × 1,75 = 105 km. À retenir : 15 min = 0,25 h. 20 min = 1/3 h. 30 min = 0,5 h. 6 min = 0,1 h.","À quoi ça sert : éviter le piège 1 h 30 = 1,3 h. C'est 1,5 h."],
 ["Vitesse × durée avec une durée en minutes","1 h 20 min = $ {4~3} $ h"],
 ["90 km/h pendant 40 min : distance ?","40 min = $ {2~3} $ h → **60 km**."],null,null),
F("int-simple","mov","Intérêts simples et composés",
 [`I = C × t × n`,`C_n = C × (1 + t)^n`],
 ["Chaque lettre : C = l'argent placé. t = le taux en décimal (5 % = 0,05). n = le nombre d'années. I = ce que l'argent rapporte.","D'où ça vient : intérêts simples : chaque année, tu gagnes la même chose, calculée sur l'argent de départ. Intérêts composés : chaque année, tu gagnes aussi sur ce que tu as déjà gagné. Donc tu multiplies par (1 + t) chaque année.","Exemple : 1 000 € à 10 % pendant 2 ans. Simples : 1 000 × 0,1 × 2 = 200 € de gains, soit 1 200 €. Composés : 1 000 × 1,1 × 1,1 = 1 210 €.","À quoi ça sert : placements et prêts. Le mot « composés » veut dire : multiplie par (1 + t) chaque année."],
 ["« les intérêts sont capitalisés »","Placement sur plusieurs années"],
 ["1000 € à 5 % composés pendant 2 ans ?","1000 × 1,05² = **1102,50 €**."],null,null),
F("int-72","mov","Règle de 72",
 [`"années pour doubler" ≈ {72~"taux en %"}`],
 ["Chaque lettre : « taux en % » = ce que ton argent gagne chaque année. À 6 % par an, on écrit 6 (pas 0,06). Le résultat = le nombre d'années pour que ton argent soit multiplié par 2.","D'où ça vient : c'est un raccourci, pas une formule exacte. Avec des intérêts composés, tu gagnes chaque année des intérêts sur ton argent ET sur les intérêts déjà gagnés. Trouver à la main l'année exacte où l'argent double est trop long. On a remarqué que taux × années ≈ 72 marche bien pour les taux de 2 % à 15 %. On garde 72 parce qu'il se divise sans virgule par 2, 3, 4, 6, 8, 9 et 12.","Exemple : tu places 1 000 € à 6 % par an. 72 ÷ 6 = 12 ans. Vérification : 1 000 × 1,06 chaque année pendant 12 ans ≈ 2 012 €, donc environ 2 000 € : ton argent a bien doublé. Sans les intérêts sur les intérêts, tu n'aurais que 1 000 + 12 × 60 = 1 720 €. Autre exemple : à 8 %, 72 ÷ 8 = 9 ans.","À quoi ça sert : au TAGE MAGE, quand on te demande « en combien d'années un capital double ? ». Tu divises 72 par le taux, puis tu choisis la réponse la plus proche. C'est environ : ne l'utilise jamais pour calculer un montant exact."],
 ["Estimer vite combien d'années pour doubler un capital"],
 ["Taux de 6 % : années pour doubler ?","72 ÷ 6 = **12 ans** (environ)."],
 "C'est une approximation : ne pas l'utiliser pour une valeur chiffrée précise.",null),
/* ---------- Géométrie ---------- */
F("geo-rect","geo","Rectangle et carré",
 [`"aire" = L × l`,`"périmètre" = 2(L + l)`,`"diagonale du carré" = c√2`],
 ["Chaque lettre : L = la longueur. l = la largeur. c = le côté d'un carré.","D'où ça vient : l'aire, c'est le nombre de petits carrés de 1 × 1 qui rentrent dedans : L rangées de l carrés. Le périmètre, c'est le tour : 2 longueurs + 2 largeurs.","Exemple : un rectangle de 8 × 5. Aire = 8 × 5 = 40. Périmètre = 2 × (8 + 5) = 26. Diagonale d'un carré de côté 10 : 10 × 1,41 ≈ 14,1.","À quoi ça sert : la base de toute la géométrie. Regarde le schéma pour compter les carrés."],
 ["Rectangle de périmètre fixé : l'aire est maximale pour un carré","Diagonale d'un carré ou d'un écran"],
 ["Diagonale d'un carré de côté 5 ?","$5√2$ ≈ **7,07**."],null,null),
F("geo-tri","geo","Aire d'un triangle",
 [`"aire" = {b × h~2}`],
 ["Chaque lettre : b = la base (un côté). h = la hauteur : la distance droite (à angle droit) entre la base et le sommet en face.","D'où ça vient : deux triangles identiques, collés, font un parallélogramme. Son aire est b × h. Un seul triangle, c'est la moitié : b × h ÷ 2.","Exemple : base 10, hauteur 6. Aire = 10 × 6 ÷ 2 = 30.","À quoi ça sert : toutes les aires de triangles. Attention : la hauteur n'est pas le côté penché. Elle tombe tout droit."],
 ["Toujours la hauteur, jamais un côté oblique","Triangle rectangle : demi-produit des côtés de l'angle droit"],
 ["Base 10, hauteur 6 ?","10 × 6 ÷ 2 = **30**."],null,"tri"),
F("geo-equi","geo","Triangle équilatéral",
 [`h = {a√3~2}`,`"aire" = {a^2 √3~4}`],
 ["Chaque lettre : a = le côté du triangle (les 3 côtés sont égaux). h = la hauteur. √3 ≈ 1,73.","D'où ça vient : la hauteur coupe le triangle en deux triangles rectangles. Avec Pythagore : h² = a² − (a/2)². Ça donne h = a × √3 ÷ 2.","Exemple : a = 6. h = 6 × 1,73 ÷ 2 ≈ 5,2. Aire = base × hauteur ÷ 2 = 6 × 5,2 ÷ 2 ≈ 15,6.","À quoi ça sert : hexagones (6 triangles comme celui-ci) et figures régulières. Retiens h = a√3/2."],
 ["« triangle équilatéral de côté… »","Hexagone régulier = 6 triangles équilatéraux"],
 ["Hauteur d'un triangle équilatéral de côté 10 ?","$5√3$ ≈ **8,66**."],null,null),
F("geo-pyth","geo","Théorème de Pythagore",
 [`a^2 + b^2 = c^2`],
 ["Chaque lettre : a et b = les deux côtés qui forment l'angle droit. c = l'hypoténuse : le plus long côté, en face de l'angle droit.","D'où ça vient : dans un triangle rectangle, le carré construit sur le grand côté a la même surface que les deux autres carrés ensemble. Le schéma le montre.","Exemple : côtés 6 et 8. c² = 36 + 64 = 100, donc c = 10. À connaître par cœur : 3-4-5, 5-12-13, 8-15-17, et leurs doubles (6-8-10).","À quoi ça sert : distances, diagonales, hauteurs. Si tu reconnais 3-4-5, tu as la réponse sans calcul."],
 ["Triangle avec un angle droit","Triplets : (3,4,5), (5,12,13), (8,15,17), (7,24,25) et leurs multiples","Distance entre deux points"],
 ["Côtés 9 et 12 : hypoténuse ?","(3, 4, 5) × 3 → **15**."],null,"pyth"),
F("geo-thales","geo","Théorème de Thalès",
 [`{AM~AB} = {AN~AC} = {MN~BC}`],
 ["Chaque lettre : A = le sommet commun. M est sur le côté AB, N sur le côté AC. La droite MN est parallèle à BC. k = AM ÷ AB, le rapport de réduction.","D'où ça vient : le petit triangle AMN est le grand triangle ABC en plus petit, comme une photo réduite. Tous les côtés sont réduits avec le même rapport k.","Exemple : AM = 3 et AB = 9, donc k = 1/3. Si BC = 12, alors MN = 12 ÷ 3 = 4.","À quoi ça sert : ombres, échelles, triangles l'un dans l'autre. Trouve le rapport avec deux côtés connus, puis utilise-le partout."],
 ["Deux droites parallèles coupées par deux sécantes","Triangles emboîtés, échelle"],
 ["AM = 3, AB = 9, BC = 12. MN ?","k = 3/9 = 1/3 → MN = 12 ÷ 3 = **4**."],null,"thales"),
F("geo-quad","geo","Trapèze, losange, parallélogramme",
 [`"trapèze" : {(B + b) × h~2}`,`"losange" : {D × d~2}`,`"parallélogramme" : b × h`],
 ["Chaque lettre : B et b = la grande et la petite base du trapèze (les côtés parallèles). h = la hauteur. D et d = les deux diagonales du losange.","D'où ça vient : trapèze : deux trapèzes collés font un parallélogramme. Losange : il prend la moitié du rectangle qui l'entoure. Parallélogramme : on coupe un triangle et on le déplace, ça fait un rectangle. Le schéma montre les trois.","Exemple : trapèze de bases 10 et 6, hauteur 4 : (10 + 6) × 4 ÷ 2 = 32. Losange de diagonales 8 et 6 : 8 × 6 ÷ 2 = 24.","À quoi ça sert : aires de terrains. Si tu oublies la formule, coupe la figure en rectangles et en triangles."],
 ["Quadrilatère avec deux côtés parallèles : moyenne des bases × hauteur"],
 ["Trapèze B = 8, b = 4, h = 5 ?","(8 + 4) × 5 ÷ 2 = **30**."],null,null),
F("geo-cercle","geo","Cercle : périmètre et aire",
 [`P = 2πr`,`A = πr^2`],
 ["Chaque lettre : r = le rayon (du centre au bord). 2r = le diamètre (d'un bord à l'autre en passant par le centre). π ≈ 3,14. P = le tour. A = l'aire.","D'où ça vient : pour n'importe quel cercle, le tour fait environ 3,14 fois le diamètre. C'est ça, π. Donc P = π × 2r. Pour l'aire, on coupe le disque en parts et on les range : ça fait presque un rectangle π r × r (voir le schéma).","Exemple : r = 5. P = 10 × 3,14 ≈ 31,4. A = 25 × 3,14 ≈ 78,5. Si le rayon double, l'aire est multipliée par 4.","À quoi ça sert : roues, disques, quarts de cercle. Souvent, la réponse est écrite avec π : garde π dans le calcul."],
 ["Roue : un tour = $2πr$","Secteur : fraction d'angle ÷ 360"],
 ["Aire d'un disque de rayon 5 ?","25π ≈ **78,5**."],null,"circle"),
F("geo-poly","geo","Angles d'un polygone et angle inscrit",
 [`S = (n − 2) × 180°`,`"angle inscrit" = {"angle au centre"~2}`],
 ["Chaque lettre : n = le nombre de côtés de la figure. S = la somme de tous ses angles.","D'où ça vient : depuis un coin, tu peux couper la figure en n − 2 triangles. Chaque triangle a 180°. Donc S = (n − 2) × 180°.","Exemple : un hexagone (6 côtés) : (6 − 2) × 180 = 720°. S'il est régulier, chaque angle vaut 720 ÷ 6 = 120°.","À quoi ça sert : angles des figures régulières. À retenir : triangle 180°, carré 360°, pentagone 540°, hexagone 720°."],
 ["Pentagone : 540° ; hexagone : 720°","Angles dans un cercle"],
 ["Somme des angles d'un hexagone ?","(6 − 2) × 180 = **720°**."],null,null),
F("geo-vol","geo","Volumes usuels",
 [`"pavé" : L × l × h`,`"cylindre" : πr^2 h`,`"cône, pyramide" : {"aire base" × h~3}`,`"sphère" : {4~3} πr^3`],
 ["Chaque lettre : L, l, h = longueur, largeur, hauteur. r = le rayon de la base. « Aire de la base » = la surface du dessous.","D'où ça vient : un pavé, c'est des couches de petits cubes empilées. Un cylindre, c'est un disque empilé sur toute la hauteur. Un cône ou une pyramide (qui finit en pointe) fait exactement 1/3 du cylindre de même taille.","Exemple : cylindre de rayon 3 et de hauteur 10 : 3,14 × 9 × 10 ≈ 283. Le cône de même taille : 283 ÷ 3 ≈ 94.","À quoi ça sert : contenances de récipients. Tout ce qui finit en pointe : divise par 3."],
 ["Volume = aire de la base × hauteur (÷ 3 si pointu)","Sphère : $ {4~3}πr^3$"],
 ["Volume d'un cône de rayon 3 et de hauteur 4 ?","π × 9 × 4 ÷ 3 = 12π ≈ **37,7**."],null,"solid3d"),
F("geo-aire3d","geo","Aires : cube, cylindre, sphère",
 [`"cube" : 6a^2`,`"cylindre (latérale)" : 2πrh`,`"sphère" : 4πr^2`],
 ["Chaque lettre : a = le côté du cube. r = le rayon du cylindre. h = sa hauteur.","D'où ça vient : un cube a 6 faces carrées. Si tu déroules le tour d'un cylindre, ça fait un rectangle : largeur = le tour du cercle (2πr), hauteur = h. Le schéma montre les deux.","Exemple : cube de côté 3 : 6 × 9 = 54. Cylindre r = 2 et h = 5 : tour déroulé 2π × 2 × 5 = 20π. Avec le dessus et le dessous : 20π + 8π = 28π.","À quoi ça sert : peinture, emballage, étiquette d'une boîte. Lis bien si on veut le tour seulement ou tout."],
 ["Peinture, emballage, surface à recouvrir"],
 ["Surface totale d'un cube d'arête 3 ?","6 × 9 = **54**."],null,null),
F("geo-ratio","geo","Agrandissement et réduction",
 [`"longueurs" × k`,`"aires" × k^2`,`"volumes" × k^3`],
 ["Chaque lettre : k = combien de fois on agrandit les longueurs (k = 2 : tout est deux fois plus long).","D'où ça vient : une surface a 2 dimensions (longueur × largeur), donc elle est multipliée par k × k. Un volume a 3 dimensions, donc k × k × k.","Exemple : on double les côtés d'un carré : la surface est × 4. On double les côtés d'un cube : le volume est × 8. Côtés + 20 % : surface × 1,2 × 1,2 = × 1,44, donc +44 %.","À quoi ça sert : « si on double le rayon, que devient l'aire ? ». Réponse : × 4."],
 ["Échelle d'une carte : une aire sur la carte ≠ aire réelle","Deux solides semblables : le rapport des volumes vaut $k^3$"],
 ["Une maquette à l'échelle 1/10 a un volume de 2 L. Volume réel ?","10³ × 2 = **2000 L**."],null,"scale3d"),
F("geo-unit","geo","Unités de surface et de volume",
 [`1 "m"^2 = 100 "dm"^2`,`1 "m"^3 = 1000 "dm"^3 = 1000 "L"`,`1 "L" = 1 "dm"^3`,`1 "ha" = 10000 "m"^2`],
 ["Chaque lettre : m² et dm² = unités de surface. m³ et dm³ = unités de volume. L = litre. ha = hectare.","D'où ça vient : 1 m = 10 dm. Un carré de 1 m de côté contient 10 × 10 = 100 petits carrés de 1 dm. Un cube de 1 m contient 10 × 10 × 10 = 1 000 petits cubes. Le schéma le montre.","Exemple : 2,5 m² = 250 dm². 3 m³ = 3 000 litres. 1 hectare = 100 m × 100 m = 10 000 m².","À quoi ça sert : pour une surface, on décale de 2 rangs ; pour un volume, de 3 rangs. Le piège : × 10 au lieu de × 100."],
 ["Conversion d'aire ou de volume : on élève le rapport de longueurs au carré ou au cube"],
 ["3 m³ en litres ?","**3000 L**."],null,null),
/* ---------- Dénombrement et probabilités ---------- */
F("den-fact","den","Factorielle et permutations",
 [`n! = n × (n − 1) × … × 1`,`0! = 1`],
 ["Chaque lettre : n = le nombre d'objets à ranger. n! (« factorielle n ») = le nombre de façons de les ranger.","D'où ça vient : pour la 1re place, tu as n choix. Pour la 2e, il en reste n − 1. Et ainsi de suite. Tu multiplies tous ces choix.","Exemple : ranger 4 livres sur une étagère : 4 × 3 × 2 × 1 = 24 façons. À retenir : 5! = 120 et 6! = 720.","À quoi ça sert : files d'attente, ordre d'arrivée d'une course."],
 ["« de combien de façons ranger ou ordonner n personnes ? »","Places assises, classements complets"],
 ["5 personnes sur 5 chaises ?","5! = **120**."],null,null),
F("den-arr","den","Arrangements (l'ordre compte)",
 [`A(n, p) = {n!~(n − p)!}`],
 ["Chaque lettre : n = le nombre de personnes ou d'objets. p = combien on en choisit. Ici, l'ordre compte (1er, 2e, 3e…).","D'où ça vient : n choix pour la 1re place, n − 1 pour la 2e… et tu t'arrêtes après p places. Tu multiplies.","Exemple : un podium de 3 parmi 8 coureurs : 8 × 7 × 6 = 336 podiums possibles.","À quoi ça sert : podiums, codes avec des chiffres différents, postes différents (président, trésorier)."],
 ["Podium, bureau (président, secrétaire…), code sans répétition"],
 ["Podium parmi 8 coureurs ?","8 × 7 × 6 = **336**."],null,null),
F("den-comb","den","Combinaisons (l'ordre ne compte pas)",
 [`C(n, p) = {n!~p!(n − p)!}`,`C(n, 2) = {n(n − 1)~2}`,`C(n, p) = C(n, n − p)`],
 ["Chaque lettre : n = le nombre de personnes. p = combien on en prend. Ici, l'ordre ne compte pas : c'est juste un groupe.","D'où ça vient : on compte d'abord comme si l'ordre comptait. Puis on divise, car un même groupe a été compté plusieurs fois (une fois pour chaque ordre).","Exemple : choisir 2 délégués parmi 8 élèves : 8 × 7 = 56, puis ÷ 2 = 28 groupes. Choisir 3 parmi 5 : 5 × 4 × 3 ÷ (3 × 2 × 1) = 10.","À quoi ça sert : équipes, comités, poignées de main. Groupe = l'ordre ne compte pas = on divise."],
 ["Comités, mains de cartes, poignées de mains","« combien de groupes, de paires, d'équipes »"],
 ["Poignées de main entre 6 personnes ?","C(6, 2) = **15**."],null,"comb"),
F("den-mult","den","Principe multiplicatif",
 [`"choix 1" × "choix 2" × …`],
 ["Chaque lettre : « choix 1 », « choix 2 »… = combien de possibilités à chaque étape.","D'où ça vient : pour chaque entrée, tu peux prendre n'importe quel plat. Donc tu multiplies le nombre d'entrées par le nombre de plats.","Exemple : 3 entrées × 4 plats × 2 desserts = 24 menus. Un code de 2 lettres puis 2 chiffres : 26 × 26 × 10 × 10 = 67 600.","À quoi ça sert : la base du dénombrement. « et » → on multiplie. « ou » (cas séparés) → on additionne."],
 ["Étapes successives et indépendantes : tenues, codes, menus"],
 ["Code à 4 chiffres ?","10 × 10 × 10 × 10 = **10 000**."],null,null),
F("den-anag","den","Anagrammes",
 [`{n!~n_1! × n_2! × …}`],
 ["Chaque lettre : n = le nombre de lettres du mot. n1, n2… = combien de fois une même lettre est répétée.","D'où ça vient : si toutes les lettres étaient différentes, il y aurait n! mots. Mais échanger deux lettres identiques donne le même mot. Donc on divise, pour ne pas compter deux fois le même mot.","Exemple : ANNA : 4 lettres, deux A et deux N. 4! ÷ (2! × 2!) = 24 ÷ 4 = 6 mots : AANN, ANAN, ANNA, NAAN, NANA, NNAA.","À quoi ça sert : anagrammes, boules de couleurs à ranger."],
 ["Anagrammes de PAPA, MAMAN, BANANE…"],
 ["Anagrammes de PAPA ?","4! ÷ (2! × 2!) = 24 ÷ 4 = **6**."],null,null),
F("pro-base","den","Probabilité et événement contraire",
 [`P(A) = {"cas favorables"~"cas possibles"}`,`P("non " A) = 1 − P(A)`],
 ["Chaque lettre : P(A) = la chance que A arrive, entre 0 (jamais) et 1 (toujours). « non A » = le contraire de A.","D'où ça vient : si tous les cas ont la même chance, tu comptes : cas qui marchent ÷ tous les cas. A et « non A » font le tour de toutes les possibilités, donc leurs chances additionnées font 1.","Exemple : un dé, obtenir un nombre pair : 3 cas (2, 4, 6) sur 6, donc 1/2. Deux pièces, « au moins un pile » : le contraire est « zéro pile », 1 cas sur 4. Donc 1 − 1/4 = 3/4.","À quoi ça sert : « au moins un » → calcule le contraire (« aucun »), puis fais 1 moins ce nombre. C'est beaucoup plus court."],
 ["« au moins un »","Événement contraire plus simple à compter"],
 ["Probabilité d'au moins un 6 avec 2 dés ?","1 − (5/6)² = 1 − 25/36 = **11/36**."],null,"proba"),
F("pro-union","den","Union, indépendance, conditionnelle",
 [`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`,`P(A ∩ B) = P(A) × P(B)  "(indépendants)"`,`P(A | B) = {P(A ∩ B)~P(B)}`],
 ["Chaque lettre : « A ou B » = au moins un des deux. « A et B » = les deux en même temps. « A sachant B » = la chance de A quand on sait déjà que B est arrivé.","D'où ça vient : si tu ajoutes la chance de A et celle de B, les cas où les deux arrivent sont comptés deux fois. Tu les enlèves une fois. Si A et B n'ont aucun lien (« indépendants »), la chance des deux = on multiplie.","Exemple : une carte parmi 32. Cœur : 8/32. Roi : 4/32. Roi de cœur : 1/32. Cœur ou roi : 8/32 + 4/32 − 1/32 = 11/32. Deux dés, deux 6 : 1/6 × 1/6 = 1/36.","À quoi ça sert : « ou » → additionner puis enlever le commun. « et » sans lien → multiplier."],
 ["« ou » → union ; « et » → intersection","« sachant que » → conditionnelle","Tirages avec remise → indépendants"],
 ["P(A) = 0,5 ; P(B) = 0,4 ; indépendants. P(A et B) ?","0,5 × 0,4 = **0,2**."],null,null),
/* ---------- Suites ---------- */
F("suite-arith","suite","Suite arithmétique",
 [`u_n = u_0 + n r`,`"somme" = "nb de termes" × {"premier" + "dernier"~2}`],
 ["Chaque lettre : u0 = le premier nombre. r = ce qu'on ajoute à chaque fois (la « raison »). n = le nombre de pas. un = le nombre obtenu après n pas.","D'où ça vient : à chaque pas, tu ajoutes r. Après n pas, tu as ajouté n fois r. Pour la somme : le premier + le dernier = le 2e + l'avant-dernier = … Toutes ces paires ont la même valeur.","Exemple : 5, 8, 11… (on ajoute 3). Le 10e nombre est 9 pas après le 1er : 5 + 9 × 3 = 32. Somme de 5 + 8 + … + 29 : 9 nombres, (5 + 29) ÷ 2 = 17, et 9 × 17 = 153.","À quoi ça sert : économies qui augmentent du même montant chaque mois, rangées de sièges, sommes de nombres régulièrement espacés."],
 ["Écart constant entre termes","Somme de termes consécutifs (gradins, jours)"],
 ["Somme de 5 + 8 + 11 + … + 29 ?","9 termes ; 9 × (5 + 29) ÷ 2 = **153**."],null,null),
F("suite-gauss","suite","Somme des entiers",
 [`1 + 2 + … + n = {n(n + 1)~2}`],
 ["Chaque lettre : n = le dernier nombre de la somme 1 + 2 + … + n. C'est aussi combien de nombres tu additionnes.","D'où ça vient : 1 + 100 = 101, 2 + 99 = 101, 3 + 98 = 101… Toutes les paires valent pareil. Il y a n nombres, donc n ÷ 2 paires de valeur n + 1.","Exemple : 1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5 050. Petit test : 1 + 2 + 3 + 4 = 10, et 4 × 5 ÷ 2 = 10.","À quoi ça sert : poignées de main, matchs entre équipes, sommes de suites. 2 + 4 + … + 40 = 2 × (1 + … + 20) = 2 × 210 = 420."],
 ["Somme de 1 à n","Poignées de main : (n − 1) n ÷ 2"],
 ["1 + 2 + … + 100 ?","100 × 101 ÷ 2 = **5050**."],null,"gauss"),
F("suite-impairs","suite","Somme des impairs et des carrés",
 [`1 + 3 + 5 + … + (2n − 1) = n^2`,`1^2 + 2^2 + … + n^2 = {n(n + 1)(2n + 1)~6}`],
 ["Chaque lettre, 1re formule : n = combien de nombres impairs tu additionnes (1, 3, 5…). 2n − 1 = le dernier impair. Pour trouver n : n = (dernier + 1) ÷ 2.","D'où ça vient : regarde le dessin. 1 point. On ajoute 3 points en forme de L : carré de 2 × 2 = 4. On ajoute 5 : carré 3 × 3 = 9. Chaque impair agrandit le carré.","Exemple : 1 + 3 + 5 + … + 19. n = (19 + 1) ÷ 2 = 10. Somme = 10² = 100. 2e formule (carrés) avec n = 3 : 1 + 4 + 9 = 14, et 3 × 4 × 7 ÷ 6 = 14.","À quoi ça sert : la 1re, des sommes d'impairs très rapides. La 2e, compter tous les carrés d'un quadrillage : grille 3 × 3 = 9 + 4 + 1 = 14 carrés. Elle sert rarement : apprends-la par cœur."],
 ["« 1 + 3 + 5 + … » : trouve combien d'impairs (n), puis calcule n²","« combien de carrés dans un quadrillage » : somme des carrés"],
 ["1 + 3 + 5 + … + 19 ?","10 termes → 10² = **100**."],null,"odd"),
F("suite-geo","suite","Suite géométrique",
 [`u_n = u_0 × q^n`,`1 + q + … + q^n = {1 − q^{n+1}~1 − q}`],
 ["Chaque lettre : u0 = le premier nombre. q = le nombre par lequel on multiplie à chaque fois. n = le nombre de pas.","D'où ça vient : à chaque pas, tu multiplies par q. Après n pas, tu as multiplié n fois par q : u0 × q puissance n.","Exemple : 500 bactéries qui doublent chaque heure (q = 2). Après 4 heures : 500 × 2 × 2 × 2 × 2 = 500 × 16 = 8 000.","À quoi ça sert : populations, intérêts composés. Pour reconnaître : on multiplie à chaque fois = géométrique. On ajoute = arithmétique. La 2e formule (la somme) sert rarement : 1 + 2 + 4 + 8 = (1 − 16) ÷ (1 − 2) = 15."],
 ["Rapport constant : ×2, ×1,1, ÷2","Intérêts composés, population"],
 ["1 + 2 + 4 + … + 64 ?","q = 2, n = 6 : (2⁷ − 1) ÷ (2 − 1) = **127**."],null,null),
F("suite-nb","suite","Nombre de termes",
 [`"nb de termes" = {b − a~p} + 1`],
 ["Chaque lettre : a = le premier nombre. b = le dernier. p = l'écart entre deux nombres (le pas).","D'où ça vient : de a à b, tu avances de b − a. Chaque saut fait p, donc il y a (b − a) ÷ p sauts. Mais un saut relie déjà 2 nombres : il y a un nombre de plus que de sauts. D'où le « + 1 ». Comme une clôture : 3 espaces, 4 piquets.","Exemple : 5, 8, 11… jusqu'à 29. (29 − 5) ÷ 3 = 8 sauts, donc 9 nombres. Les nombres de 10 à 50 : 50 − 10 + 1 = 41 nombres.","À quoi ça sert : avant chaque somme de suite, et pour les piquets, les arbres, les pages. Oublier le + 1 est l'erreur n° 1."],
 ["« combien de multiples de 4 entre 8 et 100 ? »","Inclure les deux extrémités"],
 ["Multiples de 4 entre 8 et 100 ?","(100 − 8) ÷ 4 + 1 = **24**."],null,null),
F("suite-logique","suite","Reconnaître une suite en logique",
 [`"écarts constants" → arithmétique`,`"rapports constants" → géométrique`],
 ["Chaque lettre : écart = la différence entre deux nombres qui se suivent. Rapport = le premier divisé par le précédent.","D'où ça vient : si les écarts sont tous pareils, on ajoute toujours la même chose. Si les rapports sont tous pareils, on multiplie toujours par la même chose. Sinon, regarde les écarts des écarts.","Exemple : 2, 5, 10, 17, 26. Écarts : 3, 5, 7, 9. Le prochain écart est 11, donc 37. Autre : 3, 6, 12, 24 : on fait × 2, donc 48.","À quoi ça sert : en Logique, écris toujours les écarts sous la suite. La règle apparaît vite."],
 ["Une case « ? » dans une suite de nombres"],
 ["2, 5, 10, 17, 26, ?","Écarts 3, 5, 7, 9, puis +11 → **37** (n² + 1)."],null,null),
/* ---------- Arithmétique ---------- */
F("ar-crit","ar","Critères de divisibilité (2, 3, 4, 5, 6, 8, 9, 10)",
 [`"2 : dernier chiffre pair   5 : finit par 0 ou 5   10 : finit par 0"`,`"3 / 9 : somme des chiffres divisible par 3 / 9"`,`"4 / 8 : les 2 / 3 derniers chiffres divisibles par 4 / 8"`,`"6 : divisible par 2 ET par 3"`],
 ["Chaque lettre : « dernier chiffre » = le chiffre des unités. « Somme des chiffres » = tu additionnes tous les chiffres du nombre.","D'où ça vient : pour 3 et 9, la règle marche parce que 10, 100, 1 000… valent tous « un multiple de 9, plus 1 ». Pour 4, seuls les 2 derniers chiffres comptent, car 100 est déjà divisible par 4.","Exemple : 4 572. Somme : 4 + 5 + 7 + 2 = 18, divisible par 9, donc 4 572 aussi. Les 2 derniers chiffres, 72, sont divisibles par 4, donc 4 572 aussi.","À quoi ça sert : simplifier des fractions, voir si un nombre est premier, éliminer des réponses."],
 ["Simplifier une fraction, vérifier un reste, tester qu'un nombre est premier"],
 ["7128 est-il divisible par 3 ? par 8 ?","7+1+2+8 = 18 : oui pour 3 et 9. 128 ÷ 8 = 16 : oui pour 8."],null,"divtest"),
F("ar-711","ar","Critères de 7 et de 11",
 [`"7 : retirer 2 × (dernier chiffre) au reste du nombre"`,`"11 : (somme des rangs pairs) − (somme des rangs impairs) = 0 ou multiple de 11"`],
 ["Chaque lettre : pour 7 : tu enlèves le dernier chiffre, puis tu soustrais 2 × ce chiffre au reste. Pour 11 : tu fais + et − en alternant sur les chiffres.","D'où ça vient : ce sont des astuces prouvées par le calcul. Tu n'as pas besoin de la preuve : applique la méthode.","Exemple : 343 → 34 − 2 × 3 = 28, divisible par 7, donc 343 aussi (343 = 7 × 49). 1 452 → 1 − 4 + 5 − 2 = 0, donc divisible par 11 (11 × 132).","À quoi ça sert : rarement, mais vite. Piège connu : 91 = 7 × 13, ce n'est pas un nombre premier."],
 ["Nombres qui ressemblent à des premiers : 91, 119, 133, 143","Tester 2, 3, 5, 7, 11, 13 pour savoir si un nombre est premier"],
 ["203 est-il divisible par 7 ?","20 − 2 × 3 = 14 → oui (**203 = 7 × 29**)."],null,"divtest"),
F("ar-euclid","ar","Division euclidienne",
 [`a = b × q + r   (0 ≤ r < b)`],
 ["Chaque lettre : a = le nombre qu'on divise. b = par combien on divise. q = combien de fois b rentre dans a. r = ce qui reste, toujours plus petit que b.","D'où ça vient : tu fais le plus de paquets de b possible dans a. Ce qui reste ne suffit plus pour un paquet de plus.","Exemple : 100 jours = 14 semaines et 2 jours (100 = 7 × 14 + 2). Si on est lundi, dans 100 jours ce sera mercredi.","À quoi ça sert : jours de la semaine (÷ 7), heures (÷ 24), motifs qui se répètent."],
 ["« reste de la division », « modulo »","Cycles : dernier chiffre, jour de la semaine"],
 ["Reste de 100 ÷ 7 ?","14 × 7 = 98 → reste **2**."],null,null),
F("ar-pgcd","ar","PGCD et PPCM",
 [`"PGCD"(a, b) × "PPCM"(a, b) = a × b`],
 ["Chaque lettre : PGCD = le plus grand nombre qui divise les deux. PPCM = le plus petit nombre que les deux divisent.","D'où ça vient : écris chaque nombre en produit de nombres premiers. PGCD = ce qu'ils ont en commun. PPCM = tout ce qu'il faut pour contenir les deux.","Exemple : 12 = 2 × 2 × 3 et 18 = 2 × 3 × 3. En commun : 2 × 3 = 6, c'est le PGCD. Pour contenir les deux : 2 × 2 × 3 × 3 = 36, c'est le PPCM. Vérification : 6 × 36 = 216 = 12 × 18.","À quoi ça sert : PGCD = faire les plus grands paquets identiques. PPCM = savoir quand deux choses qui se répètent tombent en même temps (deux bus)."],
 ["PGCD : le plus grand paquet commun (carrés égaux pour paver un rectangle) ; PPCM : deux cycles qui se retrouvent (bus toutes les 12 et 18 min)","Simplifier une fraction → PGCD ; additionner → PPCM des dénominateurs"],
 ["PGCD et PPCM de 12 et 18 ?","12 = 2² × 3, 18 = 2 × 3² → PGCD = 2 × 3 = **6**, PPCM = 2² × 3² = **36** (6 × 36 = 12 × 18)."],null,"pgcd"),
F("ar-nbdiv","ar","Nombre de diviseurs",
 [`n = p^a q^b … ⇒ (a + 1)(b + 1) …`],
 ["Chaque lettre : p, q = les nombres premiers qui composent n. a, b = combien de fois chacun apparaît.","D'où ça vient : pour fabriquer un diviseur, tu choisis combien de fois tu prends chaque nombre premier : 0, 1, 2… jusqu'au maximum. Tu multiplies le nombre de choix.","Exemple : 36 = 2 × 2 × 3 × 3. Pour le 2 : 0, 1 ou 2 fois (3 choix). Pour le 3 : 3 choix. 3 × 3 = 9 diviseurs : 1, 2, 3, 4, 6, 9, 12, 18, 36.","À quoi ça sert : compter les diviseurs sans les écrire. Si le nombre de diviseurs est impair, le nombre est un carré."],
 ["« combien de diviseurs a 360 ? »","Nombres ayant exactement k diviseurs"],
 ["Diviseurs de 360 = 2³ × 3² × 5 ?","(3 + 1)(2 + 1)(1 + 1) = **24**."],null,null),
F("ar-parite","ar","Parité et entiers consécutifs",
 [`"pair" + "pair" = "pair"`,`"impair" × "impair" = "impair"`,`"produit de " n " entiers consécutifs" → "divisible par " n!`],
 ["Chaque lettre : pair = qu'on peut couper en deux (2, 4, 6…). Impair = pas pair (1, 3, 5…). n = combien de nombres qui se suivent tu multiplies.","D'où ça vient : impair × impair = impair (7 × 9 = 63). Parmi 2 nombres qui se suivent, l'un est pair. Parmi 3 nombres qui se suivent, l'un est multiple de 3.","Exemple : 4 × 5 × 6 = 120, divisible par 2 et par 3, donc par 6. 7 + 9 = 16 : deux impairs donnent un pair.","À quoi ça sert : questions « n est-il pair ? » en Conditions minimales, et éliminer des réponses impossibles."],
 ["« toujours, jamais, parfois pair »","Montrer qu'un produit est divisible par 6 : $n(n+1)(n+2)$"],
 ["n(n+1)(n+2) est toujours divisible par quoi ?","3! = **6**."],null,null),
F("ar-dernier","ar","Dernier chiffre d'une puissance",
 [`"2 : 2, 4, 8, 6   3 : 3, 9, 7, 1   7 : 7, 9, 3, 1"`,`"4 : 4, 6   8 : 8, 4, 2, 6   9 : 9, 1   0, 1, 5, 6 : inchangé"`],
 ["Chaque lettre : la liste donne le dernier chiffre de a, a², a³… Elle se répète en boucle.","D'où ça vient : le dernier chiffre d'une multiplication dépend seulement des derniers chiffres. Pour 7 : 7, 49 → 9, 343 → 3, 2 401 → 1, puis ça recommence : 7, 9, 3, 1.","Exemple : dernier chiffre de 7 puissance 2027. La boucle fait 4. 2027 ÷ 4 = 506, reste 3. Donc on prend le 3e de la boucle (7, 9, 3, 1) : c'est 3.","À quoi ça sert : « quel est le chiffre des unités de… ? ». Divise la puissance par la taille de la boucle, et regarde le reste."],
 ["« Quel est le dernier chiffre de 7^2027 ? »","Divisibilité par 10, chiffre des unités"],
 ["Dernier chiffre de $3^{2026}$ ?","2026 = 4 × 506 + 2 → 2e du cycle (3, 9, 7, 1) → **9**."],null,"lastdigit"),
F("ar-premiers","ar","Tester qu'un nombre est premier",
 [`"premier" ⇔ "aucun diviseur premier" ≤ √n`],
 ["Chaque lettre : n = le nombre à tester. √n = sa racine carrée : tu cherches des diviseurs seulement jusque-là.","D'où ça vient : si n = a × b, un des deux est forcément petit (pas plus que √n). Donc si aucun petit nombre premier ne divise n, n est premier.","Exemple : 97. √97 ≈ 9,8. Tu testes 2, 3, 5, 7 : aucun ne divise 97. Donc 97 est premier. 91 = 7 × 13 : pas premier.","À quoi ça sert : « est-il premier ? » et l'intrus en Logique. Pièges : 51 = 3 × 17, 57 = 3 × 19, 91 = 7 × 13."],
 ["« Le nombre 91 est-il premier ? » (7 × 13 !)","Décomposer en facteurs premiers"],
 ["143 est-il premier ?","√143 ≈ 12 : 11 × 13 = 143 → **non**."],null,null),
/* ---------- Ensembles, logique, temps ---------- */
F("log-ens2","log","Deux ensembles (inclusion-exclusion)",
 [`|A ∪ B| = |A| + |B| − |A ∩ B|`],
 ["Chaque lettre : |A| = combien il y a de personnes dans le groupe A. « A ou B » = dans au moins un des deux. « A et B » = dans les deux.","D'où ça vient : si tu comptes A, puis B, les personnes qui sont dans les deux sont comptées deux fois. Tu les enlèves une fois.","Exemple : 30 élèves. 18 font du foot, 12 du tennis, 5 les deux. Au moins un sport : 18 + 12 − 5 = 25. Aucun sport : 30 − 25 = 5.","À quoi ça sert : sondages et groupes. Dessine deux cercles qui se touchent et commence par le milieu."],
 ["« 40 aiment le thé, 30 le café, 10 les deux : combien au moins un ? »","« ni… ni… » : total − |A ∪ B|"],
 ["30 en anglais, 20 en espagnol, 8 les deux. Combien parlent au moins une langue ?","30 + 20 − 8 = **42**."],null,"venn"),
F("log-ens3","log","Trois ensembles",
 [`|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|`],
 ["Chaque lettre : A, B, C = trois groupes. Les nombres au milieu = ceux qui sont dans plusieurs groupes à la fois.","D'où ça vient : ceux qui sont dans deux groupes sont comptés deux fois : on les enlève une fois. Ceux qui sont dans les trois sont comptés 3 fois, puis enlevés 3 fois : il faut les rajouter une fois.","Exemple : A = 20, B = 15, C = 10. A et B : 5. A et C : 4. B et C : 3. Les trois : 2. Total : 20 + 15 + 10 − 5 − 4 − 3 + 2 = 35. Le schéma remplit chaque zone.","À quoi ça sert : sondages à trois questions. Remplis le dessin du centre vers l'extérieur."],
 ["Trois groupes qui se recoupent : langues, options, sports"],
 ["|A| = 10, |B| = 12, |C| = 8 ; paires 4, 3, 2 ; triple 1. Union ?","30 − 9 + 1 = **22**."],null,null),
F("log-neg","log","Négation (lois de De Morgan)",
 [`"non(tous) = au moins un ne … pas"`,`"non(aucun) = au moins un"`,`"non(A et B) = non A ou non B"`,`"non(A ou B) = non A et non B"`],
 ["Chaque lettre : « non » = le contraire d'une phrase. « et », « ou » = comment deux idées sont liées.","D'où ça vient : « tous ont réussi » est faux dès qu'UN seul a raté. Donc le contraire de « tous » est « au moins un ne… pas ». Le contraire d'un « et » est un « ou ».","Exemple : contraire de « tous les élèves ont réussi » : « au moins un élève a raté » (et pas « tous ont raté »). Contraire de « il pleut et il fait froid » : « il ne pleut pas ou il ne fait pas froid ».","À quoi ça sert : questions de Raisonnement « quelle phrase contredit… ? ». Piège : le contraire de « tous » n'est pas « aucun »."],
 ["« la phrase est fausse : que peut-on dire ? »","Conditions de la forme « pas (A et B) »"],
 ["Négation de « tous les élèves ont réussi » ?","« **Au moins un élève n'a pas réussi** » (pas « aucun n'a réussi »)."],null,null),
F("log-impl","log","Implication, contraposée, réciproque",
 [`A ⇒ B   ⇔   "non " B ⇒ "non " A`],
 ["Chaque lettre : A = la condition. B = ce qui arrive. « A ⇒ B » se lit « si A, alors B ».","D'où ça vient : si A amène toujours B, alors quand B n'est pas là, A ne peut pas être là non plus. C'est la « contraposée » : toujours vraie. L'inverse (« si B, alors A ») n'est pas sûr : B peut avoir une autre cause.","Exemple : « s'il pleut, la route est mouillée ». Route sèche → il ne pleut pas (sûr). Route mouillée → il pleut ? Pas sûr : quelqu'un a peut-être arrosé.","À quoi ça sert : la moitié des questions de Raisonnement. Seule la contraposée donne une conclusion sûre."],
 ["« si… alors »","Déduire quelque chose d'une négation","Piège : confondre implication et réciproque"],
 ["« Tout carré est un rectangle. » Cette figure n'est pas un rectangle. Conclusion ?","Ce n'est **pas un carré** (contraposée)."],null,null),
F("log-syl","log","Syllogisme",
 [`"tous les " A " sont " B ;  "tous les " B " sont " C   ⇒   "tous les " A " sont " C`],
 ["Chaque lettre : A, B, C = trois groupes. « Tous les A sont B » = le groupe A est entièrement dans le groupe B.","D'où ça vient : si le cercle A est dans le cercle B, et que B est dans C, alors A est dans C. Regarde le schéma.","Exemple : tous les chats sont des mammifères. Tous les mammifères sont des animaux. Donc tous les chats sont des animaux. Piège : « certains B sont C » ne dit rien de sûr sur A.","À quoi ça sert : dessine des cercles en 10 secondes. Si un autre dessin est possible, la conclusion n'est pas sûre."],
 ["« Tous les X sont Y, certains Y sont Z : peut-on conclure ? » → dessiner les cercles","« certains » n'implique pas « tous »"],
 ["Tous les A sont B ; tous les B sont C. Tous les C sont-ils A ?","**Non** : on sait seulement que A ⊂ C."],null,null),
F("log-nec","log","Condition nécessaire ou suffisante",
 [`A "suffisante pour" B : A ⇒ B`,`A "nécessaire pour" B : B ⇒ A`],
 ["Chaque lettre : A et B = deux conditions. « A suffit pour B » = A garantit B. « A est nécessaire pour B » = sans A, pas de B.","D'où ça vient : suffisant = A tout seul, ça marche. Nécessaire = il faut A, mais A tout seul ne suffit pas toujours.","Exemple : être à Paris suffit pour être en France. Être en France est nécessaire pour être à Paris, mais ça ne suffit pas (tu peux être à Lyon).","À quoi ça sert : phrases avec « il faut », « il suffit », « seulement si ». « A seulement si B » veut dire : si A, alors B."],
 ["« condition nécessaire », « suffisante », « nécessaire et suffisante »"],
 ["Avoir le bac est nécessaire pour entrer en école. Léa est en école : a-t-elle le bac ?","**Oui** (école ⇒ bac). L'inverse n'est pas vrai."],null,null),
F("log-clock","log","Horloge : angle entre les aiguilles",
 [`"angle" = |30h − 5,5m|`],
 ["Chaque lettre : h = les heures (de 0 à 11). m = les minutes. Le résultat = l'angle entre les deux aiguilles, en degrés.","D'où ça vient : la grande aiguille fait le tour (360°) en 60 minutes, donc 6° par minute. La petite fait le tour en 12 heures : 30° par heure, et elle avance aussi un peu chaque minute (0,5°).","Exemple : 3 h 00 : la petite est à 90°, la grande à 0°. Angle = 90°. 3 h 30 : petite à 90 + 15 = 105°, grande à 180°. Angle = 75°.","À quoi ça sert : questions d'horloge. Le piège : oublier que la petite aiguille avance pendant les minutes."],
 ["« angle entre les aiguilles à 3 h 40 »","Si le résultat dépasse 180°, l'angle géométrique est 360° − résultat"],
 ["Angle à 3 h 40 ?","|90 − 220| = **130°**."],null,"clock"),
F("log-cal","log","Calendrier : jours de la semaine",
 [`"décalage" = "reste de la division par 7"`],
 ["Chaque lettre : « décalage » = de combien de jours on avance dans la semaine. C'est le reste quand on divise par 7.","D'où ça vient : tous les 7 jours, on retombe sur le même jour. Donc seul le reste compte. Une année normale = 52 semaines + 1 jour : on décale d'un jour.","Exemple : on est mardi. Dans 100 jours ? 100 = 14 × 7 + 2. Mardi + 2 = jeudi. Le 1er janvier 2027 est un vendredi, donc le 1er janvier 2028 sera un samedi.","À quoi ça sert : questions de dates. Divise par 7 et garde seulement le reste."],
 ["« Si le 3 mars est un lundi, quel jour est le 3 juin ? »","Dates anniversaires"],
 ["Le 1er janvier est un lundi. Quel jour est le 1er mars (année normale) ?","59 jours plus tard ; 59 = 8 × 7 + 3 → **jeudi**."],null,null),
F("log-bis","log","Années bissextiles et mois",
 [`"bissextile : divisible par 4, sauf les siècles non divisibles par 400"`,`"31 jours : jan, mars, mai, juil, août, oct, déc"`],
 ["Chaque lettre : année bissextile = une année avec un 29 février (366 jours).","D'où ça vient : la Terre fait le tour du Soleil en un peu plus de 365 jours. On ajoute un jour tous les 4 ans. Mais c'est un peu trop, donc on l'enlève pour les siècles (1900), sauf ceux divisibles par 400 (2000).","Exemple : 2024 est bissextile. 2100 ne le sera pas. 2000 l'était. Mois de 30 jours : avril, juin, septembre, novembre. Février : 28 ou 29. Tous les autres : 31.","À quoi ça sert : calculs de dates sur plusieurs années."],
 ["Calculs de dates sur plusieurs années"],
 ["2100 est-elle bissextile ?","**Non** : divisible par 100 mais pas par 400."],null,null),
F("log-cond","log","Conditions minimales : méthode",
 [`(1) "seule" → (2) "seule" → "ensemble" → "aucune"`],
 ["Chaque lettre : (1) et (2) = les deux informations. A = (1) seule suffit. B = (2) seule suffit. C = il faut les deux ensemble. D = chacune suffit seule. E = même ensemble, ça ne suffit pas.","D'où ça vient : on ne te demande pas la réponse. On te demande seulement si tu POURRAIS la trouver de façon sûre. Donc tu testes (1) seule, puis (2) seule, puis les deux ensemble.","Exemple : « Que vaut x ? (1) 2x = 14. (2) x² = 49. » (1) donne x = 7 : ça suffit. (2) donne 7 ou −7 : pas sûr. Réponse A.","À quoi ça sert : tout le sous-test Conditions minimales. Pour une question oui/non, un « non » sûr compte aussi comme une réponse."],
 ["Une question suivie de deux informations (1) et (2)","Ne pas résoudre complètement : décider si c'est possible"],
 ["« Quel est l'âge de Paul ? (1) Paul a 5 ans de plus que Léa. (2) Léa a 10 ans. »","(1) seule : non ; (2) seule : non ; ensemble : 15 ans → **il faut les deux**."],
 "Vérifie la formulation exacte des choix de réponse dans ta Bible : je ne la reproduis pas de mémoire.",null)
];
/* ====== Schémas interactifs ====== */
let _uid=0;
const S={
 svg:(w,h,inner)=>'<svg class="vsvg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Schéma interactif">'+inner+'</svg>',
 r:(x,y,w,h,c)=>'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+Math.max(0,w).toFixed(1)+'" height="'+Math.max(0,h).toFixed(1)+'" class="'+c+'"/>',
 t:(x,y,s,c,a,sz)=>'<text x="'+(+x).toFixed(1)+'" y="'+(+y).toFixed(1)+'" class="'+(c||"")+'" text-anchor="'+(a||"middle")+'" font-size="'+(sz||13)+'">'+s+'</text>',
 l:(x1,y1,x2,y2,c)=>'<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" class="'+(c||"sl")+'"/>',
 p:(pts,c)=>'<polygon points="'+pts.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ")+'" class="'+c+'"/>',
 c:(x,y,r,c)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" class="'+c+'"/>'
};
const VIS={};
function mountVis(host,spec){
  const uid="v"+(++_uid), vals={};
  spec.ctl.forEach(c=>vals[c.k]=c.v);
  host.innerHTML='<div class="vis"><div class="vview"></div><div class="vctl">'+spec.ctl.map(c=>
    '<div class="sl-lab"><label for="'+uid+c.k+'">'+c.l+' : <b data-o="'+c.k+'"></b></label><input type="range" id="'+uid+c.k+'" data-k="'+c.k+'" min="'+c.min+'" max="'+c.max+'" step="'+(c.step||1)+'" value="'+c.v+'"></div>').join("")+'</div></div>';
  const view=$(".vview",host);
  const upd=()=>{
    $$("input[data-k]",host).forEach(i=>{
      const c=spec.ctl.find(x=>x.k===i.dataset.k); vals[c.k]=+i.value;
      $('[data-o="'+c.k+'"]',host).textContent=(c.fmt?c.fmt(+i.value):fmt(+i.value,2))+(c.u||"");
    });
    view.innerHTML=spec.draw(vals);
  };
  host.addEventListener("input",upd); upd();
}
const cap=h=>'<p class="vcap">'+h+'</p>';

/* x % de y */
VIS.part=h=>mountVis(h,{ctl:[{k:"x",l:"Pourcentage x",min:0,max:100,step:5,v:15,u:" %"},{k:"y",l:"Quantité y",min:20,max:400,step:20,v:80}],draw:v=>{
  const val=v.x*v.y/100, X=10, W=300; let o="";
  o+=S.r(X,24,W,36,"sn")+S.r(X,24,W*v.x/100,36,"sa");
  for(let i=1;i<10;i++) o+=S.l(X+W*i/10,24,X+W*i/10,60,"sl");
  for(let i=0;i<10;i++) o+=S.t(X+W*(i+.5)/10,78,fmt(v.y/10,1),"stm","middle",11);
  o+=S.t(X+W*v.x/200,48,fmt(val,2),"stb","middle",14);
  o+=S.t(X,16,"0","stm","start",11)+S.t(X+W,16,String(v.y),"stm","end",11)+S.t(160,96,"chaque case = 10 % = "+fmt(v.y/10,1),"stm","middle",12);
  return S.svg(320,104,o)+cap(tex(v.x+" % × "+v.y+" = "+v.y+" × {"+v.x+"~100} = ")+"<b>"+fmt(val,2)+"</b>");
}});

/* hausse / baisse et évolution réciproque */
VIS.pct=h=>mountVis(h,{ctl:[{k:"t",l:"Évolution",min:-75,max:150,step:5,v:25,u:" %",fmt:x=>(x>=0?"+":"−")+Math.abs(x)}],draw:v=>{
  const t=v.t, after=100+t, s=280/Math.max(100,after), X=10; let o="";
  o+=S.t(X,14,"Départ : 100","stm","start",12)+S.r(X,20,100*s,26,"sa");
  o+=S.t(X,72,"Après "+(t>=0?"+":"−")+Math.abs(t)+" % : "+after,"stm","start",12);
  o+= t>=0 ? S.r(X,78,100*s,26,"sa")+S.r(X+100*s,78,t*s,26,"sh") : S.r(X,78,after*s,26,"sa")+S.r(X+after*s,78,-t*s,26,"sb");
  const m=t===0?0:100*Math.abs(t)/(100+t);
  o+=S.t(X,130,t===0?"Rien à compenser":("Pour revenir à 100 : "+(t>=0?"baisse":"hausse")+" de "+fmt(m,1)+" % de "+after),"stm","start",12);
  o+= t>=0 ? S.r(X,136,100*s,26,"sa")+S.r(X+100*s,136,t*s,26,"sb") : S.r(X,136,after*s,26,"sa")+S.r(X+after*s,136,-t*s,26,"sh");
  const msg= t===0 ? "Aucune évolution." : (t>0 ? "Après +"+t+" %, il faut −"+fmt(m,1)+" % pour revenir au départ." : "Après −"+(-t)+" %, il faut +"+fmt(m,1)+" % pour revenir au départ.");
  return S.svg(320,172,o)+cap(msg+(t!==0?"<br>"+tex("{100 × "+Math.abs(t)+"~"+(100+t)+"} = "+fmt(m,2)+" %"):""));
}});

/* évolutions successives */
VIS.evol2=h=>mountVis(h,{ctl:[{k:"a",l:"1re évolution",min:-50,max:100,step:5,v:20,u:" %",fmt:x=>(x>=0?"+":"−")+Math.abs(x)},{k:"b",l:"2e évolution",min:-50,max:100,step:5,v:-20,u:" %",fmt:x=>(x>=0?"+":"−")+Math.abs(x)}],draw:v=>{
  const c1=1+v.a/100, c2=c1*(1+v.b/100), tot=(c2-1)*100, mx=Math.max(100,100*c1,100*c2), s=280/mx, X=10; let o="";
  o+=S.t(X,14,"Départ : 100","stm","start",12)+S.r(X,20,100*s,24,"sa");
  o+=S.t(X,66,"Après la 1re : "+fmt(100*c1,2),"stm","start",12)+S.r(X,72,100*c1*s,24,"sh");
  o+=S.t(X,118,"Après la 2e : "+fmt(100*c2,2),"stm","start",12)+S.r(X,124,100*c2*s,24,tot>=0?"sg":"sb");
  const sg=x=>(x>=0?"+":"−")+fmt(Math.abs(x),2);
  return S.svg(320,156,o)+cap("Somme naïve : "+sg(v.a+v.b)+" %<br><b>Réel : "+sg(tot)+" %</b> (CM = "+fmt(c2,4)+")");
}});

/* partage selon un ratio */
VIS.ratio=h=>mountVis(h,{ctl:[{k:"a",l:"Part a",min:1,max:9,v:2},{k:"b",l:"Part b",min:1,max:9,v:3},{k:"T",l:"Total",min:100,max:1000,step:50,v:500}],draw:v=>{
  const n=v.a+v.b, w=Math.min(40,300/n), X=(320-w*n)/2; let o="";
  for(let i=0;i<n;i++){ o+=S.r(X+i*w,30,w-2,40,i<v.a?"sa":"sh")+(w>=22?S.t(X+i*w+w/2-1,55,fmt(v.T/n,1),"stm","middle",w>=30?12:10):""); }
  o+=S.t(X+v.a*w/2,22,v.a+" parts","sta","middle",12)+S.t(X+v.a*w+v.b*w/2,22,v.b+" parts","stb","middle",12);
  o+=S.t(160,92,"1 part = "+fmt(v.T,0)+" ÷ "+n+" = "+fmt(v.T/n,2),"stm","middle",12);
  return S.svg(320,104,o)+cap("Premier : <b>"+fmt(v.T*v.a/n,2)+"</b> · Second : <b>"+fmt(v.T*v.b/n,2)+"</b>");
}});

/* fractions : dénominateur commun */
VIS.frac=h=>mountVis(h,{ctl:[{k:"n1",l:"Numérateur 1",min:1,max:7,v:2},{k:"d1",l:"Dénominateur 1",min:2,max:8,v:3},{k:"n2",l:"Numérateur 2",min:1,max:7,v:3},{k:"d2",l:"Dénominateur 2",min:2,max:8,v:4}],draw:v=>{
  const d1=v.d1,d2=v.d2,n1=Math.min(v.n1,d1),n2=Math.min(v.n2,d2),L=lcm(d1,d2),k1=L/d1,k2=L/d2,N=n1*k1+n2*k2, g=gcd(N,L), X=10,W=300; let o="";
  const bar=(y,cells,filled,fc,label)=>{ const cw=W/cells; let s=S.r(X,y,W,24,"sn")+S.r(X,y,filled*cw,24,fc); for(let i=1;i<cells;i++) s+=S.l(X+i*cw,y,X+i*cw,y+24,"sl"); return S.t(X,y-4,label,"stm","start",11)+s; };
  o+=bar(18,d1,n1,"ff-a",n1+"/"+d1)+bar(66,d2,n2,"ff-h",n2+"/"+d2);
  o+=bar(116,L,n1*k1,"ff-a","même dénominateur "+L+" : "+n1*k1+"/"+L)+bar(160,L,n2*k2,"ff-h",n2*k2+"/"+L);
  return S.svg(320,192,o)+cap(tex("{"+n1+"~"+d1+"} + {"+n2+"~"+d2+"} = {"+(n1*k1)+" + "+(n2*k2)+"~"+L+"} = {"+N+"~"+L+"}"+(g>1?" = {"+N/g+"~"+L/g+"}":"")));
}});

/* puissances : même base */
VIS.pow=h=>mountVis(h,{ctl:[{k:"m",l:"Exposant m",min:1,max:8,v:3},{k:"n",l:"Exposant n",min:1,max:8,v:2}],draw:v=>{
  const m=v.m,n=v.n,w=Math.min(26,300/(m+n+1.5)),X=10; let o="";
  const box=(x,y,c)=>S.r(x,y,w-3,w-3,c)+(w>=16?S.t(x+(w-3)/2,y+w*.68,"a","stb","middle",Math.min(14,w*.6)):"");
  for(let i=0;i<m;i++) o+=box(X+i*w,24,"sa");
  o+=S.t(X+m*w+w*.35,24+w*.68,"×","stb","middle",16);
  for(let i=0;i<n;i++) o+=box(X+m*w+w*.8+i*w,24,"sh");
  o+=S.t(X,18,"m fois a  ×  n fois a","stm","start",11);
  for(let i=0;i<m+n;i++) o+=box(X+i*w,24+w+30,i<m?"sa":"sh");
  o+=S.t(X,24+w+24,"en tout : m + n fois a","stm","start",11);
  return S.svg(320,24+2*w+44,o)+cap(tex("a^"+m+" × a^"+n+" = a^"+(m+n))+"<br>"+tex("2^"+m+" × 2^"+n+" = 2^"+(m+n)+" = "+nf(Math.pow(2,m+n))));
}});

/* identités remarquables */
VIS.ident=(h,mode)=>{
  const sum=mode!=="diff";
  mountVis(h,{ctl:sum?[{k:"a",l:"Côté a",min:2,max:9,v:6},{k:"b",l:"Côté b",min:1,max:8,v:3}]:[{k:"a",l:"Grand côté a",min:3,max:9,v:7},{k:"b",l:"Petit côté b",min:1,max:8,v:3}],draw:v=>{
    let a=v.a,b=v.b; let o="";
    if(sum){
      const s=Math.min(250/(a+b),30), x0=(320-(a+b)*s)/2, y0=22;
      o+=S.r(x0,y0,a*s,a*s,"sa")+S.r(x0+a*s,y0+a*s,b*s,b*s,"sh")+S.r(x0+a*s,y0,b*s,a*s,"sg")+S.r(x0,y0+a*s,a*s,b*s,"sg");
      o+=S.t(x0+a*s/2,y0-6,"a","sta","middle",13)+S.t(x0+a*s+b*s/2,y0-6,"b","stb","middle",13);
      o+=S.t(x0+a*s/2,y0+a*s/2+5,"a² = "+a*a,"stb","middle",13)+S.t(x0+a*s+b*s/2,y0+a*s+b*s/2+4,"b² = "+b*b,"stb","middle",b*s>24?12:10);
      o+=S.t(x0+a*s+b*s/2,y0+a*s/2+4,"ab = "+a*b,"stb","middle",b*s>30?12:10)+S.t(x0+a*s/2,y0+a*s+b*s/2+4,"ab = "+a*b,"stb","middle",12);
      return S.svg(320,y0+(a+b)*s+10,o)+cap(tex("("+a+" + "+b+")^2 = "+a*a+" + "+2*a*b+" + "+b*b+" = "+(a+b)*(a+b)));
    }
    b=Math.min(b,a-1);
    const s=Math.min(300/(2*a+b+2),150/a), X1=8, Y=18, X2=X1+a*s+2*s;
    o+=S.r(X1,Y+b*s,a*s,(a-b)*s,"sa")+S.r(X1,Y,(a-b)*s,b*s,"sg")+S.r(X1+(a-b)*s,Y,b*s,b*s,"sb");
    o+=S.t(X1+a*s/2,Y-5,"a² − b² : on retire b²","stm","middle",11);
    o+=S.r(X2,Y+b*s,a*s,(a-b)*s,"sa")+S.r(X2+a*s,Y+b*s,b*s,(a-b)*s,"sg");
    o+=S.t(X2+(a+b)*s/2,Y+b*s-5,"on recolle : (a + b) × (a − b)","stm","middle",11);
    return S.svg(320,Y+a*s+14,o)+cap(tex(a+"^2 − "+b+"^2 = "+(a*a-b*b)+" = ("+a+" − "+b+")("+a+" + "+b+") = "+(a-b)+" × "+(a+b)));
  }});
};

/* second degré */
VIS.quad=h=>mountVis(h,{ctl:[{k:"a",l:"a",min:-3,max:3,v:1},{k:"b",l:"b",min:-6,max:6,v:-5},{k:"c",l:"c",min:-8,max:8,v:6}],draw:v=>{
  const a=v.a||1,b=v.b,c=v.c, X=x=>160+x*24, Y=y=>110-y*8; let o="";
  for(let i=-6;i<=6;i++) o+=S.l(X(i),8,X(i),212,"sl").replace('class="sl"','class="sl" opacity=".25"');
  o+=S.l(8,Y(0),312,Y(0),"sk")+S.l(X(0),8,X(0),212,"sk");
  let seg=[],segs=[];
  for(let x=-6;x<=6.001;x+=.1){ const y=a*x*x+b*x+c; if(Math.abs(y)<=13){seg.push(X(x).toFixed(1)+","+Y(y).toFixed(1));} else if(seg.length){segs.push(seg);seg=[];} }
  if(seg.length) segs.push(seg);
  segs.forEach(sg=>{ o+='<polyline points="'+sg.join(" ")+'" fill="none" stroke="var(--accent)" stroke-width="2.5"/>'; });
  const D=b*b-4*a*c; let msg=tex("Δ = "+b+"^2 − 4 × "+a+" × "+c+" = "+D)+" · ";
  if(D>0){ const r1=(-b-Math.sqrt(D))/(2*a), r2=(-b+Math.sqrt(D))/(2*a); [r1,r2].forEach(r=>{ if(Math.abs(r)<=6.2) o+=S.c(X(r),Y(0),5,"sd")+S.t(X(r),Y(0)+(r<0?-9:18),"x = "+fmt(r,2),"sta","middle",11); }); msg+="<b>2 solutions</b> : "+fmt(r1,2)+" et "+fmt(r2,2); }
  else if(D===0){ const r=-b/(2*a); o+=S.c(X(r),Y(0),5,"sd"); msg+="<b>1 solution</b> : "+fmt(r,2); }
  else msg+="<b>aucune solution réelle</b> (la courbe ne coupe pas l'axe)";
  return S.svg(320,220,o)+cap(msg);
}});

/* vitesse moyenne aller-retour */
VIS.speedavg=h=>mountVis(h,{ctl:[{k:"v1",l:"Vitesse à l'aller",min:20,max:120,step:5,v:60,u:" km/h"},{k:"v2",l:"Vitesse au retour",min:20,max:120,step:5,v:40,u:" km/h"}],draw:v=>{
  const D=120,t1=D/v.v1,t2=D/v.v2,T=t1+t2,va=2*D/T,ar=(v.v1+v.v2)/2,s=300/T,X=10; let o="";
  o+=S.t(X,14,"Temps : aller "+fmt(t1,2)+" h + retour "+fmt(t2,2)+" h (120 km chacun)","stm","start",11);
  o+=S.r(X,20,t1*s,28,"sa")+S.r(X+t1*s,20,t2*s,28,"sh")+S.t(X+t1*s/2,39,"aller","stb","middle",12)+S.t(X+t1*s+t2*s/2,39,"retour","stb","middle",12);
  const sv=300/Math.max(v.v1,v.v2,ar);
  o+=S.t(X,72,"Moyenne arithmétique (fausse) : "+fmt(ar,1),"stm","start",11)+S.r(X,78,ar*sv,16,"sb");
  o+=S.t(X,116,"Vitesse moyenne réelle : "+fmt(va,1),"stm","start",11)+S.r(X,122,va*sv,16,"sg");
  return S.svg(320,148,o)+cap(tex("{2 × "+v.v1+" × "+v.v2+"~"+v.v1+" + "+v.v2+"} = ")+"<b>"+fmt(va,1)+" km/h</b>, plus petit que "+fmt(ar,1)+" : on passe plus de temps à la vitesse lente.");
}});

/* croisement de deux mobiles */
VIS.meet=h=>mountVis(h,{ctl:[{k:"d",l:"Distance A–B",min:100,max:500,step:50,v:300,u:" km"},{k:"v1",l:"Vitesse de A",min:40,max:120,step:10,v:70,u:" km/h"},{k:"v2",l:"Vitesse de B",min:40,max:120,step:10,v:80,u:" km/h"},{k:"p",l:"Avancement",min:0,max:150,step:5,v:40,u:" %"}],draw:v=>{
  const T=v.d/(v.v1+v.v2), t=T*v.p/100, xa=v.v1*t, xb=v.d-v.v2*t, sc=260/v.d, X=30, Y=70; let o="";
  const px=x=>X+Math.max(-.08*v.d,Math.min(1.08*v.d,x))*sc;
  o+=S.l(X,Y,X+v.d*sc,Y,"sk")+S.t(X,Y+26,"A","stb","middle",13)+S.t(X+v.d*sc,Y+26,"B","stb","middle",13);
  o+=S.l(px(v.v1*T),Y-34,px(v.v1*T),Y+14,"sl").replace('class="sl"','class="sl" stroke-dasharray="4 3"')+S.t(px(v.v1*T),Y-40,"rencontre","stm","middle",11);
  o+=S.c(px(xa),Y,9,"sd")+S.t(px(xa),Y-16,"A","sta","middle",12);
  o+='<circle cx="'+px(xb).toFixed(1)+'" cy="'+Y+'" r="9" fill="var(--hl)" stroke="var(--hl-line)" stroke-width="2"/>'+S.t(px(xb),Y-16,"B","stb","middle",12);
  return S.svg(320,100,o)+cap("t = "+fmt(t,2)+" h · "+tex("T = {"+v.d+"~"+v.v1+" + "+v.v2+"} = ")+"<b>"+fmt(T,2)+" h</b>, à "+fmt(v.v1*T,1)+" km de A");
}});

/* travail à deux */
VIS.work=h=>mountVis(h,{ctl:[{k:"a",l:"A seul",min:2,max:12,v:6,u:" h"},{k:"b",l:"B seul",min:2,max:12,v:3,u:" h"}],draw:v=>{
  const T=v.a*v.b/(v.a+v.b), s=280/Math.max(v.a,v.b), X=10; let o="";
  o+=S.t(X,14,"A seul : "+v.a+" h","stm","start",12)+S.r(X,20,v.a*s,22,"sa");
  o+=S.t(X,66,"B seul : "+v.b+" h","stm","start",12)+S.r(X,72,v.b*s,22,"sh");
  o+=S.t(X,118,"Ensemble : "+fmt(T,2)+" h","stm","start",12)+S.r(X,124,T*s,22,"sg");
  return S.svg(320,156,o)+cap(tex("{1~"+v.a+"} + {1~"+v.b+"} = {"+(v.a+v.b)+"~"+(v.a*v.b)+"}")+" par heure → "+tex("T = {"+v.a+" × "+v.b+"~"+(v.a+v.b)+"} = ")+"<b>"+fmt(T,2)+" h</b>");
}});

/* triangle = moitié d'un parallélogramme */
VIS.tri=h=>mountVis(h,{ctl:[{k:"b",l:"Base",min:4,max:14,v:10},{k:"h",l:"Hauteur",min:2,max:10,v:6},{k:"k",l:"Position du sommet",min:-6,max:6,v:3}],draw:v=>{
  const b=v.b,hh=v.h,k=v.k, minX=Math.min(0,k), maxX=Math.max(b,b+k), s=Math.min(290/(maxX-minX),170/hh), X=15-minX*s, Y=hh*s+12;
  const P=(x,y)=>[X+x*s,Y-y*s];
  let o=S.p([P(0,0),P(b,0),P(b+k,hh),P(k,hh)],"sh")+S.p([P(0,0),P(b,0),P(k,hh)],"sa");
  o+=S.l(...P(k,hh),...P(k,0),"sl").replace('class="sl"','class="sl" stroke-dasharray="4 3"')+S.l(...P(b,0),...P(k,hh),"sl").replace('class="sl"','class="sl" stroke-dasharray="2 3"');
  o+=S.t(P(b/2,0)[0],Y+14,"base "+b,"stb","middle",12)+S.t(P(k,hh/2)[0]+14,P(k,hh/2)[1],"h = "+hh,"stm","start",12);
  return S.svg(320,Y+22,o)+cap("Parallélogramme : "+b+" × "+hh+" = "+b*hh+" · <b>triangle = "+b*hh/2+"</b> (la moitié)");
}});

/* Pythagore : le schéma à curseurs, puis les 6 triangles à connaître */
const pythVis=(h,o)=>{ mountVis(h,o); if(window.CR) h.insertAdjacentHTML("beforeend",'<h3 style="margin:18px 0 10px">Les triangles à connaître</h3>'+CR.triAll()); };
VIS.pyth=h=>pythVis(h,{ctl:[{k:"a",l:"Côté a",min:2,max:9,v:3},{k:"b",l:"Côté b",min:2,max:9,v:4}],draw:v=>{
  const a=v.a,b=v.b, minX=-b,maxX=a+b,minY=-a,maxY=a+b, s=Math.min(290/(maxX-minX),200/(maxY-minY));
  const P=(x,y)=>[15+(x-minX)*s,8+(maxY-y)*s]; let o="";
  o+=S.p([P(0,0),P(a,0),P(a,-a),P(0,-a)],"sa")+S.p([P(0,0),P(0,b),P(-b,b),P(-b,0)],"sh")+S.p([P(a,0),P(a+b,a),P(b,a+b),P(0,b)],"sg")+S.p([P(0,0),P(a,0),P(0,b)],"sn");
  o+=S.t(...[P(a/2,-a/2)[0],P(a/2,-a/2)[1]+4],"a² = "+a*a,"stb","middle",12)+S.t(P(-b/2,b/2)[0],P(-b/2,b/2)[1]+4,"b² = "+b*b,"stb","middle",12)+S.t(P((a+b)/2,(a+b)/2)[0],P((a+b)/2,(a+b)/2)[1]+4,"c² = "+(a*a+b*b),"stb","middle",12);
  const c=Math.sqrt(a*a+b*b);
  return S.svg(320,Math.ceil(8+(maxY-minY)*s+8),o)+cap(tex(a+"^2 + "+b+"^2 = "+(a*a+b*b)+" = c^2")+" → c = "+(Number.isInteger(c)?"<b>"+c+"</b>":"√"+(a*a+b*b)+" ≈ <b>"+fmt(c,2)+"</b>"));
}});

/* Thalès */
VIS.thales=h=>mountVis(h,{ctl:[{k:"k",l:"Rapport k",min:.2,max:.9,step:.1,v:.4,fmt:x=>fmt(x,1)}],draw:v=>{
  const k=v.k, A=[160,16],B=[32,186],C=[290,186], M=[A[0]+k*(B[0]-A[0]),A[1]+k*(B[1]-A[1])], N=[A[0]+k*(C[0]-A[0]),A[1]+k*(C[1]-A[1])]; let o="";
  o+=S.p([A,B,C],"sn")+S.p([A,M,N],"sa")+S.l(...M,...N,"sk");
  o+=S.t(A[0],10,"A","stb","middle",13)+S.t(B[0]-8,B[1]+4,"B","stb","end",13)+S.t(C[0]+8,C[1]+4,"C","stb","start",13)+S.t(M[0]-8,M[1]+4,"M","sta","end",13)+S.t(N[0]+8,N[1]+4,"N","sta","start",13);
  return S.svg(320,200,o)+cap("AB = 9, AC = 10, BC = 12 · AM = "+fmt(9*k,1)+" · AN = "+fmt(10*k,1)+" · MN = "+fmt(12*k,1)+"<br>"+tex("{AM~AB} = {AN~AC} = {MN~BC} = "+fmt(k,1)));
}});

/* aire du cercle */
VIS.circle=h=>mountVis(h,{ctl:[{k:"n",l:"Nombre de secteurs",min:4,max:40,step:2,v:8}],draw:v=>{
  const n=v.n, r=50, th=2*Math.PI/n, w=r*Math.sin(th/2), hg=r*Math.cos(th/2), cx=160, cy=62; let o="";
  for(let i=0;i<n;i++){ const a0=i*th-Math.PI/2,a1=(i+1)*th-Math.PI/2;
    o+='<path d="M'+cx+","+cy+" L"+(cx+r*Math.cos(a0)).toFixed(1)+","+(cy+r*Math.sin(a0)).toFixed(1)+" A"+r+","+r+" 0 0 1 "+(cx+r*Math.cos(a1)).toFixed(1)+","+(cy+r*Math.sin(a1)).toFixed(1)+' Z" class="'+(i%2?"sh":"sa")+'" stroke-width="1"/>'; }
  const Y0=150, total=(n+1)*w, x0=(320-total)/2+w;
  for(let i=0;i<n;i++){ const xi=x0+i*w, up=i%2===0; const cls=up?"sa":"sh";
    o+= up ? '<path d="M'+xi.toFixed(1)+","+(Y0+hg).toFixed(1)+" L"+(xi-w).toFixed(1)+","+Y0+" A"+r+","+r+" 0 0 1 "+(xi+w).toFixed(1)+","+Y0+' Z" class="'+cls+'" stroke-width="1"/>'
                : '<path d="M'+xi.toFixed(1)+","+Y0+" L"+(xi-w).toFixed(1)+","+(Y0+hg).toFixed(1)+" A"+r+","+r+" 0 0 0 "+(xi+w).toFixed(1)+","+(Y0+hg).toFixed(1)+' Z" class="'+cls+'" stroke-width="1"/>'; }
  o+=S.t(160,138,"on range les secteurs tête-bêche","stm","middle",12);
  o+=S.t(160,Y0+hg+18,"largeur ≈ π r (demi-périmètre) · hauteur = r","stb","middle",12);
  return S.svg(320,Y0+hg+28,o)+cap(n+" secteurs → presque un rectangle π r × r, donc <b>aire = π r²</b>");
}});


/* ---------- Schémas ajoutés : géométrie et figures ---------- */
const AR=(x1,y1,x2,y2,c)=>{ const a=Math.atan2(y2-y1,x2-x1), L=7; return S.l(x1,y1,x2,y2,c||"sk")+S.p([[x2,y2],[x2-L*Math.cos(a-.4),y2-L*Math.sin(a-.4)],[x2-L*Math.cos(a+.4),y2-L*Math.sin(a+.4)]],"sd"); };
const DASH=s=>s.replace('class="sl"','class="sl" stroke-dasharray="4 3"');
/* rectangle et carré : on compte les carrés unité */
VIS.rect=h=>mountVis(h,{ctl:[{k:"L",l:"Longueur L",min:1,max:12,v:8},{k:"l",l:"Largeur l",min:1,max:8,v:5}],draw:v=>{
  const L=v.L,l=v.l, s=Math.min(250/L,170/l), x0=(320-L*s)/2+18, y0=14; let o="";
  for(let i=0;i<L;i++) for(let j=0;j<l;j++) o+=S.r(x0+i*s,y0+j*s,s,s,(i+j)%2?"sa":"sn");
  o+=S.r(x0,y0,L*s,l*s,"sk");
  if(L===l) o+=DASH(S.l(x0,y0,x0+L*s,y0+l*s,"sl"));
  o+=S.t(160,y0+l*s+16,"L = "+L,"stb","middle",12)+S.t(x0-6,y0+l*s/2+4,"l = "+l,"stb","end",12);
  return S.svg(320,y0+l*s+24,o)+cap("Aire : "+L+" × "+l+" = <b>"+L*l+"</b> carrés · Périmètre : 2 × ("+L+" + "+l+") = <b>"+2*(L+l)+"</b>"+(L===l?"<br>Carré : diagonale = "+L+"√2 ≈ <b>"+fmt(L*Math.SQRT2,2)+"</b>":""));
}});
/* triangle équilatéral : la hauteur coupe en deux triangles rectangles */
VIS.equi=h=>mountVis(h,{ctl:[{k:"a",l:"Côté a",min:2,max:12,v:6}],draw:v=>{
  const a=v.a, B=[60,205],C=[260,205],A=[160,205-200*Math.sqrt(3)/2],H=[160,205]; let o="";
  o+=S.p([A,B,H],"sh")+S.p([A,H,C],"sa")+DASH(S.l(...A,...H,"sl"))+S.r(160,195,10,10,"sl");
  o+=S.t(98,112,"a = "+a,"stb","end",13)+S.t(110,222,"a/2 = "+fmt(a/2,1),"stm","middle",12)+S.t(166,150,"h","sta","start",14);
  return S.svg(320,230,o)+cap("Pythagore dans la moitié : h² = a² − (a/2)² = "+fmt(a*a,1)+" − "+fmt(a*a/4,2)+" = "+fmt(3*a*a/4,2)+"<br>h = a√3/2 ≈ <b>"+fmt(a*Math.sqrt(3)/2,2)+"</b> · aire = a²√3/4 ≈ <b>"+fmt(a*a*Math.sqrt(3)/4,2)+"</b>");
}});
/* trapèze, losange, parallélogramme : on se ramène à un rectangle */
VIS.quads=h=>mountVis(h,{ctl:[{k:"f",l:"Figure",min:1,max:3,v:1,fmt:x=>["","trapèze","losange","parallélogramme"][x]}],draw:v=>{
  let o="", c="";
  if(v.f===1){ const s=17,y=170,t=y-4*s; o+=S.p([[10,y],[180,y],[146,t],[44,t]],"sa")+S.p([[180,y],[282,y],[316,t],[146,t]],"sh");
    o+=S.t(95,y+16,"B = 10","stb","middle",12)+S.t(95,t-6,"b = 6","stb","middle",12)+S.t(231,y+16,"b","stm","middle",12)+S.t(231,t-6,"B","stm","middle",12)+DASH(S.l(44,t,44,y,"sl"))+S.t(48,y-30,"h = 4","sta","start",12);
    c="Le trapèze et sa copie retournée forment un parallélogramme de base B + b = 16 et de hauteur 4.<br>Aire du trapèze = la moitié : (10 + 6) × 4 ÷ 2 = <b>32</b>"; }
  else if(v.f===2){ const s=24,x=64,y=14,W=8*s,H=6*s, T=[x+W/2,y],R=[x+W,y+H/2],Bo=[x+W/2,y+H],Le=[x,y+H/2];
    o+=DASH(S.r(x,y,W,H,"sl"))+S.p([T,R,Bo,Le],"sa")+S.l(...Le,...R,"sk")+S.l(...T,...Bo,"sk");
    o+=S.t(x+W/2,y+H+16,"D = 8","stb","middle",12)+S.t(x+W+6,y+H/2+4,"d = 6","stb","start",12);
    c="Le losange occupe exactement la moitié du rectangle D × d qui l'entoure (les 4 coins blancs = les 4 triangles du losange).<br>Aire = 8 × 6 ÷ 2 = <b>24</b> · côté = √(4² + 3²) = 5"; }
  else { const s=26,y=160,t=y-4*s, x=30; o+=S.p([[x+2*s,t],[x+2*s,y],[x,y]],"sh")+S.p([[x+2*s,y],[x+8*s,y],[x+10*s,t],[x+2*s,t]],"sa");
    o+=DASH(S.p([[x+10*s,t],[x+10*s,y],[x+8*s,y]],"sl"))+AR(x+s,t-10,x+9*s,t-10,"sk");
    o+=S.t(x+5*s,y+16,"base b = 8","stb","middle",12)+S.t(x+2*s+6,y-60,"h = 4","sta","start",12);
    c="On coupe le triangle de gauche et on le glisse à droite : on obtient un rectangle 8 × 4.<br>Aire = b × h = <b>32</b> (la hauteur, pas le côté penché)"; }
  return S.svg(320,190,o).replace('viewBox="0 0 320 190"','viewBox="0 -14 320 204"')+cap(c);
}});
/* polygone : découpage en n − 2 triangles */
VIS.poly=h=>mountVis(h,{ctl:[{k:"n",l:"Nombre de côtés n",min:3,max:10,v:6}],draw:v=>{
  const n=v.n, R=88, cx=160, cy=100, P=[...Array(n).keys()].map(i=>[cx+R*Math.cos(-Math.PI/2+2*Math.PI*i/n),cy+R*Math.sin(-Math.PI/2+2*Math.PI*i/n)]); let o="";
  for(let i=1;i<n-1;i++) o+=S.p([P[0],P[i],P[i+1]],i%2?"sa":"sh");
  o+=S.p(P,"sk")+S.c(...P[0],4,"sd");
  const Sm=(n-2)*180; return S.svg(320,200,o)+cap("Depuis un sommet : <b>"+(n-2)+"</b> triangles de 180°<br>Somme des angles = ("+n+" − 2) × 180 = <b>"+Sm+"°</b> · polygone régulier : chaque angle = "+fmt(Sm/n,1)+"°");
}});
/* patrons : cube et cylindre */
VIS.net=h=>mountVis(h,{ctl:[{k:"f",l:"Solide",min:1,max:2,v:1,fmt:x=>["","cube","cylindre"][x]},{k:"a",l:"Arête a ou rayon r",min:1,max:5,v:3}],draw:v=>{
  const a=v.a; let o="";
  if(v.f===1){ const s=40, x=80, y=10, Q=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]]; Q.forEach((q,i)=>o+=S.r(x+q[0]*s,y+q[1]*s,s,s,i===2?"sh":"sa"));
    o+=S.t(x+1.5*s,y+3*s+16,"6 faces carrées de côté "+a,"stb","middle",12);
    return S.svg(320,y+3*s+24,o)+cap("Aire totale = 6 × a² = 6 × "+a*a+" = <b>"+6*a*a+"</b>"); }
  const hh=5, W=Math.min(210,2*Math.PI*a*14), k=W/(2*Math.PI*a), H=hh*k, r=a*k, x=(320-W)/2, y=r*2+10; o+=S.r(x,y,W,H,"sa")+S.c(x+W/2,y-r-2,r,"sh")+S.c(x+W/2,y+H+r+2,r,"sh");
  o+=S.t(x+W/2,y+H/2+4,"2πr × h","stb","middle",13)+S.t(x-6,y+H/2+4,"h = 5","stm","end",12);
  return S.svg(320,y+H+2*r+8,o)+cap("Le tour déroulé est un rectangle : largeur = périmètre du cercle 2πr, hauteur h<br>Latérale = 2π × "+a+" × 5 = <b>"+10*a+"π</b> · totale (+ 2 disques) = "+10*a+"π + "+2*a*a+"π = <b>"+(10*a+2*a*a)+"π</b>");
}});
/* unités : 1 m² = 100 dm², 1 m³ = 1 000 dm³ */
VIS.units=h=>mountVis(h,{ctl:[{k:"f",l:"Voir",min:1,max:2,v:1,fmt:x=>["","surface","volume"][x]}],draw:v=>{
  const s=15, x=v.f===1?85:70, y=v.f===1?10:40; let o="";
  if(v.f===2) for(let k=9;k>=1;k--) o+=S.r(x+k*5,y-k*3.5,10*s,10*s,"sn");
  for(let i=0;i<10;i++) for(let j=0;j<10;j++) o+=S.r(x+i*s,y+j*s,s,s,(i+j)%2?"sa":"sn");
  o+=S.r(x,y,10*s,10*s,"sk")+S.t(x+5*s,y+10*s+16,"1 m = 10 dm","stb","middle",12);
  return S.svg(320,y+10*s+24,o)+cap(v.f===1?"Un carré de 1 m de côté contient 10 × 10 = <b>100</b> carrés de 1 dm : 1 m² = 100 dm²":"10 couches de 100 petits cubes : 10 × 10 × 10 = <b>1 000</b> dm³ = 1 000 L dans 1 m³");
}});
/* train qui traverse un pont */
VIS.train=h=>mountVis(h,{ctl:[{k:"L",l:"Longueur du train",min:100,max:400,step:50,v:200,u:" m"},{k:"P",l:"Longueur du pont",min:200,max:800,step:100,v:400,u:" m"}],draw:v=>{
  const L=v.L,P=v.P, s=290/(P+2*L), X=x=>15+(x+L)*s; let o="";
  o+=S.r(X(0),118,P*s,10,"sn")+S.t(X(P/2),142,"pont "+P+" m","stm","middle",12);
  o+=S.r(X(-L),92,L*s,22,"sh")+S.t(X(-L/2),84,"début","stm","middle",11)+S.r(X(P),92,L*s,22,"sa")+S.t(X(P+L/2),84,"fin","stm","middle",11);
  o+=AR(X(0),170,X(P+L),170,"sk")+S.t(X((P+L)/2),188,"l'avant parcourt "+P+" + "+L+" = "+(P+L)+" m","stb","middle",12);
  return S.svg(320,196,o)+cap("Fini quand l'ARRIÈRE quitte le pont · à 20 m/s : "+(P+L)+" ÷ 20 = <b>"+fmt((P+L)/20,1)+" s</b>");
}});
/* valeur absolue sur une droite graduée */
VIS.absv=h=>mountVis(h,{ctl:[{k:"c",l:"Centre c",min:-4,max:4,v:2},{k:"a",l:"Distance a",min:0,max:6,v:5}],draw:v=>{
  const c=v.c,a=v.a, X=x=>160+x*14, y=80; let o=S.l(X(-11),y,X(11),y,"sk");
  for(let i=-10;i<=10;i++) o+=S.l(X(i),y-4,X(i),y+4,"sl")+(i%5===0?S.t(X(i),y+20,String(i).replace("-","−"),"stm","middle",11):"");
  o+=S.c(X(c),y,5,"sh")+S.t(X(c),y-34,"c = "+c,"stb","middle",12);
  if(a>0){ o+=AR(X(c),y-14,X(c+a),y-14,"sl")+AR(X(c),y-14,X(c-a),y-14,"sl")+S.c(X(c+a),y,6,"sd")+S.c(X(c-a),y,6,"sd"); }
  return S.svg(320,110,o)+cap(a?"|x − "+c+"| = "+a+" : deux points à "+a+" de "+c+" → <b>x = "+(c+a)+"</b> ou <b>x = "+String(c-a).replace("-","−")+"</b>":"Distance 0 : une seule solution, x = "+c);
}});
/* trois ensembles */
VIS.venn3=h=>mountVis(h,{ctl:[{k:"t",l:"Dans les trois",min:0,max:3,v:2}],draw:v=>{
  const t=v.t, R=62, A=[125,78],B=[195,78],C=[160,138]; let o=S.c(...A,R,"sa")+S.c(...B,R,"sh")+S.c(...C,R,"sg");
  o=o.replace(/class="(sa|sh|sg)"/g,'class="$1" fill-opacity=".45"');
  const z=(x,y,n)=>S.t(x,y,String(n),"stb","middle",14);
  o+=z(95,62,11+t)+z(225,62,7+t)+z(160,178,3+t)+z(160,58,5-t)+z(128,122,4-t)+z(192,122,3-t)+z(160,100,t);
  o+=S.t(70,22,"A = 20","stm","middle",12)+S.t(250,22,"B = 15","stm","middle",12)+S.t(160,214,"C = 10","stm","middle",12);
  return S.svg(320,222,o)+cap("A∩B = 5, A∩C = 4, B∩C = 3 · on remplit du centre vers l'extérieur<br>Total = 20 + 15 + 10 − 5 − 4 − 3 + "+t+" = <b>"+(33+t)+"</b>");
}});
/* syllogisme : cercles emboîtés */
VIS.syl=h=>mountVis(h,{ctl:[{k:"f",l:"Cas",min:1,max:2,v:1,fmt:x=>["","tous… tous","tous… certains (piège)"][x]}],draw:v=>{
  let o="";
  if(v.f===1){ o+=S.c(160,100,90,"sn")+S.c(160,112,60,"sh")+S.c(160,124,30,"sa"); o+=S.t(160,26,"C : animaux","stb","middle",12)+S.t(160,66,"B : mammifères","stb","middle",12)+S.t(160,128,"A : chats","stb","middle",12);
    return S.svg(320,200,o)+cap("A dans B, B dans C → A est forcément dans C : <b>conclusion certaine</b>"); }
  o+=S.c(130,100,70,"sh")+S.c(232,100,55,"sg")+S.c(95,100,28,"sa");
  o=o.replace(/class="(sh|sg)"/g,'class="$1" fill-opacity=".5"');
  o+=S.t(150,40,"B","stb","middle",14)+S.t(262,58,"C","stb","middle",14)+S.t(95,104,"A","stb","middle",14);
  return S.svg(320,200,o)+cap("Tous les A sont B, certains B sont C : ici A est hors de C. Un seul dessin contraire suffit → <b>rien de certain</b>");
}});
/* nombre de termes : les piquets */
VIS.fence=h=>mountVis(h,{ctl:[{k:"a",l:"Premier terme",min:1,max:9,v:5},{k:"p",l:"Pas",min:1,max:5,v:3},{k:"k",l:"Nombre de sauts",min:1,max:9,v:8}],draw:v=>{
  const a=v.a,p=v.p,k=v.k, s=280/k, y=70; let o=S.l(20,y,20+k*s,y,"sl");
  for(let i=0;i<=k;i++){ o+=S.r(20+i*s-3,y-26,6,26,"sa")+S.t(20+i*s,y+18,String(a+i*p),"stb","middle",k>7?10:12); if(i<k) o+=S.t(20+(i+.5)*s,y-32,"+"+p,"stm","middle",10); }
  const b=a+k*p; return S.svg(320,96,o)+cap("("+b+" − "+a+") ÷ "+p+" = "+k+" sauts, mais <b>"+(k+1)+" termes</b> : un saut relie déjà 2 piquets");
}});
const VMAP={"geo-rect":"rect","geo-equi":"equi","geo-quad":"quads","geo-poly":"poly","geo-aire3d":"net","geo-unit":"units","vit-train":"train","eq-abs":"absv","log-ens3":"venn3","log-syl":"syl","suite-nb":"fence"};
FICHES.forEach(f=>{ if(!f.v&&VMAP[f.id]) f.v=VMAP[f.id]; });


/* ---------- Schémas, lot 2 ---------- */
/* (x + y)² − (x − y)² = 4xy : le moulin à 4 rectangles */
VIS.astuce=h=>mountVis(h,{ctl:[{k:"x",l:"x",min:2,max:9,v:5},{k:"y",l:"y",min:1,max:8,v:3}],draw:v=>{
  const x=v.x, y=Math.min(v.y,v.x-1)||1, s=200/(x+y), X=60, Y=8, R=(a,b,w,hh,c)=>S.r(X+a*s,Y+b*s,w*s,hh*s,c); let o="";
  o+=R(0,0,x,y,"sa")+R(x,0,y,x,"sa")+R(y,x,x,y,"sa")+R(0,y,y,x,"sa")+R(y,y,x-y,x-y,"sh")+S.r(X,Y,(x+y)*s,(x+y)*s,"sk");
  o+=S.t(X+x*s/2,Y+y*s/2+4,"x × y","stb","middle",11)+S.t(X+(y+(x-y)/2)*s,Y+(y+(x-y)/2)*s+4,"(x − y)²","stb","middle",11);
  o+=S.t(X+(x+y)*s/2,Y+(x+y)*s+16,"côté x + y = "+(x+y),"stm","middle",12);
  return S.svg(320,Y+(x+y)*s+24,o)+cap("Grand carré = 4 rectangles x × y + petit carré (x − y)²<br>("+(x+y)+")² − ("+(x-y)+")² = "+(x+y)**2+" − "+(x-y)**2+" = <b>"+4*x*y+"</b> = 4 × "+x+" × "+y);
}});
/* avant / après : taux d'évolution et valeur de départ */
VIS.pctbar=h=>mountVis(h,{ctl:[{k:"a",l:"Prix avant",min:40,max:200,step:10,v:80,u:" €"},{k:"t",l:"Évolution",min:-50,max:100,step:5,v:25,u:" %"}],draw:v=>{
  const a=v.a, t=v.t, b=a*(1+t/100), M=Math.max(a,b), s=190/M; let o="";
  o+=S.t(8,34,"avant","stm","start",12)+S.r(60,20,a*s,22,"sn")+S.t(60+a*s+6,36,fmt(a,2)+" €","stb","start",12);
  o+=S.t(8,84,"après","stm","start",12)+S.r(60,70,b*s,22,"sa")+S.t(60+b*s+6,86,fmt(b,2)+" €","stb","start",12);
  if(t) o+=S.r(60+Math.min(a,b)*s,70,Math.abs(b-a)*s,22,"sh")+S.t(60+(a+b)/2*s,110,(t>0?"+ ":"− ")+fmt(Math.abs(b-a),2)+" €","stb","middle",12);
  return S.svg(320,120,o)+cap("Taux = écart ÷ AVANT = "+fmt(b-a,2)+" ÷ "+a+" = <b>"+(t>0?"+":"")+t+" %</b> · CM = "+fmt(1+t/100,2)+"<br>Retrouver avant : "+fmt(b,2)+" ÷ "+fmt(1+t/100,2)+" = <b>"+a+" €</b>"+(t>0?" (et pas "+fmt(b*(1-t/100),2)+" €)":""));
}});
/* x % de y % : une part dans une part */
VIS.pctpct=h=>mountVis(h,{ctl:[{k:"y",l:"Groupe (y %)",min:10,max:90,step:10,v:40},{k:"x",l:"Dans ce groupe (x %)",min:10,max:90,step:10,v:30}],draw:v=>{
  const W=280, y=v.y, x=v.x; let o=S.r(20,20,W,30,"sn")+S.r(20,20,W*y/100,30,"sa")+S.r(20,20,W*y/100*x/100,30,"sh");
  o+=S.t(20+W/2,72,"tout le lycée = 100 %","stm","middle",11)+S.t(20+W*y/200,40,y+" %","stb","middle",11);
  return S.svg(320,82,o)+cap(x+" % de "+y+" % = "+x+" × "+y+" ÷ 100 = <b>"+x*y/100+" %</b> du total");
}});
/* produit en croix */
VIS.croix=h=>mountVis(h,{ctl:[{k:"n",l:"Nombre de cahiers voulu",min:1,max:12,v:7}],draw:v=>{
  const n=v.n; let o="";
  const B=(x,y,t,c)=>S.r(x,y,100,40,c||"sn")+S.t(x+50,y+25,t,"stb","middle",13);
  o+=S.t(100,14,"cahiers","stm","middle",12)+S.t(220,14,"prix","stm","middle",12)+B(50,22,"3")+B(170,22,"7,50 €")+B(50,80,String(n),"sa")+B(170,80,"?","sh");
  o+=S.l(150,42,170,100,"sk")+S.l(150,100,170,42,"sl");
  return S.svg(320,130,o)+cap("On multiplie en croix : "+n+" × 7,50 = "+fmt(n*7.5,2)+", puis on divise par 3 → <b>"+fmt(n*2.5,2)+" €</b>");
}});
/* moyenne : les barres au-dessus comblent les trous */
VIS.moyb=h=>mountVis(h,{ctl:[{k:"a",l:"Note 1",min:0,max:20,v:12},{k:"b",l:"Note 2",min:0,max:20,v:15},{k:"c",l:"Note 3",min:0,max:20,v:9}],draw:v=>{
  const N=[v.a,v.b,v.c], m=(N[0]+N[1]+N[2])/3, H=8, base=180; let o="";
  N.forEach((n,i)=>{ const x=50+i*85; o+=S.r(x,base-n*H,60,n*H,"sa")+S.t(x+30,base+16,String(n),"stb","middle",13); if(n>m) o+=S.r(x,base-n*H,60,(n-m)*H,"sh"); });
  o+=DASH(S.l(40,base-m*H,300,base-m*H,"sl"))+S.t(300,base-m*H-6,"moyenne "+fmt(m,2),"stb","end",12);
  return S.svg(320,200,o)+cap("Total "+(N[0]+N[1]+N[2])+" ÷ 3 = <b>"+fmt(m,2)+"</b> · ce qui dépasse (foncé) remplit exactement les trous");
}});
/* vitesse : le triangle d / v × t */
VIS.vtri=h=>mountVis(h,{ctl:[{k:"f",l:"Je cherche",min:1,max:3,v:1,fmt:x=>["","la distance d","la vitesse v","le temps t"][x]}],draw:v=>{
  const f=v.f; let o=S.p([[160,10],[60,170],[260,170]],"sn")+S.l(95,110,225,110,"sk")+S.l(160,110,160,170,"sk");
  const z=(x,y,t,on)=>S.t(x,y,t,on?"sta":"stb","middle",on?30:24);
  o+=z(160,90,"d",f===1)+z(118,152,"v",f===2)+z(202,152,"t",f===3);
  const c=["","Cache d : il reste v × t → d = 80 × 2,25 = <b>180 km</b>","Cache v : il reste d sur t → v = 180 ÷ 2,25 = <b>80 km/h</b>","Cache t : il reste d sur v → t = 180 ÷ 80 = <b>2,25 h</b> (2 h 15)"][f];
  return S.svg(320,180,o)+cap(c);
}});
/* suite arithmétique : l'escalier et les paires */
VIS.stairs=h=>mountVis(h,{ctl:[{k:"u",l:"Premier",min:1,max:9,v:5},{k:"r",l:"On ajoute",min:1,max:5,v:3},{k:"n",l:"Nombre de termes",min:3,max:10,v:6}],draw:v=>{
  const T=[...Array(v.n).keys()].map(i=>v.u+i*v.r), M=T[T.length-1], w=270/v.n, H=150/M; let o="";
  T.forEach((t,i)=>{ const p=Math.min(i,v.n-1-i); o+=S.r(25+i*w,170-t*H,w-4,t*H,p%2?"sh":"sa")+S.t(25+i*w+(w-4)/2,186,String(t),"stb","middle",11); });
  const S2=v.n*(T[0]+M)/2; return S.svg(320,194,o)+cap("Les paires de même couleur (1er + dernier, 2e + avant-dernier…) valent toutes "+(T[0]+M)+"<br>Somme = "+v.n+" × ("+T[0]+" + "+M+") ÷ 2 = <b>"+fmt(S2,1)+"</b>");
}});
/* suite géométrique : chaque barre multiplie la précédente */
VIS.geob=h=>mountVis(h,{ctl:[{k:"u",l:"Départ",min:1,max:5,v:1},{k:"q",l:"Multiplié par",min:2,max:3,v:2},{k:"n",l:"Nombre de pas",min:1,max:6,v:5}],draw:v=>{
  const T=[...Array(v.n+1).keys()].map(i=>v.u*v.q**i), M=T[T.length-1], w=270/T.length, H=150/M; let o="";
  T.forEach((t,i)=>{ o+=S.r(25+i*w,170-t*H,w-6,Math.max(1,t*H),i===T.length-1?"sh":"sa")+S.t(25+i*w+(w-6)/2,186,String(t),"stb","middle",11); });
  return S.svg(320,194,o)+cap("À chaque pas : × "+v.q+" · après "+v.n+" pas : "+v.u+" × "+v.q+"<sup>"+v.n+"</sup> = <b>"+M+"</b>");
}});
/* principe multiplicatif : l'arbre */
VIS.tree=h=>mountVis(h,{ctl:[{k:"a",l:"Entrées",min:2,max:3,v:3},{k:"b",l:"Plats",min:2,max:4,v:4}],draw:v=>{
  const a=v.a,b=v.b, L=a*b; let o=S.c(20,100,6,"sd");
  for(let i=0;i<a;i++){ const y1=(i+.5)*200/a; o+=S.l(20,100,120,y1,"sl")+S.c(120,y1,6,"sa");
    for(let j=0;j<b;j++){ const k=i*b+j, y2=(k+.5)*200/L; o+=S.l(120,y1,260,y2,"sl")+S.c(260,y2,4,"sh"); } }
  o+=S.t(120,198,"entrées","stm","middle",11)+S.t(280,198,"menus","stm","middle",11);
  return S.svg(320,205,o)+cap("Chaque entrée se divise en "+b+" plats : "+a+" × "+b+" = <b>"+L+"</b> menus (compte les points au bout)");
}});
/* intérêts simples ou composés, année par année */
VIS.intb=h=>mountVis(h,{ctl:[{k:"t",l:"Taux",min:5,max:20,step:5,v:10,u:" %"},{k:"n",l:"Années",min:1,max:10,v:5}],draw:v=>{
  const t=v.t/100, n=v.n, Sm=k=>1000*(1+t*k), Co=k=>1000*(1+t)**k, M=Co(n), w=270/(n+1), H=150/M; let o="";
  for(let k=0;k<=n;k++){ const x=25+k*w; o+=S.r(x,170-Co(k)*H,(w-4)/2,Co(k)*H,"sh")+S.r(x+(w-4)/2,170-Sm(k)*H,(w-4)/2,Sm(k)*H,"sa"); }
  o+=S.t(25,188,"année 0","stm","start",11)+S.t(295,188,"année "+n,"stm","end",11);
  return S.svg(320,196,o)+cap("Clair = simples : "+fmt(Sm(n),0)+" € · foncé = composés : <b>"+fmt(Co(n),0)+" €</b><br>Les composés gagnent aussi sur les gains déjà faits, donc l'écart grandit");
}});
/* division euclidienne : les paquets */
VIS.pack=h=>mountVis(h,{ctl:[{k:"a",l:"Nombre",min:7,max:60,v:38},{k:"b",l:"Taille d’un paquet",min:2,max:9,v:7}],draw:v=>{
  const a=v.a,b=v.b,q=Math.floor(a/b),r=a%b, sz=Math.min(26,290/b); let o="";
  for(let i=0;i<a;i++){ const row=Math.floor(i/b), col=i%b; o+=S.c(20+col*sz+sz/2,14+row*sz,sz*.36,row<q?"sa":"sh"); }
  const H=14+(q+1)*sz; return S.svg(320,H,o)+cap(a+" = "+b+" × <b>"+q+"</b> + <b>"+r+"</b> · "+q+" paquets complets (clair), reste "+r+" (foncé), toujours moins que "+b);
}});
/* si A alors B : contraposée et réciproque */
VIS.impl=h=>mountVis(h,{ctl:[{k:"f",l:"Cas",min:1,max:3,v:1,fmt:x=>["","si A alors B","contraposée","réciproque (piège)"][x]}],draw:v=>{
  let o=S.c(160,100,90,"sg")+S.c(140,105,42,"sa"); o=o.replace('class="sg"','class="sg" fill-opacity=".4"');
  o+=S.t(160,24,"B : route mouillée","stb","middle",12)+S.t(140,96,"A : il","stb","middle",11)+S.t(140,110,"pleut","stb","middle",11);
  const P=[null,[140,130],[290,100],[215,150]][v.f]; o+=S.c(P[0],P[1],7,"sd");
  const c=["","Un point dans A est forcément dans B : il pleut → route mouillée ✓","Un point hors de B est forcément hors de A : route sèche → il ne pleut pas ✓","Un point dans B peut être hors de A : route mouillée, mais peut-être un arrosage ✗"][v.f];
  return S.svg(320,200,o)+cap(c);
}});
const VMAP2={"id-astuce":"astuce","pct-taux":"pctbar","pct-reverse":"pctbar","pct-pct":"pctpct","prop-croix":"croix","moy-ar":"moyb","vit-base":"vtri","suite-arith":"stairs","suite-geo":"geob","den-mult":"tree","int-simple":"intb","ar-euclid":"pack","log-impl":"impl"};
FICHES.forEach(f=>{ if(!f.v&&VMAP2[f.id]) f.v=VMAP2[f.id]; });

/* combinaisons : arêtes d'un graphe complet */
VIS.comb=h=>mountVis(h,{ctl:[{k:"n",l:"Nombre de personnes",min:3,max:10,v:5}],draw:v=>{
  const n=v.n, cx=160, cy=105, R=85; let o="";
  const P=i=>[cx+R*Math.sin(2*Math.PI*i/n),cy-R*Math.cos(2*Math.PI*i/n)];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ const a=P(i),b=P(j); o+=S.l(a[0],a[1],b[0],b[1],"sl").replace('class="sl"','class="sl" stroke="var(--accent)" opacity=".55"'); }
  for(let i=0;i<n;i++){ const p=P(i); o+=S.c(p[0],p[1],8,"sd"); }
  return S.svg(320,210,o)+cap(n+" personnes : chaque trait = une poignée de main<br>"+tex("C("+n+", 2) = {"+n+" × "+(n-1)+"~2} = ")+"<b>"+n*(n-1)/2+"</b>");
}});

/* au moins un 6 */
VIS.proba=h=>mountVis(h,{ctl:[{k:"n",l:"Nombre de lancers",min:1,max:12,v:2}],draw:v=>{
  let o=""; const X=18,W=24,Hh=130,Y=150;
  o+=S.l(X-4,Y,X+12*W,Y,"sk");
  for(let k=1;k<=12;k++){ const p=1-Math.pow(5/6,k), hh=p*Hh, sel=k===v.n; o+=S.r(X+(k-1)*W+2,Y-hh,W-6,hh,sel?"sg":"sa")+S.t(X+(k-1)*W+W/2-1,Y+14,String(k),sel?"stb":"stm","middle",11); if(sel) o+=S.t(X+(k-1)*W+W/2-1,Y-hh-6,fmt(p*100,0)+" %","stb","middle",12); }
  o+=S.t(160,178,"nombre de lancers","stm","middle",11);
  const p=1-Math.pow(5/6,v.n);
  return S.svg(320,184,o)+cap(tex("1 − ({5~6})^"+v.n+" = ")+"<b>"+fmt(p*100,1)+" %</b> de chances d'obtenir au moins un 6");
}});

/* Venn */
VIS.venn=h=>mountVis(h,{ctl:[{k:"A",l:"|A|",min:1,max:40,v:30},{k:"B",l:"|B|",min:1,max:40,v:20},{k:"I",l:"|A ∩ B|",min:0,max:40,v:8}],draw:v=>{
  const A=v.A,B=v.B,I=Math.min(v.I,A,B); let o="";
  o+='<circle cx="125" cy="85" r="68" fill="var(--accent-soft)" fill-opacity=".8" stroke="var(--accent)" stroke-width="2"/><circle cx="195" cy="85" r="68" fill="var(--hl-soft)" stroke="var(--hl-line)" stroke-width="2"/>';
  o+=S.t(92,92,String(A-I),"stb","middle",20)+S.t(160,92,String(I),"stb","middle",20)+S.t(228,92,String(B-I),"stb","middle",20);
  o+=S.t(92,38,"A","sta","middle",14)+S.t(228,38,"B","stb","middle",14);
  return S.svg(320,170,o)+cap(tex("|A ∪ B| = "+A+" + "+B+" − "+I+" = ")+"<b>"+(A+B-I)+"</b>");
}});

/* somme de Gauss */
VIS.gauss=h=>mountVis(h,{ctl:[{k:"n",l:"n",min:1,max:12,v:6}],draw:v=>{
  const n=v.n, cs=Math.min(26,300/(n+1),200/n), X=(320-cs*(n+1))/2, Y=14; let o="";
  for(let r=0;r<n;r++)for(let c=0;c<=n;c++){ o+=S.r(X+c*cs,Y+(n-1-r)*cs,cs,cs,c<=r?"sa":"sh"); }
  o+=S.t(160,Y+n*cs+16,n+" lignes × "+(n+1)+" colonnes = "+n*(n+1)+" cases","stm","middle",12);
  return S.svg(320,Y+n*cs+24,o)+cap("Bleu + jaune = rectangle. Le bleu seul est la moitié :<br>"+tex("1 + 2 + … + "+n+" = {"+n+" × "+(n+1)+"~2} = ")+"<b>"+n*(n+1)/2+"</b>");
}});

/* somme des impairs */
VIS.odd=h=>mountVis(h,{ctl:[{k:"n",l:"n",min:1,max:10,v:5}],draw:v=>{
  const n=v.n, cs=Math.min(28,280/n), X=(320-cs*n)/2, Y=8; let o="";
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){ const k=Math.max(i,j)+1; o+=S.r(X+j*cs,Y+i*cs,cs,cs,k%2?"sa":"sh"); if(i===j&&cs>=18) o+=S.t(X+j*cs+cs/2,Y+i*cs+cs*.65,String(2*k-1),"stb","middle",Math.min(12,cs*.45)); }
  return S.svg(320,Y+n*cs+8,o)+cap("Chaque équerre ajoute un nombre impair :<br>"+tex("1 + 3 + … + "+(2*n-1)+" = "+n+"^2 = ")+"<b>"+n*n+"</b>");
}});

/* horloge */
VIS.clock=h=>mountVis(h,{ctl:[{k:"h",l:"Heures",min:1,max:12,v:3},{k:"m",l:"Minutes",min:0,max:59,v:40}],draw:v=>{
  const cx=110,cy=105,R=92, am=v.m*6, ah=(v.h%12)*30+v.m*.5; let o="";
  const pt=(a,l)=>[cx+l*Math.sin(a*Math.PI/180),cy-l*Math.cos(a*Math.PI/180)];
  o+=S.c(cx,cy,R,"sn");
  for(let i=0;i<12;i++){ const p=pt(i*30,R-2),q=pt(i*30,R-10); o+=S.l(p[0],p[1],q[0],q[1],"sk"); }
  [[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>{ const p=pt(a,R-22); o+=S.t(p[0],p[1]+5,String(n),"stb","middle",14); });
  const diff=((am-ah)%360+360)%360, start=diff>180?am:ah, sweep=diff>180?360-diff:diff, p0=pt(start,34), p1=pt(start+sweep,34);
  o+='<path d="M'+cx+","+cy+" L"+p0[0].toFixed(1)+","+p0[1].toFixed(1)+" A34,34 0 0 1 "+p1[0].toFixed(1)+","+p1[1].toFixed(1)+' Z" class="sh"/>';
  const ph=pt(ah,54),pm=pt(am,78);
  o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+ph[0].toFixed(1)+'" y2="'+ph[1].toFixed(1)+'" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><line x1="'+cx+'" y1="'+cy+'" x2="'+pm[0].toFixed(1)+'" y2="'+pm[1].toFixed(1)+'" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>'+S.c(cx,cy,4,"sd");
  const d=Math.abs(30*v.h-5.5*v.m), g=d>180?360-d:d;
  o+=S.t(228,92,"heures : "+fmt(ah,1)+"°","stm","start",12)+S.t(228,112,"minutes : "+fmt(am,1)+"°","stm","start",12);
  return S.svg(340,210,o)+cap(tex("|30 × "+v.h+" − 5,5 × "+v.m+"| = "+fmt(d,1))+"° → angle géométrique : <b>"+fmt(g,1)+"°</b>");
}});

/* testeur de divisibilité */
VIS.divtest=h=>{
  const id="dt"+(++_uid);
  h.innerHTML='<div class="vis"><div class="sl-lab"><label for="'+id+'">Teste un nombre :</label><input class="vin" id="'+id+'" inputmode="numeric" maxlength="9" value="7128" autocomplete="off"></div><div class="vout"></div></div>';
  const out=$(".vout",h), inp=$("input",h);
  const run=()=>{
    const s=inp.value.replace(/\D/g,"").slice(0,9); if(!s){out.innerHTML='<p class="muted">Tape un nombre.</p>';return;}
    const n=Number(s), ds=s.split("").map(Number), sum=ds.reduce((a,b)=>a+b,0), last=k=>Number(s.slice(-k));
    let alt=0; ds.slice().reverse().forEach((d,i)=>{alt+=i%2?-d:d;});
    let x=n, steps=[]; while(x>=100){ const a=Math.floor(x/10), b=x%10; steps.push(a+" − "+2*b+" = "+(a-2*b)); x=Math.abs(a-2*b); }
    const rows=[
      [2,n%2===0,"chiffre des unités : "+s.slice(-1)],
      [3,n%3===0,"somme des chiffres : "+ds.join(" + ")+" = "+sum],
      [4,n%4===0,"2 derniers chiffres : "+s.slice(-2)+" ("+(last(2)%4===0?"":"pas ")+"multiple de 4)"],
      [5,n%5===0,"finit par "+s.slice(-1)],
      [6,n%6===0,"divisible par 2 : "+(n%2===0?"oui":"non")+" ; par 3 : "+(n%3===0?"oui":"non")],
      [7,n%7===0,(steps.length?steps.join(" → ")+" → ":"")+x+(x%7===0?" (multiple de 7)":" (pas multiple de 7)")],
      [8,n%8===0,"3 derniers chiffres : "+s.slice(-3)+" ("+(last(3)%8===0?"":"pas ")+"multiple de 8)"],
      [9,n%9===0,"somme des chiffres : "+sum+(sum%9===0?" (multiple de 9)":" (pas multiple de 9)")],
      [10,n%10===0,"finit par "+s.slice(-1)],
      [11,n%11===0,"alternée : "+alt+(alt%11===0?" (0 ou multiple de 11)":" (pas multiple de 11)")]
    ];
    out.innerHTML='<table class="tbl"><thead><tr><th>Par</th><th></th><th>Pourquoi</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><b>'+r[0]+'</b></td><td class="'+(r[1]?"yes":"no")+'">'+(r[1]?"oui":"non")+'</td><td class="small">'+esc(r[2])+"</td></tr>").join("")+"</tbody></table>";
  };
  inp.addEventListener("input",run); run();
};

/* PGCD / PPCM */
VIS.pgcd=h=>{
  const ia="pa"+(++_uid), ib="pb"+_uid;
  h.innerHTML='<div class="vis"><div class="vctl"><div class="sl-lab"><label for="'+ia+'">Nombre a</label><input class="vin" id="'+ia+'" inputmode="numeric" maxlength="4" value="12"></div><div class="sl-lab"><label for="'+ib+'">Nombre b</label><input class="vin" id="'+ib+'" inputmode="numeric" maxlength="4" value="18"></div></div><div class="vout"></div></div>';
  const out=$(".vout",h), A=$("#"+ia,h), B=$("#"+ib,h);
  const run=()=>{
    const a=Math.max(2,parseInt(A.value,10)||0), b=Math.max(2,parseInt(B.value,10)||0);
    if(!(a>=2&&b>=2)){out.innerHTML='<p class="muted">Tape deux nombres à partir de 2.</p>';return;}
    const fa=factorize(a), fb=factorize(b), ps=[...new Set([...Object.keys(fa),...Object.keys(fb)].map(Number))].sort((x,y)=>x-y);
    let g=1,l=1; const rows=ps.map(p=>{ const ea=fa[p]||0, eb=fb[p]||0; g*=Math.pow(p,Math.min(ea,eb)); l*=Math.pow(p,Math.max(ea,eb)); return '<tr><td><b>'+p+'</b></td><td>'+ea+'</td><td>'+eb+'</td><td class="yes">'+Math.min(ea,eb)+'</td><td class="no">'+Math.max(ea,eb)+"</td></tr>"; });
    out.innerHTML='<table class="tbl"><thead><tr><th>Facteur</th><th>dans '+a+'</th><th>dans '+b+'</th><th>min</th><th>max</th></tr></thead><tbody>'+rows.join("")+'</tbody></table>'+cap("<b>PGCD = "+g+"</b> (les min) · <b>PPCM = "+l+"</b> (les max)<br>"+tex(g+" × "+l+" = "+g*l+" = "+a+" × "+b+" = "+a*b));
  };
  h.addEventListener("input",run); run();
};

/* dernier chiffre */
VIS.lastdigit=h=>{
  const ib="ld"+(++_uid), ie="le"+_uid;
  h.innerHTML='<div class="vis"><div class="vctl"><div class="sl-lab"><label for="'+ib+'">Base</label><select class="vin" id="'+ib+'">'+[2,3,4,7,8,9].map(b=>'<option value="'+b+'"'+(b===7?" selected":"")+">"+b+"</option>").join("")+'</select></div><div class="sl-lab"><label for="'+ie+'">Exposant</label><input class="vin" id="'+ie+'" inputmode="numeric" maxlength="6" value="2027"></div></div><div class="vout"></div></div>';
  const out=$(".vout",h), SB=$("#"+ib,h), IE=$("#"+ie,h);
  const run=()=>{
    const b=+SB.value, e=Math.max(1,parseInt(IE.value,10)||1);
    const cyc=[]; let r=b%10; do{cyc.push(r); r=(r*b)%10;}while(r!==cyc[0]&&cyc.length<8);
    const L=cyc.length, pos=((e-1)%L)+1, ans=cyc[pos-1];
    out.innerHTML='<p>Cycle des derniers chiffres de '+tex(b+"^n")+' : '+cyc.map((c,i)=>'<b class="m" style="'+(i===pos-1?"color:var(--accent);text-decoration:underline":"")+'">'+c+"</b>").join(" → ")+' (longueur '+L+')</p>'+cap(tex(e+" = "+L+" × "+Math.floor((e-1)/L)+" + "+pos)+" → élément n° "+pos+" du cycle → "+tex(b+"^"+e)+" finit par <b>"+ans+"</b>");
  };
  h.addEventListener("input",run); h.addEventListener("change",run); run();
};

/* ====== 3D : moteur maison ====== */
const LIVE=new Set(); let _raf=0;
function loop(){ _raf=0; LIVE.forEach(e=>{ if(!e.cv.isConnected){LIVE.delete(e);return;} if(e.cv.offsetParent===null)return; if(!e.drag&&!e.still) e.ry+=0.007; e.draw(); }); if(LIVE.size) _raf=requestAnimationFrame(loop); }
const REDUCE=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDark=()=>{const t=document.documentElement.getAttribute("data-theme");return t==="dark"||(t!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);};
function orient(vs){
  const a=vs[0],b=vs[1],c=vs[2], ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2], wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];
  const nx=uy*wz-uz*wy, ny=uz*wx-ux*wz, nz=ux*wy-uy*wx; let cx=0,cy=0,cz=0;
  for(const q of vs){cx+=q[0];cy+=q[1];cz+=q[2];}
  if(nx*cx+ny*cy+nz*cz<0) vs.reverse();
  return vs;
}
const wrap=(list,c,dx)=>list.map(vs=>({v:orient(vs).map(p=>[p[0]+(dx||0),p[1],p[2]]),c:c||0}));
function mBox(L,H,W){const x=L/2,y=H/2,z=W/2,P=(a,b,c)=>[a*x,b*y,c*z];return [[P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)],[P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1)],[P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1)],[P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1)],[P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1)],[P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1)]];}
function mCyl(r,h,seg){seg=seg||40;const F=[],top=[],bot=[];for(let i=0;i<seg;i++){const a=2*Math.PI*i/seg;top.push([r*Math.cos(a),h/2,r*Math.sin(a)]);bot.push([r*Math.cos(a),-h/2,r*Math.sin(a)]);}F.push(top.slice(),bot.slice());for(let i=0;i<seg;i++){const j=(i+1)%seg;F.push([bot[i],bot[j],top[j],top[i]]);}return F;}
function mCone(r,h,seg){seg=seg||40;const F=[],bot=[],ap=[0,h/2,0];for(let i=0;i<seg;i++){const a=2*Math.PI*i/seg;bot.push([r*Math.cos(a),-h/2,r*Math.sin(a)]);}F.push(bot.slice());for(let i=0;i<seg;i++){F.push([ap,bot[i],bot[(i+1)%seg]]);}return F;}
function mPyr(c,h){const x=c/2,F=[],ap=[0,h/2,0],B=[[-x,-h/2,-x],[x,-h/2,-x],[x,-h/2,x],[-x,-h/2,x]];F.push(B.slice());for(let i=0;i<4;i++)F.push([ap,B[i],B[(i+1)%4]]);return F;}
function mSph(r){const N=12,M=24,F=[],P=(i,j)=>{const th=Math.PI*i/N,ph=2*Math.PI*j/M;return [r*Math.sin(th)*Math.cos(ph),r*Math.cos(th),r*Math.sin(th)*Math.sin(ph)];};for(let i=0;i<N;i++)for(let j=0;j<M;j++){if(i===0)F.push([P(0,j),P(1,j+1),P(1,j)]);else F.push([P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)]);}return F;}
function mGrid(k){const F=[],hh=k/2,G=a=>-hh+a;for(const s of [-1,1])for(let u=0;u<k;u++)for(let v=0;v<k;v++){const u0=G(u),u1=G(u+1),v0=G(v),v1=G(v+1);F.push([[s*hh,u0,v0],[s*hh,u1,v0],[s*hh,u1,v1],[s*hh,u0,v1]]);F.push([[u0,s*hh,v0],[u1,s*hh,v0],[u1,s*hh,v1],[u0,s*hh,v1]]);F.push([[u0,v0,s*hh],[u1,v0,s*hh],[u1,v1,s*hh],[u0,v1,s*hh]]);}return F;}
class Eng{
  constructor(cv,opts){ this.cv=cv; this.ctx=cv.getContext("2d"); this.faces=[]; this.rx=-0.5; this.ry=0.7; this.ext=1; this.drag=null; this.still=REDUCE; this.smooth=false; Object.assign(this,opts||{}); this.bind(); LIVE.add(this); if(!_raf) _raf=requestAnimationFrame(loop); }
  bind(){ const cv=this.cv;
    cv.addEventListener("pointerdown",e=>{ try{cv.setPointerCapture(e.pointerId);}catch(_){} this.drag={x:e.clientX,y:e.clientY}; cv.style.cursor="grabbing"; });
    cv.addEventListener("pointermove",e=>{ if(!this.drag)return; this.ry+=(e.clientX-this.drag.x)*0.012; this.rx=Math.max(-1.45,Math.min(1.45,this.rx+(e.clientY-this.drag.y)*0.012)); this.drag={x:e.clientX,y:e.clientY}; });
    const end=()=>{this.drag=null;cv.style.cursor="grab";}; cv.addEventListener("pointerup",end); cv.addEventListener("pointercancel",end); }
  setFaces(f,ext){ this.faces=f; let m=0; f.forEach(q=>q.v.forEach(p=>{m=Math.max(m,Math.hypot(p[0],p[1],p[2]));})); this.ext=ext||m||1; }
  draw(){
    const cv=this.cv, ctx=this.ctx, dpr=Math.min(2,window.devicePixelRatio||1), w=cv.clientWidth, h=cv.clientHeight; if(!w||!h) return;
    if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){ cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); }
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    const cyv=Math.cos(this.ry),syv=Math.sin(this.ry),cxv=Math.cos(this.rx),sxv=Math.sin(this.rx), sc=0.46*Math.min(w,h)/this.ext, ox=w/2, oy=h/2;
    const dark=isDark(), ink=dark?"232,238,250":"18,32,58", out=[];
    for(const f of this.faces){
      const rv=f.v.map(p=>{ const x=p[0]*cyv+p[2]*syv, z=-p[0]*syv+p[2]*cyv, y=p[1]*cxv-z*sxv, z2=p[1]*sxv+z*cxv; return [x,y,z2]; });
      const a=rv[0],b=rv[1],c=rv[2], nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]), ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]), nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      if(nz<=0) continue;
      const len=Math.hypot(nx,ny,nz)||1, lam=Math.max(0,(nx*-.35+ny*.55+nz*.75)/len/Math.hypot(.35,.55,.75));
      let z=0; rv.forEach(p=>{z+=p[2];}); out.push({rv,z:z/rv.length,lam,c:f.c});
    }
    out.sort((p,q)=>p.z-q.z);
    for(const f of out){
      const L=f.c===1 ? (dark?40+30*f.lam:52+30*f.lam) : (dark?34+34*f.lam:38+38*f.lam);
      const col=f.c===1 ? "hsl(44 92% "+L+"%)" : "hsl(226 78% "+L+"%)";
      ctx.beginPath(); f.rv.forEach((p,i)=>{ const X=ox+p[0]*sc, Y=oy-p[1]*sc; i?ctx.lineTo(X,Y):ctx.moveTo(X,Y); }); ctx.closePath();
      ctx.fillStyle=col; ctx.fill();
      if(this.smooth){ ctx.strokeStyle=col; ctx.lineWidth=.8; ctx.stroke(); } else { ctx.strokeStyle="rgba("+ink+",.38)"; ctx.lineWidth=1; ctx.stroke(); }
    }
  }
}
const SOL={
  pave:{n:"Pavé",p:[["L","Longueur",1,6,.5,4],["l","Largeur",1,6,.5,3],["h","Hauteur",1,6,.5,2]],
    mk:v=>wrap(mBox(v.L,v.h,v.l),0),
    info:v=>tex("V = L × l × h = "+fmt(v.L,1)+" × "+fmt(v.l,1)+" × "+fmt(v.h,1)+" = ")+"<b>"+fmt(v.L*v.l*v.h,1)+"</b>"},
  cyl:{n:"Cylindre",p:[["r","Rayon r",1,4,.5,2],["h","Hauteur h",1,7,.5,4]],
    mk:v=>wrap(mCyl(v.r,v.h),0),
    info:v=>tex("V = πr^2 h = π × "+fmt(v.r,1)+"^2 × "+fmt(v.h,1)+" = ")+"<b>"+fmt(Math.PI*v.r*v.r*v.h,1)+"</b>"},
  cone:{n:"Cône",p:[["r","Rayon r",1,4,.5,2],["h","Hauteur h",1,7,.5,4]],cmp:true,
    mk:(v,c)=>c?[...wrap(mCone(v.r,v.h),0,-1.25*v.r),...wrap(mCyl(v.r,v.h),1,1.25*v.r)]:wrap(mCone(v.r,v.h),0),
    info:(v,c)=>tex("V = {πr^2 h~3} = {π × "+fmt(v.r,1)+"^2 × "+fmt(v.h,1)+"~3} = ")+"<b>"+fmt(Math.PI*v.r*v.r*v.h/3,1)+"</b>"+(c?"<br>Le cylindre jaune vaut "+fmt(Math.PI*v.r*v.r*v.h,1)+" : <b>3 cônes = 1 cylindre</b>.":"")},
  pyr:{n:"Pyramide",p:[["c","Côté de la base",1,6,.5,3],["h","Hauteur h",1,7,.5,4]],cmp:true,
    mk:(v,c)=>c?[...wrap(mPyr(v.c,v.h),0,-.8*v.c-.2),...wrap(mBox(v.c,v.h,v.c),1,.8*v.c+.2)]:wrap(mPyr(v.c,v.h),0),
    info:(v,c)=>tex("V = {c^2 h~3} = {"+fmt(v.c,1)+"^2 × "+fmt(v.h,1)+"~3} = ")+"<b>"+fmt(v.c*v.c*v.h/3,1)+"</b>"+(c?"<br>Le prisme jaune vaut "+fmt(v.c*v.c*v.h,1)+" : <b>3 pyramides = 1 prisme</b>.":"")},
  sph:{n:"Sphère",p:[["r","Rayon r",1,4,.5,2]],smooth:true,
    mk:v=>wrap(mSph(v.r),0),
    info:v=>tex("V = {4~3}πr^3 = {4~3} × π × "+fmt(v.r,1)+"^3 = ")+"<b>"+fmt(4*Math.PI*Math.pow(v.r,3)/3,1)+"</b><br>"+"Le cylindre qui l'enferme vaut "+fmt(2*Math.PI*Math.pow(v.r,3),1)+" : la sphère en fait les <b>2/3</b>."}
};
VIS.solid3d=h=>{
  const uid="s3"+(++_uid), st={k:"cone",v:{},cmp:true};
  h.innerHTML='<div class="vis"><div class="chips" role="group" aria-label="Choisir un solide">'+Object.keys(SOL).map(k=>'<button type="button" class="chip" data-k="'+k+'" aria-pressed="'+(k===st.k)+'">'+SOL[k].n+"</button>").join("")+'</div><canvas class="cv3" aria-label="Solide en 3D, fais-le tourner du doigt"></canvas><p class="small muted" style="text-align:center">Fais tourner le solide avec le doigt.</p><div class="vctl"></div><label class="toggle" for="'+uid+'cmp"><input type="checkbox" id="'+uid+'cmp" checked> Comparer avec le solide de même base et même hauteur</label><p class="vcap"></p></div>';
  const eng=new Eng($("canvas",h)), ctl=$(".vctl",h), capEl=$(".vcap",h), cmpL=$(".toggle",h), cmpI=$("input",cmpL);
  const build=()=>{
    const s=SOL[st.k]; ctl.innerHTML=s.p.map(p=>'<div class="sl-lab"><label for="'+uid+p[0]+'">'+p[1]+' : <b data-o="'+p[0]+'"></b></label><input type="range" id="'+uid+p[0]+'" data-k="'+p[0]+'" min="'+p[2]+'" max="'+p[3]+'" step="'+p[4]+'" value="'+(st.v[p[0]]!==undefined?st.v[p[0]]:p[5])+'"></div>').join("");
    cmpL.hidden=!s.cmp; eng.smooth=!!s.smooth; upd();
  };
  const upd=()=>{
    const s=SOL[st.k]; $$("input[data-k]",ctl).forEach(i=>{ st.v[i.dataset.k]=+i.value; $('[data-o="'+i.dataset.k+'"]',ctl).textContent=fmt(+i.value,1); });
    const c=s.cmp&&cmpI.checked; eng.setFaces(s.mk(st.v,c)); capEl.innerHTML=s.info(st.v,c);
  };
  h.addEventListener("click",e=>{ const b=e.target.closest(".chip[data-k]"); if(!b)return; st.k=b.dataset.k; $$(".chip",h).forEach(x=>x.setAttribute("aria-pressed",String(x===b))); build(); });
  ctl.addEventListener("input",upd); cmpI.addEventListener("change",upd); build();
};
VIS.scale3d=h=>{
  const uid="sc"+(++_uid);
  h.innerHTML='<div class="vis"><canvas class="cv3" aria-label="Cube découpé en petits cubes, fais-le tourner du doigt"></canvas><p class="small muted" style="text-align:center">Fais tourner le cube avec le doigt.</p><div class="vctl"><div class="sl-lab"><label for="'+uid+'">Rapport d\'agrandissement k : <b data-o="k"></b></label><input type="range" id="'+uid+'" min="1" max="5" step="1" value="3"></div></div><p class="vcap"></p></div>';
  const eng=new Eng($("canvas",h),{ext:4.4}), inp=$("input",h), capEl=$(".vcap",h);
  const upd=()=>{ const k=+inp.value; $('[data-o="k"]',h).textContent=k; eng.setFaces(wrap(mGrid(k),0),4.4);
    capEl.innerHTML="Arête de 1 petit cube → <b>"+k+"</b> : longueurs × "+k+" · surface "+tex("6 × "+k+"^2 = "+6*k*k)+" (aires × "+k*k+") · volume "+tex(k+"^3 = ")+"<b>"+k*k*k+" petits cubes</b> (volumes × "+k*k*k+")"; };
  inp.addEventListener("input",upd); upd();
};
function mountVisById(host,spec){ const [name,arg]=spec.split(":"); if(VIS[name]) VIS[name](host,arg); }
/* ====== État et sauvegarde ====== */
const KEY="tm27";
let ST={cards:{},mast:{},days:{},plan:{start:null,done:{},custom:[]},opt:{mode:"flip",size:20,rev:false}};
try{ const r=localStorage.getItem(KEY); if(r){ const o=JSON.parse(r); ST=Object.assign(ST,o); ST.opt=Object.assign({mode:"flip",size:20,rev:false},o.opt||{}); ST.plan=Object.assign({start:null,done:{},custom:[]},o.plan||{}); if(!Array.isArray(ST.plan.custom)) ST.plan.custom=[]; } }catch(e){}
const saveL=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(ST)); }catch(e){} };
const save=()=>{ ST.u=Date.now(); saveL(); if(typeof queueDoc==="function") queueDoc("auto"); }; /* cartes, fiches et parcours : enregistrés aussi dans le compte */
if(!ST.u&&(Object.keys(ST.cards).length||Object.keys(ST.mast).length||ST.plan.start)){ ST.u=1; saveL(); } /* progrès d’avant la synchronisation : à envoyer une première fois */
/* a = la plus récente. Par carte, on garde la dernière réponse ; une carte effacée exprès (rs) ne revient pas. */
function mergeAuto(a,b){
  const o=JSON.parse(JSON.stringify(a)); b=JSON.parse(JSON.stringify(b)); ["cards","mast","days","rs"].forEach(k=>{ o[k]=o[k]||{}; b[k]=b[k]||{}; });
  Object.keys(b.rs).forEach(d=>{ o.rs[d]=Math.max(o.rs[d]||0,b.rs[d]); });
  Object.keys(b.cards).forEach(k=>{ const x=o.cards[k], y=b.cards[k]; if(!x||(y.t||0)>(x.t||0)||((y.t||0)===(x.t||0)&&(y.b||0)>(x.b||0))) o.cards[k]=y; });
  Object.keys(o.cards).forEach(k=>{ const r=o.rs[k.split("#")[0]]; if(r&&(o.cards[k].t||0)<r) delete o.cards[k]; });
  Object.keys(b.mast).forEach(k=>{ if(o.mast[k]===undefined) o.mast[k]=b.mast[k]; }); Object.keys(b.days).forEach(k=>{ o.days[k]=Math.max(o.days[k]||0,b.days[k]); });
  const p=b.plan||{}; o.plan=o.plan||{start:null,done:{},custom:[]}; o.plan.done=Object.assign({},p.done,o.plan.done); if(!o.plan.start) o.plan.start=p.start||null; o.plan.custom=(o.plan.custom||[]).concat((p.custom||[]).filter(x=>!(o.plan.custom||[]).some(y=>y.id===x.id)));
  if(b.welcomed) o.welcomed=true; return o; }
function takeAuto(o){ const opt=ST.opt, [m,push]=reconcile("auto",ST.u?ST:null,o,mergeAuto), ch=m!==ST&&m!==null; if(ch){ ST=Object.assign({cards:{},mast:{},days:{}},m,{opt,plan:Object.assign({start:null,done:{},custom:[]},m.plan||{})}); saveL(); } if(push) queueDoc("auto"); return ch; }
const DAY=864e5, INTV=[0,1,2,4,8,16,32];
const todayKey=()=>{ const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };

/* ====== Fabrique de cartes ====== */
const CATS=["Carrés, cubes, racines","Tables et calcul mental","Fractions et pourcentages","Puissances","Arithmétique","Dénombrement et sommes","Géométrie","Constantes et conversions","Formules (par chapitre)","Réflexes de méthode"];
const C=(q,a,n,o)=>{ const c={q:tex(q),a:tex(a)}; if(n!==undefined&&n!==null) c.n=n; return Object.assign(c,o||{}); };
const R=(q,a,o)=>Object.assign({q:rich(q),a:rich(a)},o||{});
const RN=(q,a,n,o)=>Object.assign(R(q,a),{n},o||{});
const NS=x=>Number.isInteger(x)?nf(x):fmt(x,4);
const rd=x=>Math.round(x*1e6)/1e6;
const isEx=x=>Math.abs(x*100-Math.round(x*100))<1e-9;
const fact=n=>n<2?1:n*fact(n-1);
const comb=(n,k)=>fact(n)/(fact(k)*fact(n-k));
const sg=t=>(t>0?"+":"−")+Math.abs(t);
const fracTex=(n,d)=>{ const g=gcd(Math.abs(n),d); n/=g; d/=g; return d===1?String(n):"{"+n+"~"+d+"}"; };
const BOX=h=>'<div style="font-size:clamp(20px,6vw,30px)">'+h+"</div>";

function buildDecks(){
  const D=[]; const add=(id,cat,t,d,cards,o)=>D.push(Object.assign({id,cat,t,d,cards},o||{}));
  /* --- Carrés, cubes, racines --- */
  add("sq1",CATS[0],"Carrés de 1 à 20","n² pour n de 1 à 20.",range(1,20).map(n=>C(n+"^2",NS(n*n),n*n)));
  const big=[...range(21,30),35,40,45,50,60,70,75,80,90,100];
  add("sq2",CATS[0],"Carrés de 21 à 30 et gros ronds","21² à 30², puis 35, 40, 45, 50, 60, 70, 75, 80, 90, 100.",big.map(n=>C(n+"^2",NS(n*n),n*n)));
  const dec=[0.05,0.1,0.15,0.2,0.25,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.1,1.2,1.3,1.4,1.5,2.5,3.5,4.5];
  add("sqd",CATS[0],"Carrés de décimaux","(0,3)² = 0,09 : la virgule se décale deux fois plus.",dec.map(x=>C("("+fmt(x,2)+")^2",fmt(x*x,4),rd(x*x))));
  add("rt1",CATS[0],"Racines carrées de 1 à 400","√1 à √400 (le pendant des carrés de 1 à 20).",range(1,20).map(n=>C("√"+(n*n),String(n),n)));
  const sfx={6:"√6 = √2 × √3 ≈ 1,414 × 1,732.",8:"√8 = √(4 × 2) = 2√2 ≈ 2 × 1,414.",12:"√12 = √(4 × 3) = 2√3 ≈ 2 × 1,732."};
  add("rt15",CATS[0],"Racines carrées de 1 à 15 (à virgule)","√2 ≈ 1,414 ; √3 ≈ 1,732 ; √5 ≈ 2,236… avec l'encadrement entre deux carrés.",range(1,15).map(n=>{ const v=Math.sqrt(n), a=Math.floor(v+1e-9), b=a+1; if(a*a===n) return C("√"+n,String(a),a,{note:n+" = "+a+"² : racine exacte."}); return C("√"+n,"≈ "+fmt(v,3),rd(v),{tol:0.006,note:a+"² = "+(a*a)+" < "+n+" < "+(b*b)+" = "+b+"², donc √"+n+" est entre "+a+" et "+b+"."+(sfx[n]?" "+sfx[n]:"")+" En réponse saisie, 2 décimales suffisent."}); }));
  add("rt2",CATS[0],"Racines carrées de 441 à 10 000","√441 à √900, puis 1 225, 1 600, 2 025, 2 500, 3 600, 4 900, 5 625, 10 000.",big.map(n=>C("√{"+nf(n*n)+"}",String(n),n)));
  add("rtd",CATS[0],"Racines carrées de décimaux","√0,09 = 0,3 : on ôte deux décimales à l'intérieur, une à l'extérieur.",dec.map(x=>C("√{"+fmt(x*x,4)+"}",fmt(x,2),x)));
  const cb=[...range(1,12),15,20,13,14]; /* 13 et 14 ajoutés à la fin pour garder la progression des cartes 15 et 20 */
  add("cu1",CATS[0],"Cubes","n³ pour n de 1 à 15, puis 20.",cb.map(n=>C(n+"^3",NS(n*n*n),n*n*n)));
  add("cu2",CATS[0],"Racines cubiques","∛ des cubes parfaits.",cb.map(n=>C("∛{"+nf(n*n*n)+"}",String(n),n)));
  /* --- Tables et calcul mental --- */
  const prod=(a,b,o)=>C(a+" × "+b,NS(a*b),a*b,o);
  const t29=[]; for(let a=2;a<=9;a++)for(let b=a;b<=9;b++)t29.push(prod(a,b));
  add("t29",CATS[1],"Tables de 2 à 9","Les 36 produits sans doublon (6×7 = 7×6).",t29);
  const t10=[]; for(let b=10;b<=12;b++)for(let a=2;a<=b;a++)t10.push(prod(a,b));
  add("t1012",CATS[1],"Tables de 10 à 12","Tous les produits où le plus grand facteur vaut 10, 11 ou 12.",t10);
  const t13=[]; [13,14,15].forEach(a=>range(2,12).forEach(b=>t13.push(prod(a,b))));
  add("t1315",CATS[1],"× 13, × 14, × 15","Les tables de 13, 14 et 15 de ×2 à ×12.",t13);
  const t16=[]; [16,17,18,19].forEach(a=>range(2,9).forEach(b=>t16.push(prod(a,b))));
  add("t1619",CATS[1],"× 16 à × 19","Les tables de 16 à 19 de ×2 à ×9.",t16);
  const t25=[]; range(1,16).forEach(b=>t25.push(prod(25,b))); range(1,16).forEach(b=>t25.push(prod(125,b)));
  add("t25",CATS[1],"× 25 et × 125","25 = 100÷4 et 125 = 1000÷8 : des multiplications qui tombent juste.",t25);
  const tr=[[11,[34,47,63,85,92]],[9,[47,38,64,75]],[99,[23,47,36]],[101,[36,57]],[5,[84,66,138]],[50,[46,38]],[15,[24,18,36]],[25,[36,48]],[125,[24,16]],[35,[12,16]],[45,[16,24]]];
  const notes={11:"Écarte les chiffres, mets leur somme au milieu (retenue si > 9).",9:"× 10 puis retire le nombre.",99:"× 100 puis retire le nombre.",101:"Le nombre à 2 chiffres écrit deux fois (36 → 3 636).",5:"÷ 2 puis × 10.",50:"÷ 2 puis × 100.",15:"× 10 puis ajoute la moitié.",25:"÷ 4 puis × 100.",125:"÷ 8 puis × 1 000.",35:"× 30 + × 5.",45:"× 40 + × 5."};
  const astuces=[]; tr.forEach(([m,l])=>l.forEach(b=>astuces.push(C(b+" × "+m,NS(b*m),b*m,{note:notes[m]}))));
  [[19,21],[29,31],[18,22],[37,43],[28,32]].forEach(([a,b])=>astuces.push(C(a+" × "+b,NS(a*b),a*b,{note:"(m − k)(m + k) = m² − k² avec m = "+(a+b)/2+" et k = "+(b-a)/2+"."})));
  add("astuce",CATS[1],"Astuces de multiplication","× 5, × 9, × 11, × 15, × 25, × 50, × 99, × 101, × 125 et (m−k)(m+k).",astuces);
  const dv=[[7,13],[7,15],[8,14],[9,13],[9,14],[12,11],[7,19],[12,12],[8,19],[12,13],[12,14],[13,13],[14,13],[15,13],[14,14],[15,15],[16,16],[17,17],[18,17],[19,19],[14,17],[13,17],[16,15],[18,12]];
  add("div",CATS[1],"Divisions exactes","Retrouve le quotient : (a × b) ÷ b = a.",dv.map(([a,b])=>C(nf(a*b)+" ÷ "+b,String(a),a)));
  /* --- Fractions et pourcentages --- */
  const FR=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[5,6],[1,7],[2,7],[3,7],[4,7],[1,8],[3,8],[5,8],[7,8],[1,9],[2,9],[1,10],[3,10],[7,10],[9,10],[1,11],[1,12],[5,12],[7,12],[11,12],[1,15],[1,16],[1,20],[1,25],[1,40],[1,50],[1,80],[1,100]];
  add("fp",CATS[2],"Fractions → pourcentages","1/8 = 12,5 % ; 1/7 ≈ 14,29 % ; 1/3 ≈ 33,33 %…",FR.map(([n,d])=>{ const p=100*n/d, ex=isEx(p); return C("{"+n+"~"+d+"}",(ex?"":"≈ ")+fmt(p,2)+" %",rd(p),ex?{}:{tol:0.06,note:"Valeur approchée : en réponse saisie, 2 décimales suffisent."}); }));
  /* [identifiant de progression, %, numérateur, dénominateur, raccourci au test, origine si arrondi]. Identifiants 0 à 21 = anciennes positions (20 et 21, soit 1,25 % et 1 %, retirés) : ne pas les réutiliser. */
  const PF=[
   [0,"50",1,2,"divise par 2. 50 % de 378 → 189."],
   [1,"25",1,4,"divise par 4, donc deux fois par 2. 25 % de 268 → 134 → 67."],
   [2,"75",3,4,"divise par 4, puis × 3. 75 % de 480 → 120 × 3 = 360."],
   [22,"≈ 33,33",1,3,"dès que tu lis 33,33 %, divise par 3. 33,33 % de 240 → 80.","1 ÷ 3 = 0,3333… : les 3 ne s’arrêtent jamais, donc on arrondit à 33,33 %."],
   [23,"≈ 66,67",2,3,"divise par 3, puis × 2. 66,67 % de 150 → 50 × 2 = 100.","C’est deux fois 1/3 : 2 ÷ 3 = 0,6666…, arrondi à 66,67 %."],
   [24,"≈ 16,67",1,6,"divise par 6. 16,67 % de 420 → 70.","C’est la moitié de 1/3 : 33,33 ÷ 2 ≈ 16,67 %."],
   [25,"≈ 83,33",5,6,"enlève 1/6 au total. 83,33 % de 360 → 360 − 60 = 300.","C’est le tout moins 1/6 : 100 − 16,67 = 83,33 %."],
   [3,"20",1,5,"divise par 5, ou prends 10 % deux fois. 20 % de 365 → 36,5 × 2 = 73."],
   [4,"40",2,5,"divise par 5, puis × 2. 40 % de 85 → 17 × 2 = 34."],
   [5,"60",3,5,"divise par 5, puis × 3. 60 % de 45 → 9 × 3 = 27."],
   [6,"80",4,5,"enlève 1/5 au total. 80 % de 135 → 135 − 27 = 108. C’est aussi le prix après −20 %."],
   [11,"10",1,10,"décale la virgule d’un rang. 10 % de 470 → 47."],
   [12,"30",3,10,"prends 10 %, puis × 3. 30 % de 250 → 25 × 3 = 75."],
   [13,"70",7,10,"c’est ce qui reste après −30 %. 90 € → 9 × 7 = 63 €."],
   [14,"90",9,10,"c’est ce qui reste après −10 %. 160 € → 160 − 16 = 144 €."],
   [7,"12,5",1,8,"divise par 8, donc trois fois par 2. 12,5 % de 640 → 320 → 160 → 80."],
   [8,"37,5",3,8,"divise par 8, puis × 3. 37,5 % de 640 → 80 × 3 = 240."],
   [9,"62,5",5,8,"divise par 8, puis × 5. 62,5 % de 240 → 30 × 5 = 150."],
   [10,"87,5",7,8,"enlève 1/8 au total. 87,5 % de 320 → 320 − 40 = 280."],
   [16,"5",1,20,"prends la moitié de 10 %. 5 % de 340 → 34 ÷ 2 = 17."],
   [17,"4",1,25,"× 4, puis ÷ 100. 4 % de 350 → 1 400 ÷ 100 = 14."],
   [19,"2",1,50,"× 2, puis ÷ 100. 2 % de 650 → 1 300 ÷ 100 = 13."],
   [18,"2,5",1,40,"divise par 4, puis par 10. 2,5 % de 360 → 90 → 9."],
   [15,"6,25",1,16,"c’est 25 % de 25 %, donc ÷ 4 deux fois. 6,25 % de 480 → 120 → 30."],
   [26,"≈ 14,29",1,7,"pense à 1 jour sur 7. 14,29 % de 210 → 30.","1 ÷ 7 = 0,142857…, arrondi à 14,29 %."],
   [27,"≈ 11,11",1,9,"divise par 9. 11,11 % de 720 → 80.","C’est 1/3 de 1/3 : 33,33 ÷ 3 ≈ 11,11 %."],
   [28,"≈ 8,33",1,12,"pense à 1 mois sur 12. 8,33 % de 600 → 50.","C’est la moitié de 1/6 : 16,67 ÷ 2 ≈ 8,33 %."],
   [29,"≈ 9,09",1,11,"c’est la baisse qui annule +10 % : 100 → 110, puis 110 − 110/11 = 100.","1 ÷ 11 = 0,0909…, arrondi à 9,09 %."],
   [30,"125",5,4,"+25 % = × 5/4. 80 → 100. Pour revenir : × 4/5, donc −20 %."],
   [31,"150",3,2,"+50 % = × 3/2. 60 → 90. Pour revenir : × 2/3, donc −33,33 %."],
   [32,"120",6,5,"+20 % = × 6/5. 150 → 180. Pour revenir : × 5/6, donc −16,67 % et pas −20 %."],
   [33,"112,5",9,8,"+12,5 % = × 9/8. 160 → 180. Pour revenir : × 8/9, donc −11,11 %."],
   [34,"≈ 133,33",4,3,"+33,33 % = × 4/3. 90 → 120. Pour revenir : × 3/4, donc −25 %.","C’est 1 entier plus 1/3 : 3/3 + 1/3 = 4/3."]
  ];
  add("pf",CATS[2],"Pourcentages → fractions","Le sens inverse : 12,5 % = 1/8, 37,5 % = 3/8…",PF.map(([kid,p,n,d,tip,note])=>C(p+" \"%\"","{"+n+"~"+d+"}",null,note?{kid,tip,note}:{kid,tip})),{use:[
    ["Prendre un pourcentage","37,5 % de 640, c’est 3/8 : 640 ÷ 8 = 80, puis 80 × 3 = 240. Rien à poser."],
    ["Augmenter ou baisser","+25 % = × 5/4 et −25 % = × 3/4. 80 augmenté de 25 % : 80 ÷ 4 = 20, puis 20 × 5 = 100."],
    ["Retrouver le prix de départ","Retourne la fraction. 180 € après +20 % (× 6/5) : 180 × 5/6 = 150 €. Le piège : enlever 20 % à 180."],
    ["Reconnaître une part","42 sur 336 : 336 ÷ 42 = 8, donc 1/8, soit 12,5 %."]]});
  const FD=[[1,2],[1,4],[3,4],[1,5],[1,8],[3,8],[5,8],[7,8],[1,16],[3,16],[1,20],[1,25],[1,32],[1,40],[1,50],[1,80],[1,125],[1,200],[1,250],[1,500]];
  add("fd",CATS[2],"Fractions → décimaux","1/8 = 0,125 ; 1/16 = 0,0625 ; 1/125 = 0,008…",FD.map(([n,d])=>C("{"+n+"~"+d+"}",fmt(n/d,5),rd(n/d))));
  const ops=[[1,2,"+",1,3],[1,2,"+",1,4],[1,3,"+",1,4],[1,3,"+",1,6],[1,4,"+",1,6],[1,2,"+",1,5],[1,3,"+",1,5],[1,4,"+",1,5],[2,3,"+",1,4],[3,4,"+",1,6],[1,6,"+",1,8],[1,2,"−",1,3],[3,4,"−",2,3],[1,2,"−",1,5],[5,6,"−",1,2],[2,3,"−",1,4],[7,8,"−",1,2],[1,2,"×",2,3],[3,4,"×",2,5],[2,3,"×",3,4],[3,5,"×",5,6],[4,5,"×",5,8],[1,2,"÷",1,4],[3,4,"÷",3,2],[2,3,"÷",4,9],[5,6,"÷",5,3],[1,3,"÷",2,3]];
  add("fop",CATS[2],"Opérations sur les fractions","Somme, différence, produit, quotient des fractions courantes.",ops.map(([n1,d1,o,n2,d2])=>{ let n,d; if(o==="+"){n=n1*d2+n2*d1;d=d1*d2;} else if(o==="−"){n=n1*d2-n2*d1;d=d1*d2;} else if(o==="×"){n=n1*n2;d=d1*d2;} else {n=n1*d2;d=d1*n2;} return C("{"+n1+"~"+d1+"} "+o+" {"+n2+"~"+d2+"}",fracTex(n,d)); }));
  const pcs=[]; [10,5,15,20,25,30,40,50,60,75].forEach(p=>[80,120,240,360].forEach(b=>pcs.push(RN(p+" % de "+b,String(p*b/100),p*b/100))));
  add("pm",CATS[2],"Pourcentages de tête","10 %, 5 %, 15 %, 20 %, 25 %, 30 %, 40 %, 50 %, 60 %, 75 % de 80, 120, 240, 360.",pcs);
  add("pmg",CATS[2],"Pourcentages de tête (au hasard)","Nouvelles questions à chaque séance. Pas de suivi par carte.",[],{gen:()=>{ const ps=[5,10,15,20,25,30,40,50,60,75,80,90,12.5], bs=[40,60,80,120,160,200,240,300,360,480,500,640,800,1200,2000]; return range(1,30).map(()=>{ const p=ps[Math.floor(Math.random()*ps.length)], b=bs[Math.floor(Math.random()*bs.length)], v=rd(p*b/100); return RN(fmt(p,1)+" % de "+b,fmt(v,3),v); }); }});
  const cm=[5,10,15,20,25,30,40,50,60,75,100,-5,-10,-15,-20,-25,-30,-40,-50,-60,-75,-90];
  add("cm",CATS[2],"Coefficients multiplicateurs","+20 % → × 1,2 ; −30 % → × 0,7.",cm.map(t=>RN(sg(t)+" %",fmt(1+t/100,2),rd(1+t/100),{note:"CM = 1 "+(t>0?"+":"−")+" "+fmt(Math.abs(t)/100,2)})));
  const rc=[]; [10,20,25,30,40,50,60,75,100,200].forEach(t=>{ const m=100*t/(100+t); rc.push(RN("Après +"+t+" %, quelle baisse pour revenir au départ ?",(isEx(m)?"":"≈ ")+"−"+fmt(m,2)+" %",-rd(m),isEx(m)?{}:{tol:0.06})); });
  [10,20,25,30,40,50,60,75,80].forEach(t=>{ const m=100*t/(100-t); rc.push(RN("Après −"+t+" %, quelle hausse pour revenir au départ ?",(isEx(m)?"":"≈ ")+"+"+fmt(m,2)+" %",rd(m),isEx(m)?{}:{tol:0.06})); });
  rc.forEach(c=>c.long=true); 
  add("rec",CATS[2],"Évolutions réciproques","+25 % se compense par −20 % ; −50 % par +100 %…",rc);
  const sc=[[10,10],[20,20],[10,-10],[20,-20],[25,-20],[50,-50],[100,-50],[30,30],[50,50],[-10,-10],[-20,-20],[-50,-50],[10,20],[20,30],[40,-25],[25,25],[-30,-30],[60,-25]];
  add("suc",CATS[2],"Évolutions successives","Multiplie les CM, n'additionne pas les %.",sc.map(([a,b])=>{ const t=((1+a/100)*(1+b/100)-1)*100; return RN(sg(a)+" % puis "+sg(b)+" %",(t>0?"+":t<0?"−":"")+fmt(Math.abs(t),2)+" %",rd(t),{note:"CM = "+fmt(1+a/100,2)+" × "+fmt(1+b/100,2)+" = "+fmt((1+a/100)*(1+b/100),4)}); }));
  /* --- Puissances --- */
  const pw=(b,es)=>es.map(e=>C(b+"^"+e,NS(Math.pow(b,e)),Math.pow(b,e)));
  add("p2",CATS[3],"Puissances de 2","2¹ à 2¹⁵.",pw(2,range(1,15)));
  add("p3",CATS[3],"Puissances de 3","3¹ à 3⁹.",pw(3,range(1,9)));
  add("p47",CATS[3],"Puissances de 4, 5, 6, 7","4¹ à 4⁶, 5¹ à 5⁶, 6¹ à 6⁵, 7¹ à 7⁵.",[...pw(4,range(1,6)),...pw(5,range(1,6)),...pw(6,range(1,5)),...pw(7,range(1,5))]);
  add("p89",CATS[3],"Puissances de 8, 9 et gros cubes","8² à 8⁵, 9² à 9⁵, puis 11³, 11⁴, 12³, 13³, 14³, 15³, 16³.",[...pw(8,range(2,5)),...pw(9,range(2,5)),...pw(11,[3,4]),...pw(12,[3]),...pw(13,[3]),...pw(14,[3]),...pw(15,[3]),...pw(16,[3])]);
  const neg=[[2,-1],[2,-2],[2,-3],[2,-4],[2,-5],[4,-1],[4,-2],[5,-1],[5,-2],[5,-3],[10,-1],[10,-2],[10,-3],[10,-4],[3,-2],[6,-1],[8,-1]];
  const negC=neg.map(([b,e])=>{ const v=rd(Math.pow(b,e)); const ex=Math.abs(v*1e5-Math.round(v*1e5))<1e-6; return C(b+"^"+(e<0?"−"+(-e):e),ex?fmt(v,5):"{1~"+Math.pow(b,-e)+"}",ex?v:null); });
  add("pn",CATS[3],"Exposants négatifs","a⁻ⁿ = 1/aⁿ : 2⁻³ = 0,125 ; 10⁻² = 0,01…",negC);
  const fr=[[4,1,2],[9,1,2],[16,1,2],[25,1,2],[8,1,3],[27,1,3],[64,1,3],[125,1,3],[16,1,4],[81,1,4],[32,1,5],[243,1,5],[8,2,3],[27,2,3],[32,2,5],[1000,2,3],[4,3,2],[9,3,2],[16,3,2],[25,3,2],[16,3,4],[81,3,4]];
  add("pf2",CATS[3],"Exposants fractionnaires","a^(1/2) = √a ; a^(1/3) = ∛a ; a^(p/q) = (a^(1/q))^p.",fr.map(([b,p,q])=>{ const v=rd(Math.pow(b,p/q)); return C(b+"^{{"+p+"~"+q+"}}",NS(v),v); }));
  const pre=[["kilo (k)",3],["méga (M)",6],["giga (G)",9],["téra (T)",12],["hecto (h)",2],["déci (d)",-1],["centi (c)",-2],["milli (m)",-3],["micro (µ)",-6],["nano (n)",-9]];
  add("pre",CATS[3],"Préfixes et puissances de 10","kilo, méga, giga… milli, micro, nano.",pre.map(([nm,e])=>R(nm,"$10^"+(e<0?"−"+(-e):e)+"$")));
  /* --- Arithmétique --- */
  const pl=[51,53,57,59,61,67,71,73,77,79,83,87,89,91,93,97,101,103,107,109,111,113,119,121,127,131,133,137,139,143,149,151,157,161,163,167,169,173,179,181,187,191,193,197,199,209,221,247,253,289,299];
  add("prem",CATS[4],"Premier ou pas ?","Les pièges : 51, 57, 87, 91, 93, 111, 119, 133, 143, 161, 187, 209, 221, 247, 253, 299…",pl.map(n=>({q:rich(n+" est-il premier ?"),a:isPrime(n)?"<b>Oui</b>, premier":"<b>Non</b> : "+tex(factTex(n)),long:true})));
  add("prm2",CATS[4],"Compter les nombres premiers","Combien de nombres premiers sous un seuil.",[R("Les nombres premiers inférieurs à 100","2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97",{long:true}),...[[10,4],[20,8],[30,10],[50,15],[100,25]].map(([s,k])=>RN("Combien de nombres premiers sous "+s+" ?",String(k),k)),R("Seul nombre premier pair","2",{}),R("1 est-il premier ?","Non : un nombre premier a exactement 2 diviseurs, 1 n'en a qu'un.",{long:true})]);
  const fl=[12,18,20,24,28,30,36,40,42,45,48,50,54,56,60,63,64,72,75,80,84,90,96,100,108,112,120,125,128,135,144,150,180,200,210,225,240,256,300,360,400,720,1000];
  add("fct",CATS[4],"Décomposition en facteurs premiers","60 = 2² × 3 × 5.",fl.map(n=>C(String(n),factTex(n))));
  const dl=[12,18,20,24,28,30,36,40,45,48,50,60,72,84,90,96,100,120,144,180];
  const divs=n=>range(1,n).filter(d=>n%d===0);
  const dvc=[]; dl.forEach(n=>{ dvc.push(R("Diviseurs de "+n,divs(n).join(", "),{long:true})); const ff=factorize(n), k=Object.values(ff).reduce((a,e)=>a*(e+1),1); dvc.push(RN("Combien de diviseurs a "+n+" ?",String(k),k,{note:"On ajoute 1 à chaque exposant puis on multiplie : "+Object.values(ff).map(e=>"("+e+"+1)").join(" × ")+" = "+k+"."})); });
  add("dvs",CATS[4],"Diviseurs et nombre de diviseurs","Liste des diviseurs, puis leur nombre.",dvc);
  const pp=[[12,18],[8,12],[15,20],[18,24],[24,36],[16,24],[14,21],[20,30],[28,42],[36,48],[45,60],[30,45],[12,16],[9,15],[40,60],[18,27]];
  const pg=[]; pp.forEach(([a,b])=>{ const g=gcd(a,b); pg.push(RN("PGCD("+a+" ; "+b+")",String(g),g)); pg.push(RN("PPCM("+a+" ; "+b+")",String(a*b/g),a*b/g,{note:a+" × "+b+" = PGCD × PPCM = "+g+" × "+(a*b/g)})); });
  add("pg",CATS[4],"PGCD et PPCM","Facteurs premiers : min des exposants pour le PGCD, max pour le PPCM.",pg);
  const cr=[["2","le dernier chiffre est pair (0, 2, 4, 6, 8)."],["3","la somme des chiffres est un multiple de 3."],["4","les deux derniers chiffres forment un multiple de 4."],["5","le nombre finit par 0 ou 5."],["6","il est divisible par 2 ET par 3."],["7","retire le dernier chiffre, soustrais-en le double au reste, recommence. Ex. 343 : 34 − 6 = 28 ✓."],["8","les trois derniers chiffres forment un multiple de 8."],["9","la somme des chiffres est un multiple de 9."],["10","le nombre finit par 0."],["11","la somme alternée des chiffres (+ − + −…) vaut 0 ou un multiple de 11. Ex. 7 128 : 8 − 2 + 1 − 7 = 0 ✓."],["12","il est divisible par 3 ET par 4."],["15","il est divisible par 3 ET par 5."],["25","il finit par 00, 25, 50 ou 75."]];
  add("crt",CATS[4],"Critères de divisibilité","Savoir répondre « oui ou non » sans diviser.",cr.map(([k,t])=>R("Un nombre est divisible par "+k+" si…",t,{long:true})));
  const ld=[2,3,4,7,8,9].map(b=>{ const cy=[]; let r=b%10; do{cy.push(r); r=(r*b)%10;}while(r!==cy[0]); return R("Derniers chiffres de "+b+"ⁿ (n = 1, 2, 3…)",cy.join(" → ")+" (cycle de "+cy.length+")",{long:true}); });
  ld.push(R("Dernier chiffre de 5ⁿ, 6ⁿ, 0ⁿ, 1ⁿ","Toujours 5, 6, 0, 1 (cycle de 1).",{long:true}),R("Comment trouver le dernier chiffre de aⁿ ?","On prend le reste de n dans la division par la longueur du cycle (si le reste est 0, on prend le dernier élément du cycle).",{long:true}));
  add("lc",CATS[4],"Dernier chiffre d'une puissance","Les cycles à connaître.",ld);
  /* --- Dénombrement et sommes --- */
  add("fa",CATS[5],"Factorielles","0! à 6!",range(0,6).map(n=>C(n+"!",NS(fact(n)),fact(n))));
  const cs=[[4,2],[5,2],[5,3],[6,2],[6,3],[7,2],[7,3],[7,4],[8,2],[8,3],[8,4],[9,2],[9,3],[9,4],[10,2],[10,3],[10,4],[10,5],[12,2],[12,3],[15,2],[20,2]];
  add("co",CATS[5],"Combinaisons C(n, k)","C(n, k) = n! ÷ (k! (n−k)!). Pense à la symétrie C(n, k) = C(n, n−k).",cs.map(([n,k])=>C("C("+n+", "+k+")",NS(comb(n,k)),comb(n,k))));
  const as=[[5,2],[5,3],[6,2],[6,3],[7,2],[7,3],[8,2],[8,3],[10,2],[10,3],[4,4],[9,2]];
  add("ar",CATS[5],"Arrangements A(n, k)","A(n, k) = n! ÷ (n−k)! : l'ordre compte.",as.map(([n,k])=>C("A("+n+", "+k+")",NS(fact(n)/fact(n-k)),fact(n)/fact(n-k))));
  const sm=[];
  [5,6,7,8,9,10,12,15,20,30,50,100].forEach(n=>sm.push(C("1 + 2 + … + "+n,NS(n*(n+1)/2),n*(n+1)/2,{note:"n(n+1)/2 avec n = "+n})));
  [3,4,5,6,7,8,9,10,12].forEach(n=>sm.push(C("1 + 3 + 5 + … (les "+n+" premiers impairs)",NS(n*n),n*n,{note:"La somme des n premiers impairs vaut n²."})));
  [5,6,7,8,10].forEach(n=>sm.push(C("1 + 2 + 4 + … + 2^"+(n-1),NS(Math.pow(2,n)-1),Math.pow(2,n)-1,{note:"Somme géométrique de raison 2 : 2ⁿ − 1 pour n termes (ici n = "+n+")."})));
  [3,4,5,6,7,8,10].forEach(n=>sm.push(C("1² + 2² + … + "+n+"²",NS(n*(n+1)*(2*n+1)/6),n*(n+1)*(2*n+1)/6,{note:"Bonus : n(n+1)(2n+1)/6."})));
  sm.forEach(c=>c.long=true);
  add("sm",CATS[5],"Sommes classiques","Gauss, impairs, puissances de 2, carrés (bonus).",sm);
  /* --- Géométrie --- */
  const py=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[6,8,10],[9,12,15],[12,16,20],[15,20,25],[10,24,26],[15,36,39],[16,30,34],[12,35,37],[18,24,30],[30,40,50]];
  const pyc=[]; py.forEach(([a,b,c])=>{ pyc.push(RN("Hypoténuse du triangle de côtés "+a+" et "+b+" ?",String(c),c,{long:true})); pyc.push(RN("Hypoténuse "+c+", un côté "+a+" : autre côté ?",String(b),b,{long:true})); });
  add("pyt",CATS[6],"Triplets de Pythagore","3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29, 9-40-41 et leurs multiples.",pyc);
  const nm={3:"triangle",4:"quadrilatère",5:"pentagone",6:"hexagone",7:"heptagone",8:"octogone",9:"ennéagone",10:"décagone",12:"dodécagone"};
  const pg2=[]; Object.keys(nm).map(Number).forEach(n=>{ pg2.push(RN("Somme des angles d'un "+nm[n]+" (convexe)",String((n-2)*180)+"°",(n-2)*180,{note:"(n − 2) × 180° avec n = "+n+"."})); if([3,4,5,6,8,10,12].includes(n)) pg2.push(RN("Angle intérieur d'un "+nm[n]+" régulier",String((n-2)*180/n)+"°",(n-2)*180/n)); if(n>=5) pg2.push(RN("Nombre de diagonales d'un "+nm[n],String(n*(n-3)/2),n*(n-3)/2,{note:"n(n − 3) ÷ 2 avec n = "+n+"."})); });
  pg2.forEach(c=>c.long=true);
  add("pol",CATS[6],"Polygones","Somme des angles, angle d'un polygone régulier, diagonales.",pg2);
  const ag=[]; [[2,"2"],[3,"3"],[4,"4"],[5,"5"],[10,"10"],[1.5,"1,5"],[0.5,"0,5"]].forEach(([k,s])=>{ ag.push(RN("Longueurs × "+s+" : par combien l'aire est-elle multipliée ?",fmt(k*k,3),rd(k*k),{long:true})); ag.push(RN("Longueurs × "+s+" : par combien le volume est-il multiplié ?",fmt(k*k*k,3),rd(k*k*k),{long:true})); });
  add("agr",CATS[6],"Agrandissement et réduction","Longueurs × k → aires × k², volumes × k³.",ag);
  /* --- Constantes et conversions --- */
  const cst=[["π",Math.PI],["π²",Math.PI*Math.PI],["1/π",1/Math.PI],["√2",Math.SQRT2],["√3",Math.sqrt(3)],["√5",Math.sqrt(5)],["√6",Math.sqrt(6)],["√7",Math.sqrt(7)],["√10",Math.sqrt(10)],["√2 / 2",Math.SQRT2/2],["√3 / 2",Math.sqrt(3)/2]];
  add("cst",CATS[7],"Constantes approchées","Valeurs à 3-4 décimales : π ≈ 3,1416 ; √2 ≈ 1,4142 ; √3 ≈ 1,7321…",cst.map(([nmz,v])=>R(nmz,"≈ "+fmt(v,4),{n:rd(v),tol:0.0006,note:"Valeur approchée : saisis au moins 3 décimales."})));
  const tm=[["1 heure","60 min = 3 600 s"],["1 jour","24 h = 1 440 min = 86 400 s"],["1 semaine","7 jours = 168 h"],["1 an","365 jours (366 si bissextile)"],["Année bissextile ?","Divisible par 4, sauf les siècles non divisibles par 400 (1900 non, 2000 oui)."],["Mois de 31 jours","Janvier, mars, mai, juillet, août, octobre, décembre."],["Mois de 30 jours","Avril, juin, septembre, novembre."],["Février","28 jours (29 si bissextile)."]];
  const un=[["1 m³","1 000 L"],["1 L","1 dm³"],["1 mL","1 cm³"],["1 ha","10 000 m²"],["1 km²","100 ha = 1 000 000 m²"],["1 m²","10 000 cm²"],["1 m³","1 000 000 cm³"],["1 cm²","100 mm²"],["1 t","1 000 kg"],["1 km","1 000 m"],["1 L","1 000 mL"],["1 m/s","3,6 km/h"]];
  add("tmu",CATS[7],"Temps et unités","Secondes, jours, années bissextiles, m³ ↔ L, ha ↔ m².",[...tm,...un].map(([q,a])=>R(q,a,{long:true})));
  const vit=[]; [18,36,54,72,90,108,120,144,180].forEach(v=>{ const x=v/3.6, ex=isEx(x); vit.push(RN(v+" km/h en m/s ?",(ex?"":"≈ ")+fmt(x,2),rd(x),ex?{}:{tol:0.06})); }); [5,10,15,20,25,30,40].forEach(v=>vit.push(RN(v+" m/s en km/h ?",fmt(v*3.6,2),rd(v*3.6))));
  vit.forEach(c=>c.long=true);
  add("vit",CATS[7],"km/h ↔ m/s","÷ 3,6 pour passer en m/s, × 3,6 pour revenir en km/h.",vit);
  const hm=[[0.1,"0,1"],[0.2,"0,2"],[0.25,"0,25"],[0.3,"0,3"],[0.4,"0,4"],[0.5,"0,5"],[0.6,"0,6"],[0.7,"0,7"],[0.75,"0,75"],[0.8,"0,8"],[0.9,"0,9"],[1/6,"1/6"],[1/3,"1/3"],[2/3,"2/3"],[5/6,"5/6"],[1.5,"1,5"],[2.25,"2,25"]];
  add("hm",CATS[7],"Heures décimales ↔ minutes","0,25 h = 15 min ; 0,1 h = 6 min ; 1/3 h = 20 min.",hm.map(([h,s])=>RN(s+" h en minutes ?",String(Math.round(h*60))+" min",Math.round(h*60))));
  /* --- Formules par chapitre --- */
  CH.forEach(ch=>{ const fs=FICHES.filter(f=>f.ch===ch.id); add("f-"+ch.id,CATS[8],ch.t,"Nom → formule (et l'inverse avec « Inverser »).",fs.map(f=>({q:rich(f.t),a:BOX(f.f.map(x=>'<div class="line">'+tex(x)+"</div>").join("")),fid:f.id}))); });
  /* --- Réflexes de méthode --- */
  add("cue",CATS[9],"Reconnaître la formule","L'énoncé dit… donc j'utilise quoi ?",FICHES.filter(f=>f.w&&f.w.length).map(f=>({q:'<div style="text-align:left">'+f.w.map(x=>"• "+rich(x)).join("<br>")+"</div>",a:"<b>"+rich(f.t)+"</b><br>"+BOX(f.f.map(x=>'<div class="line">'+tex(x)+"</div>").join("")),long:true,fid:f.id})));
  add("trap",CATS[9],"Pièges classiques","Les erreurs qui coûtent des points.",FICHES.filter(f=>f.p).map(f=>({q:rich("Piège à éviter : "+f.t),a:rich(f.p),long:true,fid:f.id})));
  add("exm",CATS[9],"Exemples chiffrés","Un exemple pour chaque formule : à refaire de tête.",FICHES.filter(f=>f.e).map(f=>({q:rich(f.e[0]),a:rich(f.e[1]),long:true,fid:f.id})));
  return D;
}
const DECKS=buildDecks();
const DECK={}; DECKS.forEach(d=>{DECK[d.id]=d;});
const CHT={}; CH.forEach(c=>{CHT[c.id]=c.t;});
const isNum=c=>c.n!==undefined&&c.n!==null;
const deckNum=d=>d.cards.length>0&&d.cards.every(isNum);
const key=(d,i)=>{ const c=d.cards[i]; return d.id+"#"+(c&&c.kid!==undefined?c.kid:i); }; /* kid : identifiant fixe, l’ordre du paquet peut changer sans perdre la progression */

/* ====== Répétition espacée (boîtes de Leitner) ====== */
function stat(d){
  const now=Date.now(); let nw=0,due=0,ma=0;
  d.cards.forEach((c,i)=>{ const s=ST.cards[key(d,i)]; if(!s)nw++; else { if(s.due<=now)due++; if(s.b>=4)ma++; } });
  return {total:d.cards.length,nw,due,ma};
}
function srs(k,ok){
  const s=ST.cards[k]||{b:0,due:0}; s.b=ok?Math.min(6,s.b+1):0; s.due=ok?Date.now()+INTV[s.b]*DAY:Date.now(); s.t=Date.now(); ST.cards[k]=s;
  const t=todayKey(); ST.days[t]=(ST.days[t]||0)+1; save();
}
function pickItems(d,size){
  if(d.gen) return d.gen().map((c,i)=>({id:i,k:null,c}));
  const now=Date.now(), arr=d.cards.map((c,i)=>({c,k:key(d,i),s:ST.cards[key(d,i)]}));
  let list;
  if(size==="all") list=shuffle(arr);
  else {
    const due=shuffle(arr.filter(x=>x.s&&x.s.due<=now)).sort((a,b)=>a.s.b-b.s.b), nw=shuffle(arr.filter(x=>!x.s)), rest=shuffle(arr.filter(x=>x.s&&x.s.due>now));
    list=[...due,...nw,...rest].slice(0,size);
    list=shuffle(list);
  }
  return list.map((x,i)=>({id:i,k:x.k,c:x.c}));
}
function dailyItems(){
  const now=Date.now(), due=[], started=[], fresh=[];
  DECKS.forEach(d=>{ if(d.gen) return; let any=false; d.cards.forEach((c,i)=>{ const k=key(d,i), s=ST.cards[k]; if(s){any=true; if(s.due<=now)due.push({c,k,b:s.b});} }); });
  DECKS.forEach(d=>{ if(d.gen) return; const st=d.cards.some((c,i)=>ST.cards[key(d,i)]); const nw=d.cards.map((c,i)=>({c,k:key(d,i)})).filter(x=>!ST.cards[x.k]); (st?started:fresh).push(...shuffle(nw).slice(0,st?4:3)); });
  const items=[...shuffle(due).sort((a,b)=>a.b-b.b).slice(0,25), ...shuffle(started).slice(0,6), ...shuffle(fresh).slice(0,4)];
  return shuffle(items).map((x,i)=>({id:i,k:x.k,c:x.c}));
}
function totals(){
  let tot=0,ma=0,due=0,st=0; DECKS.forEach(d=>{ if(d.gen)return; const s=stat(d); tot+=s.total; ma+=s.ma; due+=s.due; st+=s.total-s.nw; });
  return {tot,ma,due,st,nw:tot-st};
}
function streak(){
  let n=0; const d=new Date(); const k=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
  if(!ST.days[k(d)]) d.setDate(d.getDate()-1);
  while(ST.days[k(d)]){ n++; d.setDate(d.getDate()-1); }
  return n;
}

/* ====== Pages ====== */
const APP=()=>$("#memo-body")||$("#app");
const OPEN=new Set();
let FQ="", FCH="all", FTODO=false, CONF=0;
function _route0(){ const h=(location.hash||"#accueil").slice(1).split("/"); return {p:h[0]||"accueil",id:h[1]}; }
function _go0(h){ if(location.hash==="#"+h) render(); else location.hash=h; }
function _render0(){
  const r=route(); $$(".tab").forEach(t=>{ if(t.dataset.go===r.p) t.setAttribute("aria-current","page"); else t.removeAttribute("aria-current"); });
  if(r.p==="plan") pagePlan(); else if(r.p==="formules") pageFormules(); else if(r.p==="cartes") { if(r.id&&DECK[r.id]) pageDeck(DECK[r.id]); else pageCartes(); } else pageHome();
}
function daysLeft(){ const t=new Date(); const a=new Date(t.getFullYear(),t.getMonth(),t.getDate()), b=new Date(EXAM_YMD[0],EXAM_YMD[1],EXAM_YMD[2]); return Math.round((b-a)/DAY); }


/* ====== Plan en 4 jours ====== */
const PLAN=[
 {t:"Fondations du calcul",s:"Carrés, racines, tables, pourcentages ↔ fractions, proportions, puissances.",ch:["pct","prop","pow"],dk:["sq1","sq2","rt1","rt2","cu1","cu2","t29","t1012","p2","p3","fa","pf","fp","f-prop","f-pow"]},
 {t:"Fractions, équations, vitesses",s:"Identités, équations, moyennes et vitesses, calcul mental avancé.",ch:["ident","eq","mov"],dk:["sqd","rtd","t1315","t1619","t25","astuce","div","fd","fop","pm","pmg","cm","rec","suc","f-pct","f-ident","f-eq","f-mov"]},
 {t:"Arithmétique et dénombrement",s:"Suites, divisibilité, PGCD, premiers, combinaisons.",ch:["suite","ar","den"],dk:["p47","p89","pn","pf2","pre","prem","prm2","fct","dvs","pg","crt","lc","co","ar","sm","f-suite","f-ar","f-den"]},
 {t:"Géométrie, logique, révision totale",s:"Dernières fiches, constantes, conversions, puis tout repasser.",ch:["geo","log"],dk:["pyt","pol","agr","cst","tmu","vit","hm","f-geo","f-log","cue","trap","exm"]}
];
const PLANT={}, OLDID={"f-pct":"d0kf-pct",fp:"d1kfp",pf:"d1kpf"}; /* paquets changés de jour : ancien identifiant gardé pour ne pas perdre les étapes cochées */
(function(){ const used=new Set(); PLAN.forEach(d=>d.dk.forEach(x=>used.add(x))); DECKS.forEach(d=>{ if(!used.has(d.id)) PLAN[3].dk.push(d.id); });
 PLAN.forEach((d,i)=>{ d.tasks=[]; const add=t=>{ t.day=i; PLANT[t.id]=t; d.tasks.push(t); };
  d.ch.forEach(c=>add({id:"d"+i+"c"+c,kind:"ch",ref:c,label:"Fiches : "+CHT[c],min:FICHES.filter(f=>f.ch===c).length*4}));
  d.dk.forEach(k=>{ const dd=DECK[k]; if(dd) add({id:OLDID[k]||"d"+i+"k"+k,kind:"dk",ref:k,label:(/^f-/.test(k)?"Formules : ":"")+dd.t,min:Math.max(3,Math.round(dd.cards.length*7/60))}); });
  add({id:"d"+i+"s",kind:"daily",label:"Séance du jour (mélange)",min:10});
  if(i===3){ add({id:"d3todo",kind:"todo",label:"Revoir les fiches pas encore maîtrisées",min:20}); add({id:"d3s2",kind:"daily",label:"Dernière séance du jour",min:10}); }
 }); })();
let PDAY=null, CURTASK=null;
function planDay(){ if(!ST.plan.start) return 0; const t=new Date(); const a=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime(); return Math.max(0,Math.min(3,Math.floor((a-ST.plan.start)/DAY))); }
function taskDone(t){
  if(ST.plan.done[t.id]) return true;
  if(t.kind==="ch"){ const fs=FICHES.filter(f=>f.ch===t.ref); return fs.length>0&&fs.every(f=>ST.mast[f.id]); }
  if(t.kind==="dk"){ const s=stat(DECK[t.ref]); return s.total>0&&s.ma/s.total>=0.8; }
  return false;
}
function taskInfo(t){
  if(t.kind==="ch"){ const fs=FICHES.filter(f=>f.ch===t.ref); return fs.filter(f=>ST.mast[f.id]).length+"/"+fs.length+" maîtrisées"; }
  if(t.kind==="dk"){ const d=DECK[t.ref], s=stat(d); return d.gen?"cartes aléatoires":s.ma+"/"+s.total+" ancrées"; }
  return "";
}
function nextTask(){ if(!ST.plan.start) return null; const i=planDay(); const t=PLAN[i].tasks.find(x=>!taskDone(x)); return t?{t,i}:null; }
function openTask(id){
  const t=PLANT[id]; if(!t) return;
  if(t.kind==="ch"){ FCH=t.ref; FQ=""; FTODO=false; go("formules"); }
  else if(t.kind==="dk"){ CURTASK=id; go("cartes/"+t.ref); }
  else if(t.kind==="todo"){ FCH="all"; FQ=""; FTODO=true; go("formules"); }
  else openSes(dailyItems(),"Séance du jour","flip",false,id);
  window.scrollTo(0,0);
}

const DAYMS=864e5;
const d0=ms=>{ const d=new Date(ms); return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(); };
const addDays=(ms,n)=>{ const d=new Date(ms); return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n).getTime(); };
const EXd=n=>new Date(EXAM_YMD[0],EXAM_YMD[1],EXAM_YMD[2]-n).getTime();
const dateFr=ms=>new Date(ms).toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
const isoD=ms=>{ const d=new Date(ms); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
function rel(ms,done){
  const n=Math.round((d0(ms)-d0(Date.now()))/DAYMS);
  if(done) return {t:"fait",c:"ok"};
  if(n===0) return {t:"aujourd’hui",c:"warn"}; if(n===1) return {t:"demain",c:""}; if(n>1) return {t:"dans "+n+" j",c:""};
  return {t:"en retard de "+(-n)+" j",c:"late"};
}
function toast(m){ const t=$("#toast"); if(!t) return; t.textContent=m; t.hidden=false; clearTimeout(toast.h); toast.h=setTimeout(()=>{t.hidden=true;},3000); }
function deadlines(){
  const L=[], P=ST.plan, T=totals();
  if(P.start) PLAN.forEach((d,i)=>L.push({id:"pd"+i,label:"Jour "+(i+1)+" · "+d.t,date:addDays(P.start,i),done:d.tasks.every(taskDone),kind:"plan"}));
  L.push({id:"m1",label:"Toutes les fiches maîtrisées",date:EXd(35),done:FICHES.every(f=>ST.mast[f.id]),kind:"rep"});
  L.push({id:"m2",label:"80 % des cartes bien ancrées",date:EXd(21),done:T.tot>0&&T.ma/T.tot>=0.8,kind:"rep"});
  L.push({id:"m3",label:"Dernière révision complète",date:EXd(7),done:!!P.done.m3,kind:"rep",manual:true});
  L.push({id:"ex",label:"TAGE MAGE",date:EXd(0),done:false,kind:"exam"});
  (P.custom||[]).forEach(c=>L.push({id:c.id,label:c.label,date:c.date,done:!!c.done,kind:"custom"}));
  return L.sort((a,b)=>a.date-b.date);
}
function dlRow(x,ctl){
  const r=rel(x.date,x.done);
  return '<div class="row dl"><div class="grow"><div class="dlt">'+esc(x.label)+'</div><div class="small muted">'+esc(dateFr(x.date))+(x.kind==="rep"?" · repère conseillé":"")+'</div></div><span class="badge '+r.c+'">'+r.t+'</span>'
   +(ctl&&(x.kind==="custom"||x.manual)?'<button type="button" class="btn sm" data-act="a-dltog" data-id="'+x.id+'" aria-label="Marquer comme fait">✓</button>':'')
   +(ctl&&x.kind==="custom"?'<button type="button" class="btn sm" data-act="a-dldel" data-id="'+x.id+'" aria-label="Supprimer">✕</button>':'')+'</div>';
}
function pagePlan(){
  const P=ST.plan; let h='<div class="stack"><h2 class="msec" style="margin-top:4px">Plan en 4 jours</h2>';
  if(!P.start){
    h+='<div class="card stack"><b>Quatre jours pour tout parcourir</b><span class="sub">Comprendre les formules, les ancrer avec les cartes, puis réviser. Quand démarres-tu ?</span><div class="row"><button type="button" class="btn pri grow" data-act="a-planstart" data-d="0">Aujourd’hui</button><button type="button" class="btn grow" data-act="a-planstart" data-d="1">Demain</button></div><div class="row"><input type="date" class="search grow" id="pstart" aria-label="Choisir une date de début"><button type="button" class="btn" data-act="a-planstartdate">Valider</button></div></div>';
  } else {
    const all=PLAN.flatMap(d=>d.tasks), nd=all.filter(taskDone).length;
    h+='<div class="card stack"><div class="statline"><span>Avancement</span><b>'+nd+' / '+all.length+' étapes</b></div><div class="bar good"><i style="width:'+Math.round(100*nd/all.length)+'%"></i></div><div class="row"><span class="small muted grow">Jour 1 : '+esc(dateFr(P.start))+'</span><input type="date" class="search" style="width:auto;min-height:40px" id="pstart" value="'+isoD(P.start)+'" aria-label="Date du jour 1"><button type="button" class="btn sm" data-act="a-planstartdate">Changer</button></div><button type="button" class="link" data-act="a-planstart" data-d="0">Replanifier : le jour 1 devient aujourd’hui</button></div>';
  }
  h+='<div class="card stack"><div class="eyebrow">Échéances</div>'+deadlines().map(x=>dlRow(x,true)).join("")
   +'<div class="small muted">Les « repères conseillés » sont mes suggestions pour arriver prêt, pas des dates officielles. Pour les dossiers des écoles, vérifie les dates sur leurs sites et ajoute-les ci-dessous.</div>'
   +'<div class="stack" style="gap:8px"><input class="search" id="dlabel" placeholder="Ex. : clôture des candidatures EM Lyon" aria-label="Nom de l’échéance" autocomplete="off"><div class="row"><input type="date" class="search grow" id="ddate" aria-label="Date de l’échéance"><button type="button" class="btn" data-act="a-dladd">Ajouter</button></div></div></div>';
  const cur=P.start?planDay():-1; if(PDAY===null) PDAY=cur<0?0:cur;
  PLAN.forEach((d,i)=>{
    const nd=d.tasks.filter(taskDone).length, min=d.tasks.reduce((a,t)=>a+t.min,0), op=PDAY===i, date=P.start?addDays(P.start,i):null;
    h+='<section class="card stack"><button type="button" class="fh" style="padding:0" data-act="a-pday" data-i="'+i+'" aria-expanded="'+op+'"><span class="t"><b>Jour '+(i+1)+' · '+esc(d.t)+(i===cur?' (aujourd’hui)':'')+'</b></span><span class="fch">'+(date?esc(dateFr(date))+' · ':'')+esc(d.s)+' · ≈ '+Math.round(min/60*10)/10+' h · '+nd+'/'+d.tasks.length+'</span></button>';
    if(op) h+=d.tasks.map(t=>{ const dn=taskDone(t), late=P.start&&t.day<cur&&!dn; return '<div class="row ptask"><button type="button" class="mastery" style="min-width:44px;padding:6px;justify-content:center" data-act="a-ptoggle" data-id="'+t.id+'" aria-pressed="'+dn+'" aria-label="Marquer comme fait"><span class="ok-dot" aria-hidden="true">✓</span></button><div class="grow"><b>'+esc(t.label)+'</b><div class="small muted">'+esc(taskInfo(t))+(taskInfo(t)?" · ":"")+'≈ '+t.min+' min'+(late?' <span class="badge late">en retard</span>':'')+'</div></div><button type="button" class="btn sm" data-act="a-popen" data-id="'+t.id+'">Ouvrir</button></div>'; }).join("");
    h+='</section>';
  });
  h+='<p class="note-box">Les étapes se cochent seules quand tu maîtrises toutes les fiches d’un chapitre, que 80 % d’un paquet est ancré, ou qu’une séance est réussie à 70 % du premier coup. La page ne peut pas t’envoyer de notification : les échéances s’affichent ici et sur l’accueil.</p>';
  APP().innerHTML=h+'</div>';
}
function nextCard(){
  const P=ST.plan;
  if(!P.start) return '<section class="card stack"><div class="eyebrow">Par où commencer ?</div><b>Plan en 4 jours</b><span class="small muted">Un parcours guidé avec une date limite par jour : formules, cartes, révision.</span><div class="row"><button type="button" class="btn pri grow" data-act="a-planstart" data-d="0">Commencer aujourd’hui</button><button type="button" class="btn grow" data-act="a-planstart" data-d="1">Demain</button></div></section>';
  const i=planDay(), ts=PLAN[i].tasks, nd=ts.filter(taskDone).length, n=nextTask();
  const dateRel=rel(addDays(P.start,i),false);
  let h='<section class="card stack"><div class="eyebrow">Jour '+(i+1)+' sur 4 · '+esc(PLAN[i].t)+'</div><div class="statline"><span>Aujourd’hui</span><b>'+nd+' / '+ts.length+' étapes</b></div><div class="bar good"><i style="width:'+Math.round(100*nd/ts.length)+'%"></i></div>';
  if(n) h+='<div><div class="eyebrow">Prochaine étape</div><b>'+esc(n.t.label)+'</b><div class="small muted">≈ '+n.t.min+' min'+(taskInfo(n.t)?" · "+esc(taskInfo(n.t)):"")+'</div></div><div class="row"><button type="button" class="btn pri grow" data-act="a-popen" data-id="'+n.t.id+'">Y aller</button><button type="button" class="btn" data-act="a-view" data-v="plan">Le plan</button></div>';
  else h+='<b>Journée terminée, bravo.</b><span class="small muted">Refais la séance du jour demain matin : c’est elle qui ancre tout.</span><button type="button" class="btn" data-act="a-view" data-v="plan">Voir le plan</button>';
  return h+'</section>';
}
function welcomeCard(){
  return '<section class="card stack"><div class="eyebrow">Bienvenue</div><b>Comment ça marche</b><ol class="steps"><li><b>Comprendre</b> : les fiches montrent d’où vient chaque formule.</li><li><b>Ancrer</b> : les cartes reviennent au bon moment pour que tout sorte sans réfléchir.</li><li><b>Réviser</b> : une séance du jour mélange tout, jusqu’au 4 février.</li></ol><div class="row"><button type="button" class="btn pri grow" data-act="a-planstart" data-d="0">Commencer aujourd’hui</button><button type="button" class="btn grow" data-act="a-planstart" data-d="1">Demain</button></div><button type="button" class="link" data-act="a-welcomeoff">Explorer sans plan</button></section>';
}
function deadlineCard(){
  const L=deadlines().filter(x=>!x.done&&x.kind!=="exam"||x.kind==="exam").filter(x=>!x.done).slice(0,4);
  if(!L.length) return '';
  return '<section class="card stack"><div class="eyebrow">Prochaines échéances</div>'+L.map(x=>dlRow(x,false)).join("")+'<button type="button" class="link" data-act="a-view" data-v="plan">Toutes les échéances</button></section>';
}
function _pageHome0(){
  const T=totals(), dl=daysLeft(), fm=FICHES.filter(f=>ST.mast[f.id]).length, dn=dailyItems().length, pc=x=>T.tot?Math.round(100*x/T.tot):0;
  APP().innerHTML=
   '<section class="hero stack"><div class="eyebrow">TAGE MAGE · '+EXAM_FR+'</div><h1>Les automatismes</h1>'
   +(dl>0?'<div class="count"><b>'+dl+'</b><span>jour'+(dl>1?'s':'')+' avant l’épreuve</span></div>':'<div class="count"><span>'+(dl===0?"C’est aujourd’hui.":"Épreuve passée.")+'</span></div>')+'</section>'
   +((!ST.welcomed&&!ST.plan.start)?welcomeCard():nextCard())
   +deadlineCard()
   +'<section class="card daily stack"><div class="eyebrow">Séance du jour</div><div class="row"><span class="big">'+dn+'</span><span class="grow muted">cartes : '+T.due+' à revoir, le reste en nouveautés mélangées</span></div><button type="button" class="btn pri" data-act="a-daily">Lancer la séance</button></section>'
   +'<section class="card stat"><div class="eyebrow">Progression</div>'
   +'<div class="statline"><span>Fiches maîtrisées</span><b>'+fm+' / '+FICHES.length+'</b></div><div class="bar good"><i style="width:'+Math.round(100*fm/FICHES.length)+'%"></i></div>'
   +'<div class="statline"><span>Cartes vues</span><b>'+T.st+' / '+T.tot+'</b></div><div class="bar"><i style="width:'+pc(T.st)+'%"></i></div>'
   +'<div class="statline"><span>Cartes bien ancrées</span><b>'+T.ma+' / '+T.tot+'</b></div><div class="bar good"><i style="width:'+pc(T.ma)+'%"></i></div>'
   +'<div class="statline"><span>Jours d’affilée</span><b>'+streak()+'</b></div></section>'
   +'<div class="row"><button type="button" class="btn grow" data-act="a-view" data-v="formules">Les formules</button><button type="button" class="btn grow" data-act="a-view" data-v="cartes">Les cartes</button></div>'
   +'<p class="note-box">Contenu rédigé sans source officielle : compare-le avec un manuel de préparation avant de t’y fier à 100 %. Les règles de l’épreuve (par exemple l’absence de points négatifs) sont à vérifier sur le site officiel. Ta progression est enregistrée uniquement dans ce navigateur.</p>'
   +'<div class="row"><button type="button" class="link" data-act="a-resetall">'+(CONF===1?"Appuie encore pour tout effacer":"Remettre ma progression à zéro")+'</button></div>';
}

/* --- Formules --- */
function ficheMatch(f){
  if(FCH!=="all"&&f.ch!==FCH&&!FQ) return false;
  if(FTODO&&ST.mast[f.id]) return false;
  if(FQ){ const h=norm([f.t,CHT[f.ch],...f.f.map(x=>x.replace(/[{}~"^_]/g," ")),...f.w].join(" ")); return FQ.split(/\s+/).every(w=>h.indexOf(w)>=0); }
  return true;
}
function fxs(f){ return '<div class="fxbox">'+f.f.map(x=>'<div class="fx">'+tex(x)+'</div>').join("")+'</div>'; }
function ficheHtml(f,ctx){
  const op=OPEN.has(f.id);
  return '<article class="fiche'+(ST.mast[f.id]?" done":"")+'" data-id="'+f.id+'" data-ctx="'+(ctx||"")+'"><button type="button" class="fh" data-act="a-fiche" data-id="'+f.id+'" aria-expanded="'+op+'"><span class="t"><b>'+rich(f.t)+'</b><span class="ok-dot" aria-hidden="true">✓</span></span></button>'
   +'<div class="fxw">'+fxs(f)+'</div><div class="fbody"'+(op?"":" hidden")+'>'+(op?ficheBody(f,ctx):"")+'</div></article>';
}
function ficheRow(f,showCh){
  const more=f.f.length-1;
  return '<button type="button" class="frw'+(ST.mast[f.id]?" done":"")+'" data-act="a-fopen" data-id="'+f.id+'"><span class="frt"><b>'+rich(f.t)+'</b>'+(showCh?'<span class="sub">'+esc(CHT[f.ch])+'</span>':'')+'</span><span class="ok-dot" aria-hidden="true">✓</span>'
   +'<span class="frf"><span class="frx">'+tex(f.f[0])+'</span>'+(more>0?'<span class="more">+'+more+' formule'+(more>1?"s":"")+'</span>':'')+'</span></button>';
}

/* Explication en blocs visuels : lettres en tableau, exemple en étapes, calculs mis en valeur */
const MT='(?:\\(?(?:\\d(?:[\\d,.]*\\d)?(?:[  ]\\d{3})*[a-z]{0,2}|[xyzabcnkrtpq]{1,2})\\)?[²³]?)', mth=t=>t.replace(new RegExp('(?<![A-Za-zÀ-ÿ])((?:'+MT+'\\s*[×÷+−=]\\s*)+'+MT+'(?:\\s*%|\\s*€)?)(?![A-Za-zÀ-ÿ])','g'),'<b class="mx">$1</b>');
function oHtml(f){
  return '<div class="ob">'+f.o.map(p=>{ const m=p.match(/^([^:]{3,40}?)\s:\s([\s\S]*)$/), lab=m?m[1]:"", body=m?m[2]:p;
    const k=/lettre/i.test(lab)?"let":/exemple/i.test(lab)?"ex":/sert/i.test(lab)?"use":"why"; let inner;
    if(k==="let") inner='<div class="olg">'+body.split(/(?<=\.)\s+/).filter(Boolean).map(s=>{ const i=s.indexOf(" = "); return i>0&&i<45?'<div class="olr"><span class="olk">'+mth(esc(s.slice(0,i)))+'</span><span>'+mth(esc(s.slice(i+3)))+'</span></div>':'<div class="olr"><span class="olk"></span><span>'+mth(esc(s))+'</span></div>'; }).join("")+'</div>';
    else if(k==="ex") inner='<ol class="oex">'+body.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÝÉ0-9(«])/).map(s=>'<li><span>'+mth(esc(s))+'</span></li>').join("")+'</ol>';
    else inner='<p>'+mth(esc(body))+'</p>';
    return '<div class="oc oc-'+k+'"><span class="ol">'+esc(lab||"À savoir")+'</span>'+inner+'</div>'; }).join("")+'</div>';
}
function ficheBody(f,ctx){
  const nx=ctx==="page"?ficheNext(f):null;
  return (f.v?'<section><h4>Le voir</h4><div class="vhost" data-v="'+f.v+'"></div></section>':'')
   +'<section><h4>Comprendre la formule</h4>'+oHtml(f)+'</section>'
   +'<section><h4>Quand l’utiliser</h4><ul class="cues">'+f.w.map(s=>'<li>'+rich(s)+'</li>').join("")+'</ul></section>'
   +'<section><h4>Exemple</h4><div class="fex"><div>'+rich(f.e[0])+'</div><div class="sol" hidden>'+rich(f.e[1])+'</div><button type="button" class="link" data-act="a-sol">Voir la solution</button></div></section>'
   +(f.p?'<div class="trap"><b>Piège</b>'+rich(f.p)+'</div>':'')
   +'<div class="'+(ctx==="page"?"fbar":"row")+'"><button type="button" class="mastery grow" data-act="a-mast" data-id="'+f.id+'" aria-pressed="'+(!!ST.mast[f.id])+'"><span class="ok-dot" aria-hidden="true">✓</span> Je la maîtrise</button>'
   +(ctx==="page"?(nx?'<button type="button" class="btn pri" data-act="a-fopen" data-id="'+nx.id+'">Suivante →</button>':'<button type="button" class="btn" data-act="a-fback">Fin du chapitre</button>'):'')+'</div>';
}
function ficheList(){ return (FQ||FTODO)?FICHES.filter(ficheMatch):FICHES.filter(x=>FCH==="all"||x.ch===FCH); }
function ficheNext(f){ let L=ficheList(); if(!L.some(x=>x.id===f.id)) L=FICHES.filter(x=>x.ch===f.ch); const i=L.findIndex(x=>x.id===f.id); return L[i+1]||null; }
function pageFiche(f){
  let L=ficheList(); if(!L.some(x=>x.id===f.id)) L=FICHES.filter(x=>x.ch===f.ch); const i=L.findIndex(x=>x.id===f.id);
  APP().innerHTML='<div class="fpage stack"><button type="button" class="back" data-act="a-fback">← '+esc(FCH!=="all"&&!FQ?CHT[FCH]:"Formules")+'</button>'
   +'<header><span class="sub">'+esc(CHT[f.ch])+' · '+(i+1)+' sur '+L.length+'</span><h2>'+rich(f.t)+'</h2></header>'+fxs(f)
   +'<article class="fiche fbare'+(ST.mast[f.id]?" done":"")+'" data-id="'+f.id+'" data-ctx="page"><div class="fbody">'+ficheBody(f,"page")+'</div></article></div>';
  mountVisIn(APP());
}
function mountVisIn(art){ $$(".vhost",art).forEach(h=>{ if(!h.dataset.m){ h.dataset.m="1"; try{ mountVisById(h,h.dataset.v); }catch(e){ h.textContent="Schéma indisponible."; console.error(e); } } }); }
function pbar(n,t){ return '<span class="pbar" aria-hidden="true"><i style="width:'+(t?Math.round(100*n/t):0)+'%"></i></span>'; }
function flist(){
  const host=$("#flist"); if(!host) return;
  if(!FQ&&!FTODO&&FCH==="all"){
    host.innerHTML='<div class="tiles">'+CH.map(c=>{ const L=FICHES.filter(f=>f.ch===c.id), m=L.filter(f=>ST.mast[f.id]).length;
      return '<button type="button" class="tile'+(m===L.length?" done":"")+'" data-act="a-fch" data-v="'+c.id+'"><b>'+esc(c.t)+'</b><span class="sub">'+L.length+' fiches'+(m?' · '+(m===L.length?'toutes maîtrisées':m+' maîtrisée'+(m>1?"s":"")):'')+'</span>'+(m?pbar(m,L.length):'')+'</button>'; }).join("")+'</div>';
    return;
  }
  const L=FICHES.filter(ficheMatch), inCh=FCH!=="all"&&!FQ, m=L.filter(f=>ST.mast[f.id]).length;
  host.innerHTML=(inCh?'<div class="lhead"><button type="button" class="back" data-act="a-fch" data-v="all">← Chapitres</button><h2>'+esc(CHT[FCH])+'</h2><span class="sub">'+L.length+' fiches'+(m?' · '+m+' maîtrisée'+(m>1?"s":""):'')+' · touche une fiche pour l’apprendre</span></div>':'<p class="sub">'+L.length+' fiche'+(L.length>1?"s":"")+'</p>')
   +(L.length?'<div class="flist">'+L.map(f=>ficheRow(f,!inCh)).join("")+'</div>':'<p class="muted">Aucune fiche ne correspond.</p>');
}
function pageFormules(){
  APP().innerHTML='<div class="stack"><div class="fsearch"><input class="search" id="fq" type="search" placeholder="Chercher une formule" autocomplete="off" aria-label="Chercher une formule" value="'+esc(FQ)+'"><button type="button" class="chip" data-act="a-ftodo" aria-pressed="'+FTODO+'">À revoir</button></div><div id="flist"></div></div>';
  flist();
}

/* --- Cartes --- */
let COPEN=-1;
function ring(p,lab){ return '<div class="ring" style="--p:'+p+'"><b>'+p+'<small> %</small></b><span>'+lab+'</span></div>'; }
function pageCartes(){
  const T=totals(), dn=dailyItems().length, pc=T.tot?Math.round(100*T.ma/T.tot):0, sk=streak();
  let h='<div class="stack"><section class="mhero"><div class="mh-t"><span class="sub">Séance du jour</span><span class="mh-n">'+dn+'<small> cartes</small></span><span class="sub">≈ '+Math.max(1,Math.round(dn*8/60))+' min · '+T.due+' à revoir'+(sk?' · '+sk+' jour'+(sk>1?"s":"")+' d’affilée':'')+'</span></div>'+ring(pc,"ancrées")
   +'<button type="button" class="btn pri mh-go" data-act="a-daily">Lancer la séance</button></section><h2 class="msec">Paquets</h2><div class="cats">';
  CATS.forEach((cat,ci)=>{ const ds=DECKS.filter(d=>d.cat===cat); if(!ds.length) return;
    let tot=0,ma=0,due=0; ds.forEach(d=>{ if(d.gen) return; const s=stat(d); tot+=s.total; ma+=s.ma; due+=s.due; });
    const op=COPEN===ci;
    h+='<section class="catg'+(op?" open":"")+'"><button type="button" class="cath" data-act="a-cat" data-i="'+ci+'" aria-expanded="'+op+'"><span class="grow"><b>'+esc(cat)+'</b><span class="sub">'+ds.length+' paquet'+(ds.length>1?"s":"")+(tot?' · '+nf(tot)+' cartes':'')+'</span></span>'+(due?'<span class="pill">'+due+'</span>':'')+(ma?pbar(ma,tot):'')+'<span class="chev" aria-hidden="true">›</span></button>';
    if(op) h+='<div class="drows">'+ds.map(d=>{ const s=stat(d); return '<button type="button" class="drow" data-act="a-deck" data-id="'+d.id+'"><span class="grow"><b>'+esc(d.t)+'</b><span class="sub">'+(d.gen?"Nouvelles à chaque séance":s.total+' cartes'+(s.ma?' · '+Math.round(100*s.ma/s.total)+' % ancrées':''))+'</span></span>'+(s.due?'<span class="pill">'+s.due+'</span>':'')+'<span class="chev" aria-hidden="true">›</span></button>'; }).join("")+'</div>';
    h+='</section>'; });
  APP().innerHTML=h+'</div></div>';
}
function pageDeck(d){
  const s=stat(d), num=deckNum(d), o=ST.opt, mode=num?o.mode:"flip";
  const longList=d.cards.some(c=>c.long||c.fid)||!num&&d.cards.some(c=>c.a.length>120);
  let h='<div class="stack"><button type="button" class="back" data-act="a-view" data-v="cartes">← Paquets</button><header class="dhead"><span class="sub">'+esc(d.cat)+'</span><h2>'+esc(d.t)+'</h2><p class="muted">'+esc(d.d)+'</p></header>';
  h+='<div class="card stack">'+(CURTASK&&PLANT[CURTASK]&&PLANT[CURTASK].ref===d.id?'<div class="note-box">Étape du plan : la séance couvre tout le paquet et se valide avec 70 % du premier coup.</div>':'')+(d.gen?'<p class="sub" style="margin:0">Nouvelles cartes à chaque séance.</p>':'<div class="kpis"><div><b>'+s.nw+'</b><span>nouvelles</span></div><div><b>'+s.due+'</b><span>à revoir</span></div><div><b>'+s.ma+'<small>/'+s.total+'</small></b><span>ancrées</span></div></div>'+pbar(s.ma,s.total));
  if(num) h+='<div class="chips" role="group" aria-label="Type de séance"><button type="button" class="chip" data-act="a-opt" data-k="mode" data-v="flip" aria-pressed="'+(mode==="flip")+'">Cartes retournées</button><button type="button" class="chip" data-act="a-opt" data-k="mode" data-v="type" aria-pressed="'+(mode==="type")+'">Je tape la réponse</button></div>';
  if(!d.gen) h+='<div class="chips" role="group" aria-label="Nombre de cartes">'+[10,20,"all"].map(n=>'<button type="button" class="chip" data-act="a-opt" data-k="size" data-v="'+n+'" aria-pressed="'+(String(o.size)===String(n))+'">'+(n==="all"?"Tout le paquet":n+" cartes")+'</button>').join("")+'</div>';
  if(mode==="flip") h+='<label class="toggle"><input type="checkbox" data-act="a-rev"'+(o.rev?" checked":"")+'> Inverser (réponse → question)</label>';
  h+='<button type="button" class="btn pri" data-act="a-startdeck" data-id="'+d.id+'">Lancer</button></div>';
  if(!d.gen){
    if(d.use) h+='<h2 class="msec">À quoi ça sert au test</h2><div class="card stack">'+d.use.map(u=>'<div><b>'+esc(u[0])+'</b><p style="margin:4px 0 0">'+esc(u[1])+'</p></div>').join("")+'</div>';
    h+='<h2 class="msec">Tout le paquet</h2><div class="'+(longList?"stack":"pairs")+'">'+d.cards.map((c,i)=>{ const st=ST.cards[key(d,i)]; return longList?'<div class="card"><div>'+c.q+'</div><div class="sol">'+c.a+'</div></div>':'<div class="pair"><span class="m">'+c.q+'</span><span class="a m">'+c.a+'</span></div>'; }).join("")+'</div>'
     +'<div class="row"><button type="button" class="link" data-act="a-resetdeck" data-id="'+d.id+'">'+(CONF===2?"Appuie encore pour effacer":"Remettre ce paquet à zéro")+'</button></div>';
  }
  APP().innerHTML=h+'</div>';
}

/* ====== Séance ====== */
let SS=null;
function openSes(items,title,mode,rev,taskId){
  if(!items.length){ return; }
  SS={taskId:taskId||null,q:items.slice(),total:items.length,cleared:0,first:{},wrong:[],okFirst:0,title:title,mode:mode,rev:rev&&mode==="flip",revealed:false,res:null,neg:items.some(x=>isNum(x.c)&&x.c.n<0)};
  $("#ses").hidden=false; document.body.style.overflow="hidden"; sesRender();
}
function closeSes(){ $("#ses").hidden=true; document.body.style.overflow=""; SS=null; render(); }
function sesRender(){
  const box=$("#ses"); if(!SS) return;
  if(!SS.q.length){
    const pc=Math.round(100*SS.okFirst/SS.total), JD=/^jeu-/.test(SS.taskId||""); /* séance lancée depuis le jeu */
    if(SS.taskId&&!SS.credited){ SS.credited=true; if(pc>=70){ ST.plan.done[SS.taskId]=true; SS.validated=true; save(); } if(JD&&window.JEU) JEU.hit("dk:"+SS.taskId.slice(4),pc>=70); }
    const nt=JD?null:nextTask(), nx=nt&&nt.t.id!==SS.taskId?nt.t:null;
    box.innerHTML='<div class="ses-in"><div class="ses-top"><button type="button" class="btn sm" data-act="a-sesclose">Fermer</button></div><div class="scard"><div class="p">Séance terminée</div><div class="sum-big">'+SS.okFirst+' / '+SS.total+'</div><div class="note">'+pc+' % du premier coup. '+(SS.taskId?(SS.validated?(JD?"Étape du jeu validée ✓. ":"Étape du plan validée ✓. "):"Étape non validée : il faut 70 % du premier coup. "):"")+(SS.wrong.length?"Les cartes ratées reviennent plus vite dans tes prochaines séances.":"Sans faute, bravo.")+'</div>'
     +(SS.wrong.length?'<div style="width:100%;text-align:left;font-size:15px"><b>À retravailler</b><ul class="cues" style="margin-top:6px">'+SS.wrong.slice(0,12).map(x=>'<li><span class="m">'+x.c.q+'</span> → <span class="m">'+x.c.a+'</span></li>').join("")+(SS.wrong.length>12?'<li>… et '+(SS.wrong.length-12)+' autres</li>':'')+'</ul></div>':'')+'</div>'
     +'<div class="ses-ctl">'+(nx&&(!SS.taskId||SS.validated)?'<button type="button" class="btn pri" data-act="a-nexttask" data-id="'+nx.id+'">Étape suivante : '+esc(nx.label)+'</button>':'')+(SS.wrong.length?'<button type="button" class="btn'+(nx&&(!SS.taskId||SS.validated)?'':' pri')+'" data-act="a-retry">Refaire les ratées ('+SS.wrong.length+')</button>':'')+'<button type="button" class="btn" data-act="a-sesclose">Terminer</button></div></div>';
    return;
  }
  const it=SS.q[0], c=it.c, typed=SS.mode==="type"&&isNum(c), front=SS.rev?c.a:c.q, back=SS.rev?c.q:c.a;
  const long=c.long||(SS.rev&&!c.n)||(front.length>150);
  const dk0=it.k?DECK[String(it.k).split("#")[0]]:null, ask=dk0&&!SS.rev?(/^f-/.test(dk0.id)?"Écris la formule de tête.":(MEAN[dk0.id]||dk0.d||"")):"";
  const shown=typed?!!SS.res:SS.revealed;
  let card='<div class="scard"'+(!typed&&!shown?' data-act="a-reveal" tabindex="0" role="button" aria-label="Voir la réponse"':'')+'><div class="p">'+(SS.rev?"Réponse → question":"Question")+'</div>'+(ask?'<div class="small muted" style="text-align:center">'+esc(ask)+'</div>':'')+'<div class="qf'+(long?" long":"")+'">'+front+'</div>';
  if(shown){ card+='<div class="ans'+(long||back.length>150?" long":"")+'">'+back+'</div>'+xpl(it)+(SS.res?'<div class="res '+(SS.res.ok?"ok":"ko")+'">'+SS.res.txt+'</div>':''); }
  card+='</div>';
  let ctl='';
  if(typed&&!shown) ctl='<div class="inwrap">'+(SS.neg?'<button type="button" class="sgn" data-act="a-sgn" aria-label="Changer le signe" aria-pressed="false">−</button>':'')+'<input id="sin" inputmode="decimal" autocomplete="off" autocapitalize="off" placeholder="Ta réponse" aria-label="Ta réponse"></div><button type="button" class="btn pri" data-act="a-submit">Valider</button>';
  else if(typed) ctl='<button type="button" class="btn pri" data-act="a-next">Suivant</button>';
  else if(!shown) ctl='<button type="button" class="btn pri" data-act="a-reveal">Voir la réponse</button>';
  else ctl='<div class="row"><button type="button" class="btn ko" data-act="a-ko">Pas encore</button><button type="button" class="btn ok" data-act="a-ok">Je savais</button></div>';
  const done=SS.cleared;
  box.innerHTML='<div class="ses-in"><div class="ses-top"><button type="button" class="btn sm" data-act="a-sesclose" aria-label="Quitter la séance">✕</button><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+SS.total+'" aria-valuenow="'+done+'"><i style="width:'+Math.round(100*done/SS.total)+'%"></i></div><span class="small muted">'+done+'/'+SS.total+'</span></div>'+card+'<div class="ses-ctl">'+ctl+'</div></div>';
  if(typed&&!shown){ const i=$("#sin"); if(i) setTimeout(()=>i.focus(),30); }
}

/* Explication calculée carte par carte pour les paquets de calcul pur (carrés, tables, racines…). Renvoie {h, v} : v = résultat, contrôlé par le test. */
const N=x=>{ const t=fmt(x,4), i=t.indexOf(","); return i<0?nf(t):nf(t.slice(0,i))+t.slice(i); };
const PR=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
function calcWhy(did,c){
  const raw=c.q||"", q=raw.replace(/<sup[^>]*>(.*?)<\/sup>/g,"^$1").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(), num=x=>+String(x).replace(/\s/g,"").replace(",",".").replace("−","-");
  let m;
  if(/^sq[12]$/.test(did)&&(m=q.match(/^(\d+) ?\^ ?2$/))){ const n=+m[1], a=Math.floor(n/10)*10, u=n-a;
    if(n<=10) return {h:n+" × "+n+" = "+N(n*n),v:n*n};
    if(u===5){ const k=a/10; return {h:"Finit par 5 : "+k+" × "+(k+1)+" = "+k*(k+1)+", puis on colle 25 → "+N(n*n)+".",v:n*n}; }
    if(u===0) return {h:(a/10)+"² = "+(a/10)**2+", puis deux zéros → "+N(n*n)+".",v:n*n};
    return {h:"("+a+" + "+u+")² = "+a+"² + 2 × "+a+" × "+u+" + "+u+"² = "+N(a*a)+" + "+N(2*a*u)+" + "+u*u+" = "+N(n*n)+".",v:n*n}; }
  if(did==="sqd"&&(m=q.match(/^\(([\d,]+)\) ?\^ ?2$/))){ const x=num(m[1]), d=(m[1].split(",")[1]||"").length, k=Math.round(x*10**d);
    return {h:k+"² = "+N(k*k)+", et la virgule recule de 2 × "+d+" = "+2*d+" rangs → "+N(x*x)+".",v:x*x}; }
  if(/^rt[12d]$/.test(did)&&(m=q.match(/√ ([\d ,]+)$/))){ const x=num(m[1]), r=Math.sqrt(x);
    return {h:"Parce que "+N(r)+" × "+N(r)+" = "+N(x)+"."+(did==="rtd"?" Dedans, deux décimales ; dehors, une seule.":r>10&&Number.isInteger(r)?" Repère : "+N(x)+" est entre "+Math.floor(r/10)*10+"² = "+N((Math.floor(r/10)*10)**2)+" et "+(Math.floor(r/10)*10+10)+"² = "+N((Math.floor(r/10)*10+10)**2)+", et un carré qui finit par "+(x%10)+" vient d’un nombre qui finit par "+[0,1,2,3,4,5,6,7,8,9].filter(d=>d*d%10===x%10).join(" ou ")+".":""),v:r}; }
  if(did==="cu1"&&(m=q.match(/^(\d+) ?\^ ?3$/))){ const n=+m[1]; return {h:n+"³ = "+n+" × "+n+" × "+n+" = "+N(n*n)+" × "+n+" = "+N(n**3)+".",v:n**3}; }
  if(did==="cu2"&&(m=q.match(/√ ([\d ]+)$/))){ const x=num(m[1]), r=Math.round(Math.cbrt(x)); return {h:"Parce que "+r+" × "+r+" × "+r+" = "+N(x)+".",v:r}; }
  if(/^t(29|1012|1315|1619|25)$/.test(did)&&(m=q.match(/^(\d+) × (\d+)$/))){ let a=+m[1], b=+m[2]; if(b>a){ const t=a; a=b; b=t; } const p=a*b;
    if(a===25) return {h:"× 25 = × 100 ÷ 4 : "+b+" × 100 = "+N(b*100)+", ÷ 4 = "+N(p)+".",v:p};
    if(a===125) return {h:"× 125 = × 1 000 ÷ 8 : "+b+" × 1 000 = "+N(b*1000)+", ÷ 8 = "+N(p)+".",v:p};
    if(a>=10&&a!==10) return {h:a+" × "+b+" = 10 × "+b+" + "+(a-10)+" × "+b+" = "+10*b+" + "+(a-10)*b+" = "+N(p)+".",v:p};
    if(a===10) return {h:"× 10 : on ajoute un zéro → "+p+".",v:p};
    if(b===5||a===5){ const o=a===5?b:a; return {h:"× 5 = × 10 ÷ 2 : "+o*10+" ÷ 2 = "+p+".",v:p}; }
    if(b===9||a===9){ const o=a===9?b:a; return {h:"× 9 = × 10 − 1 fois : "+o*10+" − "+o+" = "+p+".",v:p}; }
    if(b===2) return {h:a+" + "+a+" = "+p+".",v:p};
    if(b===2||b===4||b===8) return {h:"On double "+(b===2?"une":b===4?"deux":"trois")+" fois "+a+" : "+[1,2,4,8].filter(x=>x<=b).map(x=>a*x).join(" → ")+".",v:p};
    return {h:a+" × "+b+" = "+a+" × 10 − "+a+" × "+(10-b)+" = "+a*10+" − "+a*(10-b)+" = "+p+".",v:p}; }
  if(did==="div"&&(m=q.match(/^(\d+) ÷ (\d+)$/))){ const a=+m[1], b=+m[2]; return {h:"Parce que "+a/b+" × "+b+" = "+a+".",v:a/b}; }
  if((did==="fp"||did==="fd")&&(m=raw.match(/class="n">(\d+)<.*?class="d">(\d+)</))){ const a=+m[1], b=+m[2], d=a/b;
    let k=0; while(k<5&&(10**k)%b) k++; const sc=k<5&&b>1?" ("+a+"/"+b+" = "+N(a*10**k/b)+"/"+N(10**k)+")":"";
    return did==="fp"?{h:a+" ÷ "+b+" = "+N(d)+sc+", puis × 100 → "+N(d*100)+" %."+(k===5?" Valeur arrondie.":""),v:d*100}:{h:a+" ÷ "+b+" = "+N(d)+sc+(k===5?", valeur arrondie.":"."),v:d}; }
  if(did==="pf"&&(m=q.match(/^([\d,]+) %/))){ const x=num(m[1]), n=Math.round(x*100), g=gcd(n,10000); return {h:N(x)+" % = "+N(x)+"/100, puis on simplifie la fraction (÷ "+N(g/100)+" en haut et en bas) → "+n/g+"/"+10000/g+".",f:[n/g,10000/g]}; }
  if(did==="pm"&&(m=q.match(/^(\d+) % de ([\d ]+)$/))){ const t=+m[1], x=num(m[2]), dix=x/10, r=x*t/100;
    const how={10:"÷ 10",50:"÷ 2",25:"÷ 4",75:"÷ 4 puis × 3",5:"moitié de 10 %",20:"2 × 10 %",30:"3 × 10 %",40:"4 × 10 %",60:"6 × 10 %",15:"10 % + 5 %"}[t]||(t/10)+" × 10 %";
    return {h:"10 % de "+N(x)+" = "+N(dix)+". "+t+" % = "+how+" → "+N(r)+".",v:r}; }
  if(did==="rec"&&(m=q.match(/([+−-])(\d+) %/))){ const t=num(m[1]+m[2])/100, c1=1+t, r=(1/c1-1)*100; return {h:"Coefficient "+N(c1)+". Pour revenir : ÷ "+N(c1)+" = × "+N(1/c1)+" → "+(r>0?"+":"")+fmt(r,2)+" %.",v:r}; }
  if(/^p(2|3|47|89)$/.test(did)&&(m=q.match(/^(\d+) ?\^ ?(\d+)$/))){ const a=+m[1], n=+m[2], r=a**n; return {h:n===1?a+"¹ = "+a:a+"^"+n+" = "+a+"^"+(n-1)+" × "+a+" = "+N(a**(n-1))+" × "+a+" = "+N(r)+".",v:r}; }
  if(did==="pn"&&(m=q.match(/^(\d+) ?\^ ?[−-](\d+)$/))){ const a=+m[1], n=+m[2], r=a**-n; return {h:"Exposant négatif = inverse : 1 ÷ "+a+"^"+n+" = 1 ÷ "+N(a**n)+" = "+N(r)+".",v:r}; }
  if(did==="pf2"&&(m=raw.match(/^(\d+)<sup>.*?class="n">(\d+)<.*?class="d">(\d+)</))){ const a=+m[1], p=+m[2], k=+m[3], b=Math.round(a**(1/k)), r=b**p; return {h:"Exposant 1/"+k+" = racine "+(k===2?"carrée":k===3?"cubique":k+"-ième")+" : "+b+(p>1?", puis puissance "+p+" : "+b+"^"+p+" = "+N(r):"")+".",v:r}; }
  if(did==="prem"&&(m=q.match(/^(\d+) est-il premier/))){ const n=+m[1], lim=Math.floor(Math.sqrt(n)), ps=[]; for(let d=2;d<=lim;d++) if(PR(d)) ps.push(d); const f=ps.find(d=>n%d===0);
    return {h:f?n+" = "+f+" × "+n/f+" : pas premier.":"On teste les premiers jusqu’à √"+n+" ≈ "+lim+" : "+ps.join(", ")+". Aucun ne divise "+n+" → premier."}; }
  if(did==="prm2"&&(m=q.match(/sous (\d+)/))){ const L=[]; for(let i=2;i<+m[1];i++) if(PR(i)) L.push(i); return {h:L.join(", ")+" → "+L.length+".",v:L.length}; }
  if(did==="fct"&&(m=q.match(/^([\d ]+)$/))){ let n=num(m[1]); const st=[]; for(let d=2;n>1&&d<=n;) { if(n%d===0){ st.push(N(n)+" ÷ "+d); n/=d; } else d++; } return {h:"Divise par le plus petit premier possible, encore et encore : "+st.join(" → ")+" → 1."}; }
  if(did==="fa"&&(m=q.match(/^(\d+)!$/))){ const n=+m[1]; let r=1; for(let i=2;i<=n;i++) r*=i; return {h:n<2?n+"! = 1 par convention.":n+"! = "+n+" × "+(n-1)+"! = "+[...Array(n).keys()].map(i=>n-i).join(" × ")+" = "+N(r)+".",v:r}; }
  if((did==="co"||did==="ar")&&(m=q.match(/\((\d+), (\d+)\)/))){ const n=+m[1], k=+m[2], f=[...Array(k).keys()].map(i=>n-i), pr=f.reduce((a,b)=>a*b,1); let kf=1; for(let i=2;i<=k;i++) kf*=i;
    return did==="ar"?{h:k+" facteurs en descendant depuis "+n+" : "+f.join(" × ")+" = "+N(pr)+".",v:pr}:{h:"("+f.join(" × ")+") ÷ "+k+"! = "+N(pr)+" ÷ "+kf+" = "+N(pr/kf)+".",v:pr/kf}; }
  if(did==="pyt"&&(m=q.match(/Hypoténuse (\d+), un côté (\d+)/))){ const h=+m[1], a=+m[2], r=Math.sqrt(h*h-a*a); return {h:h+"² − "+a+"² = "+h*h+" − "+a*a+" = "+(h*h-a*a)+", et √"+(h*h-a*a)+" = "+r+".",v:r}; }
  if(did==="vit"&&(m=q.match(/^([\d,]+) (km\/h|m\/s)/))){ const x=num(m[1]), r=m[2]==="km/h"?x/3.6:x*3.6; return {h:(m[2]==="km/h"?"÷ 3,6":"× 3,6")+" : "+N(x)+(m[2]==="km/h"?" ÷ 3,6 = ":" × 3,6 = ")+N(r)+". (1 m/s = 3 600 m par heure = 3,6 km/h.)",v:r}; }
  if(did==="hm"&&(m=q.match(/^([\d,]+) h en minutes/))){ const x=num(m[1]); return {h:N(x)+" × 60 = "+N(x*60)+" min.",v:x*60}; }
  if(did==="dvs"&&(m=q.match(/^Diviseurs de (\d+)/))){ const n=+m[1], P=[]; for(let d=1;d*d<=n;d++) if(n%d===0) P.push(d+" × "+n/d); return {h:"On les cherche par paires dont le produit fait "+n+" : "+P.join(" ; ")+". On s’arrête dès que le 1er facteur dépasse √"+n+"."}; }
  if(did==="pg"&&(m=q.match(/^(PGCD|PPCM)\((\d+) ; (\d+)\)/))){ const a=+m[2], b=+m[3], g=gcd(a,b), r=m[1]==="PGCD"?g:a*b/g; return {h:m[1]==="PGCD"?"Le plus grand nombre qui divise "+a+" et "+b+" : "+a+" = "+g+" × "+a/g+" et "+b+" = "+g+" × "+b/g+", et "+a/g+" et "+b/g+" n’ont plus de diviseur commun → "+g+".":"PPCM = "+a+" × "+b+" ÷ PGCD = "+a*b+" ÷ "+g+" = "+r+".",v:r}; }
  if(did==="pyt"&&(m=q.match(/côtés (\d+) et (\d+)/))){ const a=+m[1], b=+m[2], r=Math.sqrt(a*a+b*b); return {h:a+"² + "+b+"² = "+a*a+" + "+b*b+" = "+(a*a+b*b)+", et √"+(a*a+b*b)+" = "+r+".",v:r}; }
  if(did==="hm"&&(m=q.match(/^(\d+)\/(\d+) h en minutes/))){ const r=60*m[1]/m[2]; return {h:"60 ÷ "+m[2]+" = "+60/m[2]+" min, × "+m[1]+" = "+r+" min.",v:r}; }
  if(did==="fop"&&(m=raw.match(/n">(\d+)<.*?d">(\d+)<\/span><\/span>\s*([+−×÷-])\s*<span class="fr"><span class="n">(\d+)<.*?d">(\d+)</))){ const [a,b,o,c2,d]=[+m[1],+m[2],m[3],+m[4],+m[5]]; let n,dd,how;
    if(o==="+"||o==="−"||o==="-"){ const den=b*d/gcd(b,d); n=o==="+"?a*den/b+c2*den/d:a*den/b-c2*den/d; dd=den; how="Même dénominateur "+den+" : "+a*den/b+"/"+den+" "+o+" "+c2*den/d+"/"+den+" = "+n+"/"+den; }
    else if(o==="×"){ n=a*c2; dd=b*d; how="On multiplie en haut et en bas : "+n+"/"+dd; } else { n=a*d; dd=b*c2; how="Diviser = multiplier par l’inverse : "+a+"/"+b+" × "+d+"/"+c2+" = "+n+"/"+dd; }
    const g=gcd(Math.abs(n),dd); return {h:how+(g>1?", simplifié par "+g+" → "+n/g+(dd/g>1?"/"+dd/g:""):"")+".",v:n/dd}; }
  return null;
}
const MEAN={sq1:"n² (« n au carré ») veut dire n × n.",sq2:"n² (« n au carré ») veut dire n × n.",sqd:"Le carré d’un décimal : le nombre multiplié par lui-même.",rt1:"√N, c’est le nombre positif qui, multiplié par lui-même, donne N.",rt2:"√N, c’est le nombre positif qui, multiplié par lui-même, donne N.",rtd:"√N, c’est le nombre positif qui, multiplié par lui-même, donne N.",cu1:"n³ (« n au cube ») veut dire n × n × n.",cu2:"∛N, c’est le nombre qui, multiplié trois fois par lui-même, donne N.",t29:"Donne le produit de tête, sans poser l’opération.",t1012:"Donne le produit de tête, sans poser l’opération.",t1315:"Donne le produit de tête, sans poser l’opération.",t1619:"Donne le produit de tête, sans poser l’opération.",t25:"Donne le produit de tête, sans poser l’opération.",div:"Trouve combien de fois le 2e nombre tient dans le 1er.",fp:"Écris la fraction en pourcentage, c’est-à-dire « sur 100 ».",pf:"Écris le pourcentage sous forme de fraction simplifiée.",fd:"Écris la fraction en nombre à virgule.",fop:"Calcule et donne le résultat en fraction simplifiée.",pm:"Calcule ce pourcentage de tête.",rec:"Après une évolution, quelle évolution inverse ramène à la valeur de départ ?",p2:"aⁿ veut dire a multiplié n fois par lui-même.",p3:"aⁿ veut dire a multiplié n fois par lui-même.",p47:"aⁿ veut dire a multiplié n fois par lui-même.",p89:"aⁿ veut dire a multiplié n fois par lui-même.",pn:"Un exposant négatif veut dire « l’inverse » : a⁻ⁿ = 1 ÷ aⁿ.",pf2:"Un exposant en fraction veut dire une racine : a^(1/2) = √a, a^(1/3) = ∛a.",prem:"Un nombre premier n’a que deux diviseurs : 1 et lui-même.",fct:"Écris le nombre comme un produit de nombres premiers.",dvs:"Un diviseur de N est un nombre qui divise N sans reste.",pg:"PGCD = le plus grand diviseur commun ; PPCM = le plus petit multiple commun.",fa:"n! (« factorielle n ») = n × (n − 1) × … × 2 × 1.",co:"C(n, k) = nombre de façons de choisir k éléments parmi n, sans ordre.",ar:"A(n, k) = nombre de façons de choisir k éléments parmi n, quand l’ordre compte.",pyt:"Dans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.",vit:"Change d’unité de vitesse.",hm:"Convertis une durée en heures (nombre à virgule) en minutes."};
function xpl(it){
  const c=it.c, d=it.k?DECK[String(it.k).split("#")[0]]:null, f=c.fid?FICHES.find(x=>x.id===c.fid):null, fd=d&&/^f-/.test(d.id);
  const what=d?(fd?"On te donne le nom d’une formule du chapitre « "+esc(d.t)+" » : il faut l’écrire de tête.":"<b>"+esc(d.t)+".</b> "+esc(MEAN[d.id]||d.d)):"";
  const why=[]; if(c.note) why.push('<p>'+esc(c.note)+'</p>'); else if(d){ const w=calcWhy(d.id,c); if(w) why.push('<p>'+w.h+'</p>'); }
  if(f&&f.o&&f.o.length) why.push(oHtml(f));
  if(!what&&!why.length) return "";
  return '<div class="xpl">'+(what?'<p><b>La question :</b> '+what+'</p>':'')+(why.length?'<div><b>Pourquoi cette réponse :</b>'+why.join("")+'</div>':'')+(c.tip?'<p><b>Au test :</b> '+esc(c.tip)+'</p>':'')+'</div>';
}
function gradeCur(ok){
  const it=SS.q.shift(), first=!(it.id in SS.first);
  if(first){ SS.first[it.id]=ok; if(ok) SS.okFirst++; else SS.wrong.push(it); if(it.k) srs(it.k,ok); }
  if(ok) SS.cleared++; else SS.q.splice(Math.min(SS.q.length,3),0,it);
  SS.revealed=false; SS.res=null; sesRender();
}
function parseNum(s){ s=String(s).trim().replace(/[\s ]/g,"").replace("−","-").replace(",","."); if(!/^-?\d*\.?\d+$/.test(s)) return null; return parseFloat(s); }
let NEGSIGN=false;
function submitAns(){
  const inp=$("#sin"); if(!inp||!SS) return; let v=parseNum(inp.value); if(v===null){ inp.focus(); inp.style.borderColor="var(--bad)"; return; }
  if(NEGSIGN&&v>0) v=-v;
  const c=SS.q[0].c, tol=(c.tol||0)+1e-9, ok=Math.abs(v-c.n)<=tol;
  SS.res=ok?{ok:true,txt:"Exact !"}:{ok:false,txt:"Raté : tu as écrit "+fmt(v,4)+"."}; NEGSIGN=false; sesRender();
}

/* ====== Événements ====== */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]"); if(!b) return; const A0=b.dataset.act||""; if(A0.slice(0,2)!=="a-") return; const a=A0.slice(2);
  if(a==="view"){ go(b.dataset.v); return; }
  if(a!=="resetall"&&a!=="resetdeck"&&CONF){ CONF=0; }
  if(a==="fiche"){ const id=b.dataset.id, art=b.closest(".fiche"), body=$(".fbody",art), f=FICHES.find(x=>x.id===id);
    if(OPEN.has(id)){ OPEN.delete(id); body.hidden=true; b.setAttribute("aria-expanded","false"); }
    else { OPEN.add(id); if(!body.innerHTML) body.innerHTML=ficheBody(f,art.dataset.ctx); body.hidden=false; b.setAttribute("aria-expanded","true"); mountVisIn(art); } return; }
  if(a==="sol"){ const s=$(".sol",b.parentNode); s.hidden=!s.hidden; b.textContent=s.hidden?"Voir la solution":"Masquer la solution"; return; }
  if(a==="mast"){ const id=b.dataset.id; ST.mast[id]=!ST.mast[id]; save(); b.setAttribute("aria-pressed",String(!!ST.mast[id])); const art=b.closest(".fiche"); if(art) art.classList.toggle("done",!!ST.mast[id]); const fm=FICHES.filter(f=>ST.mast[f.id]).length; const ff=FICHES.find(x=>x.id===id); if(ST.mast[id]&&ff&&FICHES.filter(x=>x.ch===ff.ch).every(x=>ST.mast[x.id])) toast("Chapitre terminé : "+CHT[ff.ch]); const ct=$("#fcount"); if(ct) ct.textContent=ct.textContent.replace(/· \d+ maîtrisée\w* sur/,"· "+fm+" maîtrisée"+(fm>1?"s":"")+" sur"); return; }
  if(a==="planstart"){ ST.plan.start=addDays(Date.now(),+(b.dataset.d||0)); ST.welcomed=true; PDAY=null; save(); toast("Plan lancé : jour 1 le "+dateFr(ST.plan.start)); if(route().p==="plan") pagePlan(); else render(); return; }
  if(a==="planstartdate"){ const v=($("#pstart")||{}).value; if(!v){ toast("Choisis une date."); return; } const q=v.split("-"); ST.plan.start=new Date(+q[0],+q[1]-1,+q[2]).getTime(); ST.welcomed=true; PDAY=null; save(); pagePlan(); return; }
  if(a==="welcomeoff"){ ST.welcomed=true; save(); render(); return; }
  if(a==="dladd"){ const l=($("#dlabel").value||"").trim(), v=$("#ddate").value; if(!l||!v){ toast("Indique un nom et une date."); return; } const q=v.split("-"); ST.plan.custom.push({id:"c"+Date.now(),label:l,date:new Date(+q[0],+q[1]-1,+q[2]).getTime(),done:false}); save(); pagePlan(); return; }
  if(a==="dldel"){ ST.plan.custom=ST.plan.custom.filter(x=>x.id!==b.dataset.id); save(); pagePlan(); return; }
  if(a==="dltog"){ const id=b.dataset.id; if(id==="m3"){ ST.plan.done.m3=!ST.plan.done.m3; } else { const c=ST.plan.custom.find(x=>x.id===id); if(c) c.done=!c.done; } save(); pagePlan(); return; }
  if(a==="nexttask"){ const id=b.dataset.id; closeSes(); openTask(id); return; }
  if(a==="pday"){ PDAY=PDAY===+b.dataset.i?-1:+b.dataset.i; pagePlan(); return; }
  if(a==="ptoggle"){ const id=b.dataset.id, t=PLANT[id]; if(taskDone(t)&&!ST.plan.done[id]) { ST.plan.done[id]=true; } else if(ST.plan.done[id]) delete ST.plan.done[id]; else ST.plan.done[id]=true; save(); pagePlan(); return; }
  if(a==="popen"){ openTask(b.dataset.id); return; }
  if(a==="fnext"){ const L=FICHES.filter(ficheMatch), i=L.findIndex(x=>x.id===b.dataset.id), nx=L[i+1]; const cur=$('.fh[data-id="'+b.dataset.id+'"]'); if(cur&&OPEN.has(b.dataset.id)) cur.click(); if(nx){ const nh=$('.fh[data-id="'+nx.id+'"]'); if(nh){ nh.click(); nh.scrollIntoView({block:"start"}); } } else window.scrollTo(0,0); return; }
  if(a==="fch"){ FCH=b.dataset.v; FQ=""; if(MVID) go("formules"); else { pageFormules(); window.scrollTo(0,0); } return; }
  if(a==="ftodo"){ FTODO=!FTODO; b.setAttribute("aria-pressed",String(FTODO)); flist(); return; }
  if(a==="fopen"){ go("formules/"+b.dataset.id); return; }
  if(a==="fback"){ go("formules"); return; }
  if(a==="cat"){ const i=+b.dataset.i; COPEN=COPEN===i?-1:i; pageCartes(); const el=$('.cath[data-i="'+i+'"]'); if(el&&COPEN===i) el.scrollIntoView({block:"nearest"}); return; }
  if(a==="deck"){ go("cartes/"+b.dataset.id); window.scrollTo(0,0); return; }
  if(a==="opt"){ ST.opt[b.dataset.k]=b.dataset.k==="size"&&b.dataset.v!=="all"?+b.dataset.v:b.dataset.v; save(); pageDeck(DECK[route().id]); return; }
  if(a==="startdeck"){ const d=DECK[b.dataset.id], num=deckNum(d), mode=num?ST.opt.mode:"flip", tk=CURTASK&&PLANT[CURTASK]&&PLANT[CURTASK].ref===d.id?CURTASK:null; openSes(pickItems(d,tk?"all":ST.opt.size),d.t,mode,ST.opt.rev,tk); return; }
  if(a==="daily"){ const pt=ST.plan.start?PLAN[planDay()].tasks.find(t=>t.kind==="daily"&&!taskDone(t)):null; openSes(dailyItems(),"Séance du jour","flip",false,pt?pt.id:null); return; }
  if(a==="resetall"){ if(CONF===1){ ST={cards:{},mast:{},days:{},plan:{start:null,done:{},custom:[]},opt:ST.opt}; save(); CONF=0; } else CONF=1; render(); return; }
  if(a==="resetdeck"){ const d=DECK[b.dataset.id]; if(CONF===2){ d.cards.forEach((c,i)=>{ delete ST.cards[key(d,i)]; }); (ST.rs=ST.rs||{})[d.id]=Date.now(); save(); CONF=0; } else CONF=2; pageDeck(d); return; }
  if(!SS) return;
  if(a==="sesclose"){ closeSes(); return; }
  if(a==="reveal"){ if(!SS.revealed){ SS.revealed=true; sesRender(); } return; }
  if(a==="ok"){ gradeCur(true); return; }
  if(a==="ko"){ gradeCur(false); return; }
  if(a==="sgn"){ NEGSIGN=!NEGSIGN; b.setAttribute("aria-pressed",String(NEGSIGN)); b.style.background=NEGSIGN?"var(--accent)":""; b.style.color=NEGSIGN?"var(--accent-ink)":""; return; }
  if(a==="submit"){ submitAns(); return; }
  if(a==="next"){ gradeCur(SS.res&&SS.res.ok); return; }
  if(a==="retry"){ const w=SS.wrong.map((x,i)=>({id:i,k:x.k,c:x.c})), t=SS.title, m=SS.mode, r=SS.rev; openSes(shuffle(w),t,m,r); return; }
});
document.addEventListener("change",e=>{
  if(e.target.matches('[data-act="a-rev"]')){ ST.opt.rev=e.target.checked; save(); }
  if(e.target.id==="ftodo"){ FTODO=e.target.checked; flist(); }
});
document.addEventListener("input",e=>{ if(e.target.id==="fq"){ FQ=norm(e.target.value.trim()); flist(); } });
document.addEventListener("keydown",e=>{
  if(!SS||$("#ses").hidden){ return; }
  if(e.key==="Escape"){ closeSes(); return; }
  if(e.key==="Enter"){
    if(e.target.id==="sin"){ e.preventDefault(); submitAns(); return; }
    if(e.target.closest&&e.target.closest("button")) return;
    e.preventDefault(); const c=SS.q[0]&&SS.q[0].c; if(!c) return;
    const typed=SS.mode==="type"&&isNum(c);
    if(typed){ if(SS.res) gradeCur(SS.res.ok); } else if(!SS.revealed){ SS.revealed=true; sesRender(); } else gradeCur(true);
  }
});

/* ===== Intégration dans Chrono TAGE MAGE ===== */
let MV="cartes", MVID=null;
function route(){ return {p:MV,id:MVID}; }
function go(h){ const q=String(h).split("/"); MV=q[0]==="accueil"?"cartes":(q[0]||"cartes"); MVID=q[1]||null; if((location.hash||"").slice(1)!=="memo") location.hash="memo"; else renderMemo(); window.scrollTo(0,0); }
function render(){ if((location.hash||"").slice(1)==="memo") renderMemo(); else if(typeof window.render==="function") window.render(); }
function renderMemo(){
  const host=$("#app"); if(!host) return; const T=totals();
  host.innerHTML='<div class="auto stack"><header class="memo-head"><h1>Mémo</h1><div class="seg" role="tablist" aria-label="Mémo">'
   +[["cartes","Cartes"],["formules","Formules"],["types","Types"],["meth","Méthodes"],["plan","Parcours"]].map(x=>'<button type="button" role="tab" data-act="a-view" data-v="'+x[0]+'" aria-selected="'+(MV===x[0])+'">'+x[1]+(x[0]==="cartes"&&T.due?'<span class="dot" aria-label="'+T.due+' à revoir"></span>':'')+"</button>").join("")+'</div></header><div id="memo-body"></div></div>';
  if(MV==="plan"){ pagePlan(); $("#memo-body").insertAdjacentHTML("beforeend",'<div class="row" style="margin-top:8px"><button type="button" class="link" data-act="a-resetall">'+(CONF===1?"Appuie encore pour tout effacer":"Remettre à zéro les cartes, les fiches et le parcours")+"</button></div>"); }
  else if(MV==="formules"){ const f=MVID&&FICHES.find(x=>x.id===MVID); if(f) pageFiche(f); else pageFormules(); }
  else if(MV==="types"){ if(typeof window.patRender==="function") window.patRender(); }
  else if(MV==="meth"){ if(typeof window.methRender==="function") window.methRender(); }
  else if(MVID&&DECK[MVID]) pageDeck(DECK[MVID]);
  else pageCartes();
}
function homeCard(){
  const T=totals(), dn=dailyItems().length, fm=FICHES.filter(f=>ST.mast[f.id]).length, pc=x=>T.tot?Math.round(100*x/T.tot):0, n=nextTask();
  const L=deadlines().filter(x=>!x.done&&x.kind!=="exam").slice(0,3);
  return '<section class="card stack auto"><div class="row"><h3 class="grow" style="margin:0">Mémo · automatismes</h3>'+(T.due?'<span class="badge ac">'+T.due+" à revoir</span>":"")+"</div>"
   +'<div class="row"><span class="big" style="font-size:40px">'+dn+'</span><span class="grow muted small">cartes dans la séance du jour : révisions dues d’abord, puis quelques nouvelles</span></div>'
   +'<div class="statline"><span>Cartes bien ancrées</span><b>'+T.ma+" / "+T.tot+'</b></div><div class="bar"><i style="width:'+pc(T.ma)+'%"></i></div>'
   +'<div class="statline"><span>Fiches maîtrisées</span><b>'+fm+" / "+FICHES.length+"</b></div>"
   +(n?'<div class="small"><span class="muted">Parcours · prochaine étape :</span> <b>'+esc(n.t.label)+"</b></div>":"")
   +(L.length?'<div class="small muted">Échéances : '+L.map(x=>esc(x.label)+" ("+esc(rel(x.date,false).t)+")").join(" · ")+"</div>":"")
   +'<div class="row"><button type="button" class="btn pri grow" data-act="a-daily">Lancer la séance</button><button type="button" class="btn" data-act="a-view" data-v="formules">Formules</button></div></section>';
}
/* Pour le jeu : lancer un paquet (30 cartes au plus), savoir s’il est déjà acquis */
const deckOk=id=>{ const d=DECK[id], n=d.cards.filter((c,i)=>{ const s=ST.cards[key(d,i)]; return s&&s.b>=1; }).length, F=/^f-/.test(id)?FICHES.filter(f=>f.ch===id.slice(2)):[]; /* déjà acquis : 70 % des cartes réussies, ou toutes les fiches du chapitre maîtrisées */ return (n>0&&n/d.cards.length>=.7)||(F.length>0&&F.every(f=>ST.mast[f.id]))||Object.keys(PLANT).some(i=>PLANT[i].kind==="dk"&&PLANT[i].ref===id&&ST.plan.done[i]); };
const playDeck=id=>{ const d=DECK[id]; openSes(pickItems(d,d.cards.length>30?30:"all"),d.t,deckNum(d)?ST.opt.mode:"flip",false,"jeu-"+id); };
window.AUTO={daily:()=>dailyItems().length,state:()=>ST,take:takeAuto,busy:()=>!!SS,deckOk,playDeck,DECK,mountVisIn,CH,calcWhy,fxById:id=>{ const f=FICHES.find(x=>x.id===id); return f?fxs(f):""; },ficheById:(id,ctx)=>{ const f=FICHES.find(x=>x.id===id); return f?ficheHtml(f,ctx):""; },ficheTitle:id=>{ const f=FICHES.find(x=>x.id===id); return f?f.t:""; },mountOpen:c=>{ $$(".fiche",c).forEach(a=>{ if(OPEN.has(a.dataset.id)) mountVisIn(a); }); },mastered:id=>!!ST.mast[id],page:renderMemo,homeCard,totals,go,get ST(){return ST;},DECKS,FICHES,openSes,pickItems,dailyItems,srs};
if(window.AUTO_IN){ takeAuto(window.AUTO_IN); window.AUTO_IN=null; }
if(typeof window.render==="function") window.render();


})();
