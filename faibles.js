/* ================= Le jeu : de la naissance à 600/600 =================
   6 mondes, 37 niveaux. 1 Naissance : 6 niveaux de bases (cours, cartes, calcul rapide). 2 à 4 : 18 niveaux de 3 types
   (formules et cartes utiles, puis 3 leçons). 5 : 6 gardiens, un par sous-test (15 questions, 20 min). 6 : 7 paliers de 300 à 600, avec de vrais tests blancs.
   Chaque niveau finit par un boss ; le battre ouvre le suivant.
   Leçon : 1 Regarde → 2 Avec aide (2 justes) → 3 Seul (3 justes de suite). Contrôles à J+1, J+3, J+7.
   S.meta.pf[type] = {t,s,due,g,n,ok,off} (off : pas coché) ; S.meta.jeu = {lv:[{k,n,s,w}] niveaux de types ouverts, o:{b0…g6:{n,s,w,re}}, ok:{"dk:…"|"tk:…"|"sg:…":0|1}, q:{question:0|1}} */
(function(){
const M=()=>S.meta, PF=()=>M().pf||(M().pf={}), WAIT=[0,1,3,7], PERDAY=3, MAXQ=12, KS=()=>SEA.KS;
const on=k=>PF()[k]&&!PF()[k].off, act=()=>Object.keys(PF()).filter(k=>on(k)&&TYPES[k]&&RC[k]&&PF()[k].s<4), dk=()=>dKey(Date.now());
/* Raté au diagnostic, à l’entraînement (moins de 60 %) ou erreur en cours */
const errN=k=>Object.values(S.err).filter(e=>!e.del&&!e.done&&e.type===k).length;
const weak=k=>{ const t=(M().tr||{})[k]; return !!(t&&t.n&&t.ok/t.n<.6)||(!!errN(k)&&(!t||t.ok/t.n<.8)); };
const stBad=st=>{ const d=M().diag&&M().diag.st&&M().diag.st[st]; return d&&d[0]?1-d[1]/d[0]:.5; };
function init(){ if(M().pf) return; const L=KS().filter(weak); if(!L.length) return; const o={}; L.forEach(k=>{ o[k]={t:Date.now(),s:0,due:0,g:0,n:0,ok:0}; }); M().pf=o; touchMeta(); }
const J=()=>{ const j=M().jeu||(M().jeu={lv:[],q:{}}); j.o=j.o||{}; j.ok=j.ok||{}; return j; }, okT=k=>!!(PF()[k]&&PF()[k].s>0), tried=k=>!!(PF()[k]&&(PF()[k].s||PF()[k].g));
const mk=k=>PF()[k]||(PF()[k]={t:Date.now(),s:0,due:0,g:0,n:0,ok:0,off:true});
const WD=[["Naissance","Les bases : tables, carrés, fractions"],["Enfance","Tes points faibles d’abord"],["Adolescence","Tu élargis à tous les sous-tests"],["Âge adulte","Les derniers types"],["Champion","6 gardiens : un sous-test entier chacun"],["Maître","De 300 à 600, avec de vrais tests blancs"]];
/* Monde 1 : c cours, d paquets de cartes, t techniques de calcul */
const BASE=[{n:"Le Multiplicateur",c:[0],d:["t29","sq1"],t:["x11","fin5"]},{n:"La Racine",c:[1],d:["rt1","cu1","p2"],t:["x5","x9"]},{n:"Le Morceau",c:[2],d:["pf","fp"],t:["divfrac","div5"]},{n:"Le Pour-Cent",c:[3],d:["pm","cm"],t:["pctinv","compens"]},{n:"Le Géant",c:[4],d:["t1012","t1315"],t:["croix","diffcar"]},{n:"La Virgule",c:[5,6],d:["div","crt"],t:["divvirg","divhaut"]}];
/* Bagage de chaque type : les cartes et techniques à voir juste avant la leçon ; * = bonus, pas obligatoire */
const BAG={pct:"@cent @avant* f-pct suc rec* pmg*",prop:"f-prop fop fd*",vit:"@allret @renc vit hm tmu*",deb:"@duo f-mov",age:"astuce*",eqn:"f-eq f-ident sqd* rtd*",pow:"f-pow pn p3* p47* pf2* p89* pre*",geo:"@triplet f-geo pyt agr* pol* cst*",moy:"@note @melange*",denb:"@mains f-den co fa ar*",arith:"f-ar pg prem* fct* dvs* lc* prm2*",fin:"t25*",suite:"@gauss @unite* f-suite sm","cm-alg":"trap","cm-geo":"rt2* rt15*","cm-arith":"sq2","cm-pct":"t1619*","cm-stat":"@pres50*","cm-ent":"@pres100*","cm-vit":"@pres100x* @diz10*","r-syllo":"f-log","l-num":"@racine cu2*","l-grille":"@car2 @duplex*"};
const GARD=["","Le Gardien des Textes","Le Gardien du Calcul","Le Gardien de la Logique","Le Gardien du Juste Assez","Le Gardien des Mots","Le Gardien des Suites"], PAL=[300,350,400,450,500,550,600];
const jOk=(id,ext)=>{ const v=J().ok[id]; return v===undefined?!!ext():v===1; };
const sDk=(id,opt)=>({t:"dk",id,opt,n:AUTO.DECK[id].t,sub:"Cartes · "+(AUTO.DECK[id].gen?"au hasard":Math.min(30,AUTO.DECK[id].cards.length)+" cartes"),ok:jOk("dk:"+id,()=>!AUTO.DECK[id].gen&&AUTO.deckOk(id))});
const sTk=(id,opt)=>({t:"tk",id,opt,n:CR.T.find(x=>x.id===id).n,sub:"Calcul rapide · 8 justes sur 10",ok:jOk("tk:"+id,()=>{ const r=(M().cr||{})[id]; return r&&r.b>=8; })});
const sCo=st=>({t:"co",id:st,n:"Cours · "+(st?ST_SHORT[st]:"la méthode"),sub:"Lis toutes les sections",ok:crRead(st).length>=COURS[st].s.length});
const sSg=st=>({t:"sg",id:st,n:"Stratégie · "+ST_SHORT[st],sub:"Le déroulé et les pièges",ok:jOk("sg:"+st,()=>false)});
/* Déjà réussi ailleurs (75 % et plus, sans erreur en attente) : la leçon commence à « Seul » */
const known=k=>{ const t=(M().tr||{})[k]; return !tried(k)&&!!(t&&t.n&&t.ok/t.n>=.75)&&!errN(k); };
const sTy=k=>({t:"ty",id:k,n:TYPES[k].n,sub:"Leçon · "+ST_SHORT[TYPES[k].st]+" · "+(known(k)?"déjà réussi : juste une vérification":stLab(k)),ok:okT(k)});
const bag=k=>(BAG[k]||"").split(" ").filter(Boolean).map(x=>{ const o=x.endsWith("*"), y=o?x.slice(0,-1):x; return y[0]==="@"?sTk(y.slice(1),o):sDk(y,o); });
/* Meilleur score à un test complet, fait pour la première fois et sans sous-test déjà vu */
const best=()=>Object.values(S.att).filter(a=>!a.del&&a.done&&a.first&&a.full!==false&&!(a.seen&&a.seen.length)).reduce((m,a)=>Math.max(m,attScore(a).score),0);
function order(used){
  const C=KS().filter(k=>!used.has(k)).sort((a,b)=>(on(b)?1:0)-(on(a)?1:0)||stBad(TYPES[b].st)-stBad(TYPES[a].st)||errN(b)-errN(a)), out=[];
  while(C.length){ const L=[]; while(L.length<3&&C.length){ let i=C.findIndex(k=>!L.some(x=>TYPES[x].st===TYPES[k].st)); if(i<0) i=0; L.push(C.splice(i,1)[0]); } out.push(L); }
  return out; }
function tLevels(){
  const j=J(); let last=j.lv[j.lv.length-1];
  if(last&&!last.w&&!last.n&&!last.k.some(tried)){ j.lv.pop(); last=j.lv[j.lv.length-1]; }
  const R=order(new Set(j.lv.flatMap(x=>x.k)));
  if((!last||last.w)&&R.length) j.lv.push({k:R.shift(),n:0,s:0,w:0});
  return j.lv.concat(R.map(k=>({k,n:0,s:0,w:0}))); }
function levels(){
  init(); const j=J(), o=id=>j.o[id]||{n:0,s:0,w:0}, B=best(), L=[];
  BASE.forEach((x,i)=>L.push({kind:"b",w:0,id:"b"+i,r:o("b"+i),m:18+i,name:x.n,T:x.d.map(d=>"dk:"+d).concat(x.t.map(t=>"tk:"+t)),get steps(){ return x.c.map(sCo).concat(x.d.map(d=>sDk(d)),x.t.map(t=>sTk(t))); }}));
  tLevels().forEach((r,i)=>L.push({kind:"t",w:1+Math.floor(i/6),id:"t"+i,r,m:i,name:NAMES[i],k:r.k,T:r.k,get steps(){ return r.k.flatMap(k=>bag(k).concat(sTy(k))); }}));
  [1,2,3,4,5,6].forEach(st=>{ const r=o("g"+st); L.push({kind:"g",w:4,id:"g"+st,r,st,m:23+st,name:GARD[st],T:KS().filter(k=>TYPES[k].st===st),get steps(){ return [sSg(st)].concat(st===2?[sDk("cue")]:st===4?[sDk("exm")]:[],(r.re||[]).map(sTy)); }}); });
  PAL.forEach(p=>L.push({kind:"p",w:5,id:"p"+p,p,r:{n:0,s:3,w:B>=p?1:0},name:"Palier "+p,T:[],steps:[]}));
  return L; }
const curI=L=>L.findIndex(x=>!x.r.w), dueL=()=>{ const T=today()+DAY-1; return Object.keys(PF()).filter(k=>TYPES[k]&&PF()[k].s>0&&PF()[k].s<4&&PF()[k].due<=T); };
const recOf=lv=>lv.kind==="t"?lv.r:J().o[lv.id]||(J().o[lv.id]={n:0,s:0,w:0});
const NAMES=["Le Piège","Le Doute","Le Flou","Le Pressé","Le Distrait","Le Zigzag","Le Double Sens","Le Brouillard","Le Reflet","Le Faux Ami","Le Labyrinthe","Le Vertige","Le Gouffre","L’Orage","L’Énigme","Le Colosse","L’Ombre","Le Maître du Temps"];
const low=lv=>lv.name.replace(/^L/,"l").replace(/^P/,"p");
/* Dessin original d’un boss : corps, yeux, cornes et couleur changent avec le numéro */
const HUE=[348,262,205,24,168,286,226,190,312,38,150,330,214,250,176,12,270,232];
function mon(i,lock){
  const h=HUE[i%18]+(i>17?24:0), c=lock?"var(--line)":"hsl("+h+" 68% 56%)", d=lock?"var(--line)":"hsl("+h+" 62% 40%)", l=lock?"var(--line)":"hsl("+h+" 85% 84%)";
  const B=["M22 88 28 40Q50 16 72 40L78 88 68 80 59 88 50 80 41 88 32 80Z","M16 82 26 34 50 22 74 34 84 82Z","M50 20 82 44 74 86H26L18 44Z","M20 86V46L34 28H66L80 46V86L65 78H35Z","M14 70 32 30H68L86 70 70 88H30Z","M24 88Q8 58 30 32H70Q92 58 76 88L60 80H40Z"][i%6];
  const H=["M30 36 20 10 42 28ZM70 36 80 10 58 28Z","M50 4 60 30H40Z","M28 40 6 28 30 26ZM72 40 94 28 70 26Z","M34 32 30 8 42 24ZM50 28 50 4 58 24ZM66 32 74 10 58 26Z"][(i*3+1)%4];
  const E=lock?"":(i%3===2?[[32,52,7],[50,46,8],[68,52,7]]:[[37,50,9],[63,50,9]]).map(e=>'<circle cx="'+e[0]+'" cy="'+e[1]+'" r="'+e[2]+'" fill="#fff"/><circle cx="'+(e[0]+(50-e[0])*.12)+'" cy="'+(e[1]+2)+'" r="'+e[2]*.45+'" fill="#171a28"/>').join("")+(i%3===2?"":'<path d="M26 38 46 45M74 38 54 45" stroke="'+d+'" stroke-width="4.5" stroke-linecap="round"/>');
  const T=lock?"":["M34 68H66L60 76 54 69 48 76 42 69Z","M36 72Q50 62 64 72","M34 67Q50 82 66 67Z","M36 70 42 66 48 70 54 66 60 70 65 66"][i%4];
  return '<svg class="mon" viewBox="0 0 100 92" aria-hidden="true"><path d="'+H+'" fill="'+d+'"/><path d="'+B+'" fill="'+c+'"/>'+(lock?'':'<path d="M40 80 50 60 60 80Z" fill="'+l+'" opacity=".35"/>')+E+(T?'<path d="'+T+'" fill="'+(i%4===1||i%4===3?"none":"#171a28")+'" stroke="#171a28" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>'; }
const star=n=>'<span class="j-st" role="img" aria-label="'+n+' étoile'+(n>1?"s":"")+' sur 3">'+[1,2,3].map(x=>'<i class="'+(x<=n?"on":"")+'">★</i>').join("")+'</span>';
const LOCK='<svg viewBox="0 0 24 24" class="j-lk" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const stepOf=lv=>lv.steps.findIndex(x=>!x.ok&&!x.opt);
const stLab=k=>{ const o=PF()[k]; return !o||!o.s?(o&&o.g===3?"à refaire, seul":o&&o.g?"commencée":"à apprendre"):o.s>=4?"solide":"réussie"; };
/* Ton héros : il grandit d’un cran à chaque monde (0 œuf … 5 maître) */
function hero(n,lock){
  const c=lock?"var(--line)":"#3B5BFD", d=lock?"var(--line)":"#2338B8", y=lock?"var(--line)":"#FFB72B", w=lock?"var(--surface)":"#fff", k="#171a28";
  const eye=(x,yy,r)=>'<circle cx="'+x+'" cy="'+yy+'" r="'+r+'" fill="'+w+'"/>'+(lock?"":'<circle cx="'+(x+r*.15)+'" cy="'+(yy+r*.15)+'" r="'+r*.55+'" fill="'+k+'"/><circle cx="'+(x+r*.4)+'" cy="'+(yy-r*.2)+'" r="'+r*.2+'" fill="#fff"/>');
  if(n===0) return '<svg class="hero" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 12C68 12 80 40 80 60A30 30 0 0 1 20 60C20 40 32 12 50 12Z" fill="'+w+'" stroke="'+c+'" stroke-width="4"/><path d="M22 52 32 44 41 53 50 43 59 53 68 44 78 52 76 66H24Z" fill="'+c+'"/>'+eye(41,58,6)+eye(59,58,6)+'<path d="M22 66 32 72 41 65 50 73 59 65 68 72 78 66A30 30 0 0 1 22 66Z" fill="'+w+'" stroke="'+c+'" stroke-width="3" stroke-linejoin="round"/></svg>';
  const S0=[0,.62,.74,.86,.96,1][n], T='translate('+50*(1-S0)+' '+94*(1-S0)+') scale('+S0+')';
  return '<svg class="hero" viewBox="0 0 100 100" aria-hidden="true"><g transform="'+T+'">'
   +(n>=4?'<path d="M28 48 14 92H86L72 48Z" fill="'+(lock?c:"#E5484D")+'"/>':'')
   +'<path d="M30 88V94H42V88ZM58 88V94H70V88Z" fill="'+d+'"/><path d="M50 22C74 22 80 42 80 62 80 82 70 90 50 90S20 82 20 62C20 42 26 22 50 22Z" fill="'+c+'"/><path d="M50 58C62 58 66 66 66 74S60 88 50 88 34 82 34 74 38 58 50 58Z" fill="'+(lock?c:"#AEBBFF")+'"/>'
   +(n<3?'<path d="M50 24C48 14 54 8 62 8 62 17 58 23 50 24Z" fill="'+(lock?c:"#22B07D")+'"/>':n<5?'<path d="M50 24C46 12 54 4 64 4 65 15 60 23 50 24ZM48 25C40 22 34 15 36 7 45 8 50 15 48 25Z" fill="'+(lock?c:"#22B07D")+'"/>':'<path d="M30 28 26 6 40 16 50 2 60 16 74 6 70 28Z" fill="'+y+'"/>')
   +(n>=3&&n<5?'<path d="M22 38Q50 28 78 38L80 46Q50 36 20 46Z" fill="'+y+'"/>':'')
   +eye(39,50,8)+eye(61,50,8)+(lock?'':'<path d="M42 63Q50 70 58 63" fill="none" stroke="'+k+'" stroke-width="3" stroke-linecap="round"/>')+'</g></svg>'; }
const art=(lv,lock)=>lv.kind==="p"?'<span class="j-pal'+(lock?" lk":"")+'">'+lv.p+'</span>':mon(lv.m,lock);
const proof=k=>{ const t=(M().tr||{})[k], o=PF()[k]; if(o&&o.s>=4) return "solide"; if(!t||!t.n) return "jamais fait"; return t.ok+" juste"+(t.ok>1?"s":"")+" sur "+t.n; };
function goBtn(L){ const i=curI(L), lv=L[i]; if(!lv) return ""; if(lv.kind==="p") return '<button type="button" class="btn pri" data-act="w-go">Faire un test blanc</button>'; const s=stepOf(lv), x=lv.steps[s];
  return '<button type="button" class="btn pri" data-act="w-go">'+(s<0?"Affronter "+esc(low(lv)):(x.t==="ty"&&(PF()[x.id]||{}).g===3?"Refaire : ":s||x.t==="ty"&&tried(x.id)?"Continuer : ":"Commencer : ")+esc(x.n))+'</button>'; }

/* ---------- Accueil et page du jeu ---------- */
window.pfCard=function(){
  const L=levels(), i=curI(L); if(i<0) return '<section class="card stack sea-mid">'+hero(5)+'<h3>600 sur 600. Jeu terminé.</h3></section>';
  const lv=L[i], R=lv.steps.filter(x=>!x.opt), n=R.filter(x=>x.ok).length;
  return '<section class="card stack j-home"><button type="button" class="j-top" data-go="jeu" aria-label="Ouvrir le jeu">'+hero(lv.w)+'<span class="grow"><span class="eyebrow">Niveau '+(i+1)+' sur '+L.length+' · '+WD[lv.w][0]+'</span><b>'+esc(lv.name)+'</b><span class="j-p">'+(lv.kind==="p"?'<em>ton meilleur : '+(best()||"aucun test complet")+'</em>':'<span class="lp"><i aria-hidden="true"><u style="width:'+Math.round(100*n/R.length)+'%"></u></i></span><em>'+(n<R.length?n+' étape'+(n>1?"s":"")+' sur '+R.length:'boss ouvert')+'</em>')+'</span></span>'+uic("go")+'</button>'+goBtn(L)+'</section>'; };
const SIC={dk:"card",tk:"bolt",co:"book",sg:"path",ty:"flag"};
function curCard(L,i){
  const lv=L[i], s=stepOf(lv), B=lv.kind==="p";
  if(B) return '<section class="card stack j-cur"><div class="j-hd"><span class="eyebrow">Niveau '+(i+1)+' sur '+L.length+'</span><h2>Atteins '+lv.p+' à un test blanc</h2></div><div class="j-sc"><div><b>'+(best()||"?")+'</b><span>ton meilleur score</span></div><div><b>'+lv.p+'</b><span>à atteindre</span></div></div><p class="small muted">Seul compte un test complet (90 questions, 2 h), jamais vu avant. '+(lv.p===600?"600, c’est 90 justes sur 90.":lv.p+", c’est "+Math.ceil(lv.p*3/20)+" justes sur 90.")+'</p>'+goBtn(L)+'</section>';
  const boss=lv.kind==="b"?"12 réponses rapides · tu as 3 cœurs":lv.kind==="t"?"8 points de vie · tu as 3 cœurs":"12 justes sur 15, en 20 min";
  return '<section class="card stack j-cur"><div class="j-hd"><span class="eyebrow">Niveau '+(i+1)+' sur '+L.length+'</span><h2>'+(s<0?"Le boss t’attend":"Apprends, puis bats "+esc(low(lv)))+'</h2></div><ol class="j-path">'
   +lv.steps.map((x,n)=>{ const now=n===s, lk=!x.ok&&!now&&!x.opt; return '<li class="'+(x.ok?"ok":now?"now":x.opt?"opt":"lk")+'"><button type="button" data-act="w-stp" data-n="'+n+'"'+(lk?" disabled":"")+'><span class="j-n">'+(x.ok?"✓":lk?LOCK:uic(SIC[x.t]))+'</span><span class="grow"><b>'+esc(x.n)+'</b><span>'+esc(x.sub)+'</span></span>'+(x.opt&&!x.ok?'<span class="badge">bonus</span>':'')+'</button></li>'; }).join("")
   +'<li class="boss '+(s<0?"now":"lk")+'"><button type="button" data-act="w-boss" data-i="'+i+'"'+(s<0?"":" disabled")+'><span class="j-n">'+mon(lv.m,s>=0)+'</span><span class="grow"><b>Boss : '+esc(lv.name)+'</b><span>'+(s<0?boss+(lv.r.n?" · essai "+(lv.r.n+1):""):"finis les étapes pour l’ouvrir")+'</span></span></button></li></ol>'+goBtn(L)
   +(lv.kind==="b"&&s>=0?'<button type="button" class="link j-skip" data-act="w-boss" data-i="'+i+'">Je connais déjà : affronter le boss</button>':'')+'</section>'; }
window.pageJeu=function(){
  const L=levels(), i=curI(L), D=dueL(), won=L.filter(x=>x.r.w).length, w=i<0?5:L[i].w;
  let h='<div class="stack"><header class="j-me">'+hero(w)+'<div class="grow"><span class="eyebrow">Monde '+(w+1)+' sur 6</span><h1>'+WD[w][0]+'</h1><p class="muted">'+WD[w][1]+'</p><span class="lp"><i aria-hidden="true"><u style="width:'+Math.max(2,Math.round(100*won/L.length))+'%"></u></i><em>'+won+' / '+L.length+'</em></span></div></header>';
  if(D.length) h+='<section class="lrs"><h2>À vérifier aujourd’hui</h2><div>'+D.slice(0,4).map(k=>'<button type="button" class="lr" data-act="w-one" data-k="'+k+'"><span class="lr-i">'+uic("clock")+'</span><span class="grow"><b>'+esc(TYPES[k].n)+'</b><span>2 justes de suite, pour voir si c’est resté</span></span>'+uic("go")+'</button>').join("")+'</div></section>';
  h+=i<0?'<section class="card stack sea-mid"><h2>600 sur 600</h2><p>Tu as fini le jeu. Bravo.</p></section>':curCard(L,i);
  h+='<section class="stack j-ws"><h2>Le chemin jusqu’à 600</h2>'+WD.map((x,n)=>{ const G=L.map((lv,q)=>({lv,q})).filter(z=>z.lv.w===n), ok=G.filter(z=>z.lv.r.w).length; return '<details class="card dt j-w'+(n>w?" lk":"")+'"'+(n===w?" open":"")+'><summary>'+hero(n,n>w)+'<span class="grow"><b>'+(n+1)+' · '+x[0]+'</b><span>'+x[1]+'</span></span><span class="badge'+(ok===G.length?" ok":"")+'">'+(n>w?LOCK:ok+" / "+G.length)+'</span></summary><div class="j-g">'
    +G.map(({lv,q})=>lv.r.w&&lv.kind!=="p"?'<button type="button" class="won" data-act="w-boss" data-i="'+q+'" aria-label="Rejouer '+esc(lv.name)+'">'+art(lv)+star(lv.r.s)+'</button>':'<div class="'+(q===i?"cur":"")+'" role="img" aria-label="Niveau '+(q+1)+(q===i?", en cours":lv.r.w?", réussi":", fermé")+'">'+art(lv,q!==i&&!lv.r.w)+'<span>'+(lv.r.w?"✓":q===i?"Niveau "+(q+1):LOCK+(q+1))+'</span></div>').join("")+'</div></details>'; }).join("")+'</section>'
   +lrs("",[lr("flag","Mes points faibles",act().length+" types cochés : ils passent en premier",'data-go="faibles"')])
   +'<details class="card dt"><summary><b>Les règles</b></summary><div class="stack"><p><b>Un niveau.</b> Tu fais les étapes dans l’ordre : cours, cartes, calcul rapide, leçons. Une carte « bonus » n’est pas obligatoire.</p><p><b>Une leçon.</b> Tu regardes un exemple, tu fais 2 questions avec aide, puis 3 justes de suite, seul.</p><p><b>Le boss.</b> Une bonne réponse lui enlève un point de vie. Une erreur te coûte un cœur. Au hasard, même juste, ça ne le touche pas.</p><p><b>Gagné.</b> Le niveau suivant s’ouvre. Tes cœurs restants deviennent des étoiles.</p><p><b>Perdu.</b> Tu refais seulement ce que tu as raté, puis tu retentes.</p><p><b>La fin.</b> Les 7 derniers niveaux sont de vrais tests blancs, de 300 à 600. Un score déjà atteint compte tout de suite.</p><p>Le reste de l’appli reste ouvert. Fais tes tests blancs du calendrier sans attendre le monde 6.</p></div></details></div>';
  APP().innerHTML=h; };

/* ---------- Choix des points faibles ---------- */
let ST=0;
window.pageFaibles=function(){
  const at={}; levels().forEach((x,i)=>(x.k||[]).forEach(k=>{ at[k]=i+1; })); const L=act(); if(!ST) ST=[1,2,3,4,5,6].sort((a,b)=>stBad(b)-stBad(a))[0];
  APP().innerHTML='<div class="stack"><section class="card stack"><h2>Qu’est-ce que tu rates ?</h2><p class="muted">'+(L.length?L.length+" type"+(L.length>1?"s":"")+" coché"+(L.length>1?"s":"")+". ":"")+'Les types cochés passent en premier dans le jeu. Un niveau déjà commencé ne change pas.</p>'
   +'<div class="pf-st" role="tablist" aria-label="Sous-test">'+[1,2,3,4,5,6].map(k=>{ const n=L.filter(x=>TYPES[x].st===k).length; return '<button type="button" role="tab" data-act="w-st" data-st="'+k+'" aria-selected="'+(k===ST)+'">'+esc(ST_SHORT[k])+(n?'<b>'+n+'</b>':'')+'</button>'; }).join("")+'</div>'
   +'<div class="pf-l">'+KS().filter(k=>TYPES[k].st===ST).map(k=>'<div class="pf-r"><button type="button" class="pf-c" role="checkbox" aria-checked="'+!!on(k)+'" data-act="w-tg" data-k="'+k+'"><i aria-hidden="true">✓</i><span class="grow"><b>'+esc(TYPES[k].n)+'</b><span'+(weak(k)&&!(PF()[k]&&PF()[k].s>=4)?' class="ko"':'')+'>'+proof(k)+'</span></span></button><span class="badge">niveau '+at[k]+'</span></div>').join("")+'</div></section><button type="button" class="btn pri" data-go="jeu">Aller au jeu</button></div>'; };

/* ---------- Leçon ---------- */
let W=null;
function nextQ(){ let q=null; for(let i=0;i<40;i++){ const x=SEA.makeQ(W.k,W.g===3&&(W.chk||W.ok)?3:1); if(!x) continue; q=x; if(!W.seen.has(x.id||x.q)) break; } if(!q) return null; W.seen.add(q.id||q.q); return q; }
const qq=()=>W.q.raw?W.q:W.q.id?Q[W.q.id]:Object.assign(genQ(W.q),{s:80});
function start(k){ if(known(k)) mk(k).g=3; const o=mk(k), chk=o.s>0&&o.s<4; open({k,chk,g:chk?3:Math.max(1,o.g||1),st:0,ok:0,bad:0,n:0,good:0,seen:new Set(),sel:null,ph:"q",ms:0,h:0,t0:Date.now()}); }
function open(w){ W=w; if(W.boss) bossQ(); else if(!W.sg&&W.g>1) W.q=nextQ(); $("#ex").hidden=false; document.body.style.overflow="hidden"; clearInterval(start.iv); start.last=Date.now(); start.iv=setInterval(()=>{ const n=Date.now(); if(W&&W.ph==="q"&&!document.hidden) { W.ms+=Math.min(2000,n-start.last); if(W.boss) tick(); } start.last=n; },500); draw(); }
function stage(g){ W.g=g; W.ok=0; W.bad=0; W.st=0; W.h=0; W.sel=null; W.ph="q"; W.ms=0; W.q=nextQ(); const o=PF()[W.k]; if(o&&!W.chk){ o.g=g; touchMeta(); } draw(); }
function quit(){ if(W&&W.n&&!W.logged) trace(); W=null; clearInterval(start.iv); $("#ex").hidden=true; document.body.style.overflow=""; render(); }
function trace(){ const D=M().sea||(M().sea={}), o=D[dk()]||(D[dk()]={n:0,ok:0,s:0}); o.n+=W.n; o.ok+=W.good; o.s+=Math.round((Date.now()-W.t0)/1000); W.logged=true; touchMeta(); }
/* 2 leçons finies ou un boss affronté = la journée du calendrier est cochée */
function dayTick(n){ const j=J(); if(!j.d||j.d.d!==dk()) j.d={d:dk(),n:0}; j.d.n+=n; const G=dayPlan(today()).items.find(i=>i.k==="jeu"); if(G&&j.d.n>=G.goal&&window.PROF) PROF.mark("jeu"); if(j.d.n>=2){ const c=M().cal||(M().cal={}), x=c[dk()]||(c[dk()]={}); x.st=true; } }
/* Fin de leçon : réussie → prochain contrôle ; pas réussie → on reprend avec aide */
function end(win){
  const o=PF()[W.k]; W.win=win; W.ph="end"; trace();
  if(win){ o.s=Math.min(4,(o.s||0)+1); o.g=0; o.due=o.s<4?addD(today(),WAIT[o.s]):0; } else { if(W.chk) o.s=0; o.g=2; }
  levels(); dayTick(1); touchMeta(); draw(); }

/* ---------- Boss ---------- */
/* Bases : 12 points de vie, réponses rapides. Types : 8 points de vie, 80 s. Gardien : 12 justes sur 15, 20 min en tout. */
const CFG={b:[12,3],t:[8,3],g:[12,4]};
const lim=()=>W.kind==="g"?1200:W.kind==="b"?(W.k[0]==="d"?15:30):W.k[0]==="c"&&W.k[1]==="-"?100:80;
const rest=()=>Math.max(0,lim()-(W.kind==="g"?W.tot:0)-W.ms/1000), clock=r=>W.kind==="g"?Math.floor(r/60)+":"+String(Math.floor(r%60)).padStart(2,"0"):Math.ceil(r)+" s";
function boss(i){ const L=levels(), lv=L[i]; if(!lv||lv.kind==="p"||!(lv.r.w||(i===curI(L)&&(lv.kind==="b"||stepOf(lv)<0)))) return; const c=CFG[lv.kind]; open({boss:true,i,lv,kind:lv.kind,T:shuffle(lv.T),HP:c[0],hp:c[0],H:c[1],h:c[1],tot:0,n:0,good:0,g:3,seen:new Set(),miss:{},sel:null,ph:"intro",ms:0,t0:Date.now()}); }
/* Question de base : une carte ou une technique, transformée en choix à 5 réponses proches */
function baseQ(src){
  const id=src.slice(3); let q,a,D,m;
  if(src[0]==="d"){ const C=AUTO.DECK[id].cards, U=C.map((_,i)=>i).filter(i=>!W.seen.has(src+i)), i=pick(U.length?U:C.map((_,i)=>i)), c=C[i]; W.seen.add(src+i); q=c.q; a=c.a; m=[c.q+" → <b>"+c.a+"</b>"].concat(c.tip?[esc(c.tip)]:[]);
    D=C.map((x,n)=>[Math.abs(n-i),x.a]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]).filter((x,n,A)=>x!==a&&A.indexOf(x)===n).slice(0,7); }
  else { const t=CR.T.find(x=>x.id===id); let r; for(let i=0;i<20;i++){ r=t.g(); if(!W.seen.has(r.q)) break; } W.seen.add(r.q); const v=r.a, N=Number.isInteger(v); q=esc(r.q); a=CR.nb(v); m=r.s.map(esc);
    D=(N?[v+10,v-10,v+1,v-1,v+20,v-20,v+100,v-100,v+2]:[v*10,v/10,v*100,v+.1,v+1,v-.1,v+.2,v+2]).filter(x=>x>0).map(x=>CR.nb(x)).filter((x,n,A)=>x!==a&&A.indexOf(x)===n).slice(0,7); }
  const c=shuffle([a].concat(shuffle(D).slice(0,4))); return {raw:true,k:src,q,c,a:c.indexOf(a),steps:m,m:""}; }
/* Chaque source à son tour. Types : d’abord les questions dures jamais vues, puis celles ratées, puis des questions générées au niveau le plus haut */
function bossQ(){
  const k=W.k=W.T[W.n%W.T.length]; W.tot+=W.ms/1000; W.sel=null; W.ms=0; if(W.kind==="b"){ W.q=baseQ(k); return; }
  const sq=J().q, H=HB[k]?HB[k].map((_,i)=>i).filter(i=>!W.seen.has(k+"-"+i)):[], P=H.filter(i=>sq[k+"-"+i]===undefined&&W.kind==="t"), F=H.filter(i=>sq[k+"-"+i]===0), pool=P.length?P:F;
  let q=null; if(pool.length) q=hbQ(k,pick(pool)); else for(let i=0;i<40;i++){ q=SEA.makeQ(k,4)||q; if(q&&!W.seen.has(q.id||q.q)) break; }
  W.seen.add(q.hb||q.id||q.q); W.q=q; }
function tick(){ const r=rest(), b=$("#ex .j-t i"), t=$("#ex .j-t b"); if(b){ b.style.transform="scaleX("+r/lim()+")"; b.parentNode.classList.toggle("low",r<=(W.kind==="g"?120:W.kind==="b"?5:15)); } if(t) t.textContent=clock(r); if(r<=0){ W.late=true; if(W.kind==="g") W.h=1; answer("h"); } }
function bossEnd(win){
  const lv=W.lv, r=recOf(lv), first=win&&!r.w; W.win=win; W.first=first; W.ph="end"; trace(); r.n++; W.st=Math.max(1,Math.min(3,W.h));
  if(win){ r.s=Math.max(r.s,W.st); if(first){ r.w=Date.now(); delete r.re; } }
  else if(!r.w){ const R=Object.keys(W.miss); if(W.kind==="b") R.forEach(k=>{ J().ok[k]=0; }); else { R.forEach(k=>{ const o=mk(k); o.s=0; o.g=3; o.due=0; }); if(W.kind==="g") r.re=R; } }
  levels(); dayTick(2); touchMeta(); draw(); }
/* Une étape du jeu, ouverte dans son propre outil */
function step(x){ if(x.t==="ty") start(x.id); else if(x.t==="dk") AUTO.playDeck(x.id); else if(x.t==="tk") CR.play(x.id); else if(x.t==="co") openCours(x.id); else open({sg:x.id,ph:"sg",n:0,good:0}); }
window.JEU={hit(id,ok){ const v=J().ok; if(ok){ if(v[id]!==1) dayTick(.5); v[id]=1; } else if(v[id]===undefined) return; touchMeta(); }};
function sgView(){ const P=STRAT.PB[W.sg]; return '<div class="ex-top"><button type="button" class="btn sm" data-act="w-close" aria-label="Fermer">✕</button><b class="grow">Stratégie : '+esc(ST_SHORT[W.sg])+'</b></div><div class="card stack"><h3>Le déroulé</h3><ol class="sea-st">'+P.run.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div><div class="card stack"><h3>Si tu vois… alors</h3>'+P.sig.map(x=>'<div class="sgr"><span>'+esc(x[0])+'</span><span>'+esc(x[1])+'</span></div>').join("")+'</div><div class="card stack"><h3>Les pièges</h3><ol class="sea-st">'+P.trap.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div><button type="button" class="btn pri" data-act="w-sgok">C’est lu</button>'; }
function answer(cf){
  const q=qq(), ok=W.sel===q.a, real=ok&&cf!=="g", raw=W.q.raw, st=raw?0:TYPES[W.k].st, ms=W.ms; W.n++; if(ok) W.good++; W.real=real; W.cf=cf; W.right=ok; W.ph="r"; W.full=false;
  if(raw){ if(real) W.hp--; else if(!ok){ W.h--; W.miss[W.k]=1; } return real&&W.hp>0?after():draw(); }
  trAdd(W.k,ok,ok&&ms<=55000,ms); const o=mk(W.k); o.n=(o.n||0)+1; if(ok) o.ok=(o.ok||0)+1; if(W.q.hb) J().q[W.q.hb]=real?1:0; touchMeta();
  /* avec aide, une réussite ne prouve pas encore le niveau : seul le mode « Seul » compte pour la carte des types */
  if(W.g===3) SEA.lvUp(W.k,real);
  const docs=[]; if(!ok){ const key=W.q.id||"g-"+hashStr(q.q+"|"+q.c.join("|")).toString(36); docs.push(errAdd(Object.assign({k:key,src:W.boss?"Boss":"Jeu",st,type:W.k,kind:"faux",ch:W.sel,ms:Math.round(ms)},W.q.id?{q:W.q.id}:{g:{q:W.q.q,c:W.q.c,a:W.q.a,m:W.q.m,k:W.k,sc:W.q.sc||null,cube:W.q.cube||null,stack:W.q.stack||null,gk:W.q.gk||null}}))); }
  if(W.boss){ if(real) W.hp--; else if(!ok){ W.h--; W.miss[W.k]=1; } }
  else if(real){ W.ok++; W.bad=0; } else { if(W.g===3) W.ok=0; if(!ok) W.bad++; }
  save(docs); draw(); }
function after(){
  if(W.boss){ if(W.hp<=0) return bossEnd(true); if(W.h<=0) return bossEnd(false); W.late=false; bossQ(); W.ph="q"; return draw(); }
  const need=W.g===2?2:W.chk?2:3;
  if(W.ok>=need){ if(W.g===2) return stage(3); return end(true); }
  if(W.n>=MAXQ) return end(false);
  if(W.g===3&&W.bad>=2){ if(W.chk){ W.chk=false; const o=PF()[W.k]; if(o){ o.s=0; o.g=1; levels(); } W.g=1; W.st=0; W.bad=0; W.ok=0; W.ph="q"; touchMeta(); return draw(); } return stage(2); }
  W.q=nextQ(); W.sel=null; W.ph="q"; W.ms=0; W.st=0; W.h=0; draw(); }

/* schémas animés déjà dans l’appli */
const SCH={pct:"evol2",prop:"ratio",vit:"speedavg",deb:"work",moy:"moyb",pow:"pow",geo:"circle",denb:"comb",arith:"lastdigit","r-syllo":"syl"};
const steps=k=>RC[k].s;
function bar(){ const r=rest(), n=W.H; return '<div class="ex-top j-ex"><button type="button" class="btn sm" data-act="w-close" aria-label="Quitter le combat">✕</button><div class="grow"><div class="row"><b class="grow">'+esc(W.lv.name)+'</b><span class="j-h" role="img" aria-label="'+W.h+' cœurs sur '+n+'">'+Array.from({length:n},(_,x)=>'<i class="'+(x<W.h?"on":"")+'">♥</i>').join("")+'</span></div><div class="j-hp" style="grid-template-columns:repeat('+W.HP+',1fr)" role="img" aria-label="'+W.hp+' points de vie sur '+W.HP+'">'+Array.from({length:W.HP},(_,x)=>'<i class="'+(x<W.hp?"on":"")+'"></i>').join("")+'</div></div></div>'+(W.ph==="q"?'<div class="j-t"><span><i style="transform:scaleX('+r/lim()+')"></i></span><b>'+clock(r)+'</b></div>':"") ; }
function head(){ if(W.boss) return bar(); const N=["Regarde","Avec aide","Seul"]; return '<div class="ex-top"><button type="button" class="btn sm" data-act="w-close" aria-label="Quitter la leçon">✕</button><div class="grow pf-hd"><b>'+esc(TYPES[W.k].n)+'</b>'+(W.chk?'<span class="small muted">Contrôle : 2 justes de suite</span>':'<div class="pf-g">'+N.map((x,i)=>'<span class="'+(W.g===i+1&&W.ph!=="end"?"cur":W.g>i+1||W.ph==="end"&&W.win?"ok":"")+'"><i>'+(i+1)+'</i>'+x+'</span>').join("")+'</div>')+'</div></div>'; }
const dotsN=(n,t)=>'<span class="pf-d" role="img" aria-label="'+n+' sur '+t+'">'+Array.from({length:t},(_,i)=>'<i class="'+(i<n?"on":"")+'"></i>').join("")+'</span>';
function watch(){ const r=RC[W.k], L=COR.method(W.k).slice(1,-1), fin=W.st>=L.length, dots='<div class="cor-p">'+L.map((_,i)=>'<i class="'+(i<=W.st?"on":"")+'"></i>').join("")+'</div>', bk=W.st?'<button type="button" class="btn" data-act="w-back" aria-label="Étape d’avant">←</button>':'';
  return '<div class="pf-w">'+dots+'<div class="vz-ask l">'+rich(r.q)+'</div>'+(fin?COR.view({k:"Réponse",t:"",v:'<div class="vz-big"><span class="g">'+rich(r.a)+'</span></div>'+(r.cube?SPACE.foldBlock(r.cube.net,r.cube.s,r.cube.view.split("")):r.stack?SPACE.stackBlock(r.stack):"")+(SCH[W.k]?'<section class="card stack"><h3>Essaie toi-même</h3><p class="small muted">Change les nombres et regarde.</p><div class="auto"><div class="vhost" data-v="'+SCH[W.k]+'"></div></div></section>':"")}):COR.view(L[W.st]))+'</div><div class="cor-b pf-n"><div>'+bk+(fin?'<button type="button" class="btn pri" data-act="w-try">À moi, avec aide</button>':'<button type="button" class="btn pri" data-act="w-step">'+(W.st===L.length-1?"Voir la réponse":"Suite")+'</button>')+'</div></div>'; }
/* Aide pendant la question : un geste à la fois, et un indice pris dans la vraie solution */
function guide(q){ const S0=steps(W.k), H=splitSteps(q.m).slice(0,-1), i=Math.min(W.st,S0.length-1), hs=H.slice(0,W.h);
  return '<div class="pf-a"><div class="row"><span class="tiny">Étape '+(i+1)+' sur '+S0.length+'</span><span class="grow"></span>'+(i?'<button type="button" class="link" data-act="w-hp">Précédente</button>':'')+'</div><b>'+rich(S0[i][0])+'</b><p class="small muted">Dans l’exemple : '+rich(S0[i][1])+'</p>'+(hs.length?'<div class="mref">'+hs.map(x=>'<p>'+rich(x)+'</p>').join("")+'</div>':'')
   +'<div class="pf-ab">'+(i<S0.length-1?'<button type="button" class="btn sm" data-act="w-hn">C’est fait, suite</button>':'<span class="small muted">Maintenant, choisis ta réponse.</span>')+(W.h<H.length?'<button type="button" class="btn sm" data-act="w-hint">Donne-moi un indice</button>':'')+'<button type="button" class="link" data-act="w-ex">Revoir l’exemple</button>'+'</div></div>'; }
function ask(){ const q=qq(), R=q.raw?x=>x:rich, need=W.g===2||W.chk?2:3;
  let h=W.boss?"":'<div class="row pf-m"><span class="small muted grow">'+(W.g===2?"Réussis 2 questions avec aide":"Réussis "+need+" questions de suite")+'</span>'+dotsN(W.ok,need)+'</div>';
  if(W.ph==="q"){ const off=W.sel===null;
    return h+'<div class="qtext'+(W.q.tx?" sea-tx":q.raw?" raw":"")+'">'+R(q.q)+'</div>'+(W.g===2?guide(q):"")+'<div class="chs">'+q.c.map((c,i)=>'<button type="button" class="ch" data-act="w-sel" data-i="'+i+'" aria-pressed="'+(W.sel===i)+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+R(c)+'</span></button>').join("")+'</div>'
     +(q.raw?'':'<div class="sea-cf'+(off?" off":"")+'"><span>'+(off?"Choisis une réponse":"Tu es sûr ?")+'</span><div>'+[["s","Sûr"],["h","J’hésite"],["g","Au hasard"]].map(x=>'<button type="button" class="btn '+x[0]+'" data-act="w-ans" data-c="'+x[0]+'"'+(off?" disabled":"")+'>'+x[1]+'</button>').join("")+'</div></div>'); }
  const sel=q.c[W.sel];
  h+='<div class="sea-v '+(W.real?"ok":W.right?"wa":"ko")+'" role="status"><b>'+(W.boss?(W.real?(W.hp<=0?"Juste ! Le boss est battu.":"Juste ! Le boss perd un point de vie."):W.right?"Juste, mais au hasard : le boss n’a rien senti.":W.late?(W.kind==="g"?"Les 20 minutes sont finies.":"Temps fini : tu perds un cœur."):"Raté : tu perds un cœur."):W.real?"Juste.":W.right?"Juste, mais au hasard : ça ne compte pas.":"Faux. On regarde ensemble.")+'</b>'+(!W.boss&&W.g===3&&!W.real?'<span>Le compteur repart à zéro. C’est normal : on veut que tu réussisses à chaque fois.</span>':'')+'</div>';
  if(W.boss) h='<div class="j-hit '+(W.real?"hit":W.right?"":"ko")+'">'+mon(W.lv.m)+'</div>'+h;
  if(q.raw) COR.put({S:[{k:"La réponse",t:"",v:'<div class="vz-ask">'+q.q+'</div><div class="vz-an"><div class="g"><small>'+(W.right?"Bonne réponse":"Il fallait")+'</small>'+q.c[q.a]+'</div></div>',x:""}].concat(q.steps.length>1?q.steps.map((x,i)=>({k:"Étape "+(i+1)+" sur "+q.steps.length,t:"",v:COR.calc(x.replace(/<[^>]*>/g,"")),x})):[]),q:{k:""}},"",false);
  else COR.put({q,a:W.sel},W.k+W.n+q.q,!W.right);
  h+='<div class="card stack"><div class="qtext small">'+(q.tx||W.q.tx?rich(((/\*\*[\s\S]+?\*\*/.exec(q.q))||[q.q])[0]):R(q.q))+'</div>'+(q.raw?(W.right?'<div class="vz-an"><div class="g"><small>Bonne réponse</small>'+sel+'</div></div>':'<div class="pf-cmp"><div class="ko"><span>Ta réponse</span>'+(sel===undefined?"Aucune":sel)+'</div><div class="ok"><span>Bonne réponse</span>'+q.c[q.a]+'</div></div>')+(q.steps.length>1?COR.btn("Voir l’explication"):""):COR.answers(q,W.sel)+COR.btn(W.right?"Voir l’explication":"Revoir l’explication"))+'</div>';
  const nx=W.boss?(W.hp<=0?"Coup final !":W.h<=0?"Voir le résultat":"Question suivante"):W.ok>=need?(W.g===2?"Maintenant, tout seul":"Terminer"):W.g===3&&W.bad>=2?"Reprendre avec de l’aide":"Question suivante";
  return h+'<button type="button" class="btn pri pf-n" data-act="w-next">'+nx+'</button>'; }
const srcN=k=>k[2]===":"?(k[0]==="d"?AUTO.DECK[k.slice(3)].t:CR.T.find(x=>x.id===k.slice(3)).n):TYPES[k].n;
function done(){
  const L=levels(), c=curI(L), lv=L[c], s=lv?stepOf(lv):-1, nb=goBtn(L).replace("w-go","w-nx");
  if(W.boss){ const R=Object.keys(W.miss), up=W.first&&(!lv||lv.w>W.lv.w);
    return '<div class="card stack sea-mid j-end">'+(up?'<div class="j-hit">'+hero(lv?lv.w:5)+'</div><span class="eyebrow">Monde '+(W.lv.w+1)+' terminé</span><h2>Ton héros a grandi</h2>':'<div class="j-hit '+(W.win?"dead":"")+'">'+mon(W.lv.m)+'</div><h2>'+esc(W.lv.name)+(W.win?" est battu !":" a gagné")+'</h2>')
      +(W.win?star(W.st)+'<p>'+(W.first?(lv?(up?"Monde "+(lv.w+1)+" ouvert : "+WD[lv.w][0]+".":"Le niveau "+(c+1)+" est ouvert."):"Tu as fini le jeu !"):"Tu gardes ton meilleur score.")+'</p>':'<p class="muted">Il lui restait '+W.hp+' point'+(W.hp>1?"s":"")+' de vie. Il est fait pour être dur : perdre au premier essai est normal.</p>')+'<p class="small muted">'+W.good+' juste'+(W.good>1?"s":"")+' sur '+W.n+'</p></div>'
     +(!W.win&&!W.lv.r.w?'<div class="card stack"><h3>À refaire avant de retenter</h3><ol class="sea-st">'+R.map(k=>'<li><b>'+esc(srcN(k))+'</b></li>').join("")+'</ol></div>':'')
     +nb+'<button type="button" class="btn" data-act="w-close">Voir le chemin</button>'; }
  const o=PF()[W.k], here=lv&&lv.steps.some(x=>x.t==="ty"&&x.id===W.k);
  return '<div class="card stack sea-mid"><span class="eyebrow">'+esc(TYPES[W.k].n)+'</span><h2>'+(W.win?(o.s>=4?"C’est solide !":"Leçon réussie !"):"Pause : c’est assez pour cette fois")+'</h2><p class="muted">'+(W.win?(here&&s<0?"Toutes les étapes sont faites. Le boss est ouvert.":o.s>=4?"Tu as réussi à 4 moments différents.":"Je te le redonne dans "+WAIT[o.s]+" jour"+(WAIT[o.s]>1?"s":"")+", pour vérifier que c’est resté."):"12 questions, ça suffit. Reviens plus tard ou demain : tu reprendras avec de l’aide.")+'</p><p class="small muted">'+W.good+' juste'+(W.good>1?"s":"")+' sur '+W.n+'</p></div>'
   +'<div class="card stack"><h3>À garder en tête</h3><ol class="sea-st">'+steps(W.k).map(x=>'<li>'+rich(x[0])+'</li>').join("")+'</ol></div>'
   +(W.win?nb:"")+'<button type="button" class="btn" data-act="w-close">'+(W.win?"Voir le chemin":"Terminer")+'</button>'; }
function intro(){ const R={b:["12 bonnes réponses pour le battre.","3 erreurs et tu perds.","15 secondes par carte, 30 par calcul. Touche la réponse : ça part tout de suite."],t:["8 bonnes réponses pour le battre.","3 erreurs et tu perds.","80 secondes par question (100 pour un texte), sans aide."],g:["C’est un sous-test entier : 15 questions, 20 minutes en tout.","12 justes pour gagner. À la 4e erreur, tu perds.","Le chrono s’arrête pendant la correction."]}[W.kind];
  return '<div class="card stack sea-mid j-end"><div class="j-hit">'+mon(W.lv.m)+'</div><h2>'+esc(W.lv.name)+'</h2>'+(W.kind==="g"?'':'<p>'+W.T.map(k=>esc(srcN(k))).join(" · ")+'</p>')+'</div><div class="card stack"><ol class="sea-st">'+R.map(x=>'<li>'+x+'</li>').join("")+'</ol><p class="small muted">'+(W.kind==="b"?"Pas de feuille, pas de calculatrice.":"Prends une feuille. Pas de calculatrice.")+'</p></div><button type="button" class="btn pri" data-act="w-fight">Combattre</button>'; }
function draw(){ const ex=$("#ex"), keep=draw.keep&&ex.scrollTop; ex.innerHTML='<div class="ex-in sea pf'+(W.boss?' j-f':'')+'">'+(W.sg?sgView():head()+(W.ph==="end"?done():W.ph==="intro"?intro():W.g===1?watch():ask()))+'</div>'; ex.scrollTop=keep||0; draw.keep=false; if(window.AUTO) AUTO.mountVisIn(ex); }

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act^='w-']"); if(!b) return; const a=b.dataset.act.slice(2), reK=()=>{ const y=window.scrollY; render(); window.scrollTo(0,y); };
  if(a==="st"){ ST=+b.dataset.st; reK(); return; }
  if(a==="tg"){ const k=b.dataset.k, o=PF()[k]; if(!o) PF()[k]={t:Date.now(),s:0,due:0,g:0,n:0,ok:0}; else if(o.off||o.s>=4){ if(o.s>=4) o.s=0; o.off=false; o.due=0; } else o.off=true; o&&(o.t=Date.now()); levels(); touchMeta(); reK(); return; }
  const go=()=>{ const L=levels(), i=curI(L), lv=L[i]; if(!lv) return; if(lv.kind==="p"){ if(W) quit(); window.go("blancs"); return; } const x=stepOf(lv); if(x<0) return boss(i); const q=lv.steps[x]; if(W&&q.t!=="ty"&&q.t!=="sg") quit(); step(q); };
  if(a==="go"||a==="nx"){ go(); return; }
  if(a==="stp"){ const L=levels(), x=L[curI(L)].steps[+b.dataset.n]; if(x) step(x); return; }
  if(a==="one"){ start(b.dataset.k); return; }
  if(a==="boss"){ boss(+b.dataset.i); return; }
  if(!W) return;
  if(a==="close"){ if(W.ph==="end"&&location.hash!=="#jeu"){ quit(); location.hash="#jeu"; } else quit(); }
  else if(a==="sgok"){ JEU.hit("sg:"+W.sg,true); quit(); }
  else if(a==="fight"){ W.ph="q"; W.ms=0; draw(); }
  else if(a==="step"){ W.st++; draw(); }
  else if(a==="back"){ W.st--; draw(); }
  else if(a==="try"){ if(PF()[W.k]&&!PF()[W.k].off) PF()[W.k].g=2; stage(2); }
  else if(a==="sel"){ W.sel=+b.dataset.i; if(W.q.raw) return answer("s"); draw.keep=true; draw(); }
  else if(a==="hn"){ W.st++; draw.keep=true; draw(); } else if(a==="hp"){ W.st--; draw.keep=true; draw(); }
  else if(a==="ex"){ W.g=1; W.st=0; draw(); }
  else if(a==="hint"){ W.h++; draw.keep=true; draw(); }
  else if(a==="ans"&&W.ph==="q"&&W.sel!==null) answer(b.dataset.c);
  else if(a==="next"&&W.ph==="r") after();
});
window.PFA={act,weak,init,levels,curI,stepOf,boss,start,NAMES,mon,hero,J,BAG,BASE,best,get W(){return W;}}; /* exposé pour les tests */
})();
