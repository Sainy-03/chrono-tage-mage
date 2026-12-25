/* ================= Le prof : programme obligatoire du jour + duels =================
   Réglages : 5 h par jour au plus, tests complets le week-end, jours légers possibles, 500 au minimum.
   Les blocs sont dans dayPlan (app.js). Un bloc fini est noté dans S.meta.cal[jour][bloc]. S.meta.pr = {fat:{jour:1}, esc:{jour:1}, du:{type:[n,justes]}}. */
(function(){
const M=()=>S.meta, PR=()=>M().pr||(M().pr={}), dk=t=>dKey(t===undefined?Date.now():t), T=()=>today(), set=(o,k,v)=>{ (o[k]=o[k]||{}); return o[k]; };
const strict=()=>T()>=PROF0&&T()<EXAM, items=()=>dayPlan(T()).items;
function mark(k){ const c=M().cal||(M().cal={}), d=c[dk()]||(c[dk()]={}); if(!d[k]){ d[k]=true; touchMeta(); } }
/* Ce qui est fini aujourd’hui est gardé : demain, on doit encore le voir coché */
function sync(){ items().forEach(it=>{ if(it.k!=="test"&&itemDone(it,T())&&!((M().cal||{})[dk()]||{})[it.k]) mark(it.k); }); }
const fatN=()=>Object.keys(PR().fat||{}).filter(k=>new Date(k+"T12:00").getTime()>Date.now()-7*DAY).length;
const nextIt=()=>items().find(it=>!itemDone(it,T()));
const FREE=new Set(["accueil","jeu","faibles","calendrier","score","suivi","guide","erreurs"]);
function locked(r){ if(!strict()||FREE.has(r)||(PR().esc||{})[dk()]) return false; const n=nextIt(); if(!n||dayState(T()).ok) return false; return !(r==="blancs"&&(n.k==="test"||RUNSAVED())); }
function pageLock(){ const n=nextIt(), L=items(), d=L.filter(i=>itemDone(i,T())).length; APP().innerHTML='<section class="card stack sea-mid"><h1>D’abord ton travail du jour</h1><p>'+d+' bloc'+(d>1?"s":"")+' sur '+dayState(T()).min+' pour le minimum. Cette page s’ouvre juste après.</p><button type="button" class="btn pri" data-act="y-go">'+esc(n.l)+'</button><button type="button" class="link" data-act="y-esc">Ouvrir quand même (je le note)</button></section>'; }

/* ---------- Lancer un bloc ---------- */
function run(it){ const k=it.k; if(k==="calc"){ if(AUTO.daily()) fire("a-daily"); else CR.play(CR.T.map(t=>[((M().cr||{})[t.id]||{}).b||0,t.id]).sort((a,b)=>a[0]-b[0])[0][1]); } else if(k==="duel") duel(); else if(k==="jeu") go("jeu"); else if(k==="err") fire("review",new Date(T()).getDay()===0||T()<ERR1?{}:{n:8}); else if(k==="vit") fire("mini",{st:it.st}); else if(k==="sea") fire(SEA.act||"z-go"); else if(k==="test") go("blancs"); else if(k==="memo") fire("a-daily"); }
function fire(a,d){ const b=document.createElement("button"); b.dataset.act=a; Object.assign(b.dataset,d||{}); b.hidden=true; document.body.appendChild(b); b.click(); b.remove(); }

/* ---------- Le mot du prof : une seule remarque, la plus utile ---------- */
function word(){
  const D=(window.AUTO&&AUTO.state().days)||{}, hot=Math.max(D[dk()]||0,D[dk(addD(T(),-1))]||0), full=Object.values(S.att).filter(a=>!a.del&&a.done&&a.first&&a.full!==false), y=addD(T(),-1), du=PR().du||{}, dn=Object.values(du).reduce((s,x)=>s+x[0],0), dg=Object.values(du).reduce((s,x)=>s+x[1],0), s3=((M().diag||{}).st||{})[3];
  const S0=dayState(T());
  if(S0.all) return "Tout est coché. Tu t’arrêtes là : dormir fixe ce que tu as appris.";
  if(S0.ok) return "Minimum fait : ta série continue. Toute l’appli est ouverte. Encore un peu d’énergie ? Fais le bloc suivant.";
  if(T()>PROF0&&!S0.d&&Object.keys(M().cal||{}).length){ /* rien à rattraper pour quelqu’un qui commence */ let v=0; for(let u=y;u>=PROF0&&!dayState(u).d;u=addD(u,-1)) v++; if(v) return (v>1?"Tu n’as rien fait depuis "+v+" jours.":"Hier, tu n’as rien fait.")+" Ce n’est pas grave si tu reprends maintenant. On ne rattrape rien : fais seulement le premier bloc, "+S0.L[0].min+" minutes.";
    if(!dayState(y).ok) return "Hier, tu étais sous le minimum. Aujourd’hui, tu le finis. Sans exception."; }
  if(hot>150) return hot.toLocaleString("fr-FR")+" cartes en un jour, c’est trop. Ça fatigue et ça rapporte peu de points. 20 cartes suffisent. Le reste du temps : des questions du test.";
  if(!full.length) return "Tu n’as encore aucun vrai score. Le premier test complet, samedi, donnera ton vrai point de départ.";
  if(dn>=20&&dg/dn<.75) return "Duels : "+dg+" justes sur "+dn+". Tu choisis encore à l’instinct. Applique la question-clé avant de toucher.";
  if(s3&&s3[1]/s3[0]<.5) return "Ton Raisonnement était à "+s3[1]+" sur "+s3[0]+". Tu hésites entre deux réponses : les duels sont faits pour ça.";
  return "Vise 500 d’abord, 600 ensuite. Un point gagné sur une erreur corrigée vaut dix questions faciles."; }

/* ---------- Carte de l’accueil ---------- */
/* Barre des paliers : un segment par palier, rempli bloc par bloc */
const tierBar=S=>{ let a=0; return '<div class="tiers" role="img" aria-label="'+S.d+' blocs faits sur '+S.n+'">'+S.T.map((x,i)=>{ const w=x-a, f=Math.max(0,Math.min(w,S.d-a)), ok=S.d>=x; a=x; return '<div class="'+(ok?"ok":"")+'" style="flex:'+w+'"><i><u style="width:'+100*f/w+'%"></u></i><span>'+(ok?"✓ ":"")+TIERN(S.n)[i]+'</span></div>'; }).join("")+'</div>'; };
const hm=m=>m>=60?Math.floor(m/60)+" h"+(m%60?" "+String(m%60).padStart(2,"0"):""):m+" min";
window.profCard=function(){
  sync(); const S=dayState(T()), L=S.L; if(!L.length) return ""; const st=strict(), n=nextIt(), left=L.filter(i=>!itemDone(i,T())).reduce((s,i)=>s+i.min,0), last=S.d?L.filter(i=>itemDone(i,T())).pop():null, fat=(PR().fat||{})[dk()];
  const man=n&&(n.k==="livre"||n.k==="sleep"), nx=S.T.find(x=>x>S.d), need=nx?L.filter(i=>!itemDone(i,T())).slice(0,nx-S.d).reduce((s,i)=>s+i.min,0):0, tn=nx?TIERN(S.n)[S.T.indexOf(nx)].toLowerCase():"";
  return (n?'<section class="go"><p class="go-w">'+esc(word())+'</p><div class="go-n"><span>'+(S.d?"Bloc suivant":"Commence par ça")+' · '+hm(n.min)+'</span><h2>'+esc(n.l)+'</h2>'+(n.d?'<p>'+esc(n.d)+'</p>':'')+'</div>'+(man?'<button type="button" class="btn" data-act="y-man" data-k="'+n.k+'">C’est fait</button>':'<button type="button" class="btn" data-act="y-go">Commencer</button>')+'</section>'
      :'<section class="card stack prf"><h2>Journée complète</h2><p>'+esc(word())+'</p></section>')
   +'<section class="card stack prf"><div class="row"><h3 class="grow">Ta journée</h3><span class="small muted">'+(nx?"encore "+hm(need)+" pour « "+tn+" »":"tout est fait")+'</span></div>'+tierBar(S)
   +'<ol class="prf-l">'+L.map(i=>{ const d=itemDone(i,T()), c=i===n, tap=!d&&i.k!=="livre"&&i.k!=="sleep"; return '<li class="'+(d?"ok":c?"now":"")+'"><i>'+(d?"✓":"")+'</i>'+(tap?'<button type="button" class="grow" data-act="y-run" data-k="'+i.k+'"><b>'+esc(i.l)+'</b></button>':'<span class="grow"><b>'+esc(i.l)+'</b></span>')+'<em>'+hm(i.min)+'</em></li>'; }).join("")+'</ol>'
   +(n&&last&&st?'<p class="small muted">Bloc fini ? Pause de '+(last.min>=45?15:5)+' min, loin du téléphone. Puis tu reprends.</p>':'')
   +(n&&st&&!fat&&L.length>4?(fatN()<2?'<button type="button" class="link" data-act="y-fat">Trop fatigué : garder 3 blocs ('+(2-fatN())+' fois cette semaine)</button>':'<p class="small muted">Tu as déjà pris tes 2 journées courtes de la semaine.</p>'):'')+'</section>'; };

/* ---------- La route : seulement ce qui est prouvé ----------
   Prouvé = réussi dans un test fait pour la première fois, au chrono (test complet, sous-test de 20 min ou test d’un livre). L’entraînement, les cartes et le jeu ne comptent pas.
   Le diagnostic et les tests express servent seulement à dire quel sous-test travailler : aucune case ne s’allume avec eux. */
const SURE=540, real=()=>Object.values(S.att).filter(a=>!a.del&&a.first&&a.done).sort((a,b)=>b.d-a.d), fulls=()=>real().filter(a=>a.full!==false);
function ev(s){
  let w=0, c=0; real().forEach((a,r)=>{ const x=a.st&&a.st[s]; if(!x||!x.n||(a.seen&&a.seen.indexOf(s)>=0)) return; const k=Math.pow(.75,r); w+=k; c+=k*x.c/15; });
  if(w) return {n:Math.floor(15*c/w+1e-9),ok:1,h:15*c/w};
  let n=0, g=0; const d=((M().diag||{}).st||{})[s]; if(d){ n+=d[0]; g+=d[1]; } (M().exp||[]).slice(-5).forEach(x=>{ n+=x.n; g+=x.c[s-1]; }); return {n:0,ok:0,h:n?15*g/n:0}; }
/* Probabilité d’atteindre un score si le test était aujourd’hui. Trois hasards : on connaît mal ton niveau (peu de tests), 90 questions c’est court, et mes tests ne sont pas calibrés sur le vrai (± 20 points tant qu’aucun test de livre n’est fait). */
const phi=z=>{ const t=1/(1+.2316419*Math.abs(z)), d=.3989423*Math.exp(-z*z/2), p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274)))); return z>0?1-p:p; };
function odds(goal){ const E=estimate(); if(!E) return null; const F=fulls(), N=15*F.reduce((a,_,r)=>a+Math.pow(.75,r),0); let v=F.some(a=>a.k==="x")?2.25:9; for(let s=1;s<=6;s++){ const p=(E.per[s]*N+1)/(N+2); v+=15*p*(1-p)+225*p*(1-p)/N; } return phi((E.correct-(goal*.15-.5))/Math.sqrt(v)); }
const pct=p=>p<.05?"moins de 5 %":p>.95?"plus de 95 %":"environ "+Math.round(p*20)*5+" %";
function proof(){ const F=fulls().slice(0,3); let run=0; for(const a of fulls()){ if(attScore(a).score>=SURE) run++; else break; } run=Math.min(3,run); const L=F.slice(0,run); return {run,book:L.some(a=>a.k==="x"),low:run===3&&L.every(a=>[1,2,3,4,5,6].every(s=>a.st[s].c>=10))}; }
window.roadCard=function(full){
  const o={}; for(let s=1;s<=6;s++) o[s]=ev(s); const tot=Object.values(o).reduce((a,x)=>a+(x.ok?x.n:0),0), low=[1,2,3,4,5,6].sort((a,b)=>o[a].h-o[b].h)[0], P=odds(500), P6=odds(600), nf=fulls().length, R=proof(), li=(ok,t,d)=>'<li class="'+(ok?"ok":"")+'"><i>'+(ok?"✓":"")+'</i><span><b>'+t+'</b><span>'+d+'</span></span></li>';
  return '<section class="card stack road"><h3>Ta route vers 500, puis 600</h3><p class="road-n"><b>'+tot+'</b> / 90 questions prouvées</p>'
   +'<div class="odds"><div><span>Chance d’avoir 500 ou plus</span><b>'+(P===null?"inconnue":pct(P))+'</b></div><div><span>Chance d’avoir 600</span><b>'+(P6===null?"inconnue":pct(P6))+'</b></div></div>'
   +'<p class="small muted">'+(P===null?'Tu n’as fait aucun test complet. Personne ne peut te donner un chiffre honnête avant.':'Si le test était aujourd’hui.'+(nf<3?' Seulement '+nf+' test'+(nf>1?"s":"")+' : ce chiffre peut encore beaucoup bouger.':''))+'</p>'
   +'<div class="road-g">'+[1,2,3,4,5,6].map(s=>'<button type="button" data-act="y-st" data-st="'+s+'" aria-label="'+esc(ST_SHORT[s])+' : '+(o[s].ok?o[s].n+" sur 15":"pas encore mesuré")+'. Travailler ce sous-test"><span>'+esc(ST_SHORT[s])+'</span><i aria-hidden="true">'+Array.from({length:15},(_,i)=>'<u'+(i<o[s].n?' class="on"':'')+'></u>').join("")+'</i><b class="'+(o[s].ok?"":"no")+'">'+(o[s].ok?o[s].n:"?")+'</b></button>').join("")+'</div>'
   +'<p class="small">'+([1,2,3,4,5,6].some(s=>!o[s].ok)?'« ? » = pas encore mesuré en test. ':'')+(o[low].ok||M().diag||(M().exp||[]).length?(o[low].ok?'Ton point le plus faible':'D’après ton petit diagnostic, le plus faible')+' : <b>'+esc(ST_SHORT[low])+'</b>. ':'')+'Touche une ligne pour la travailler.</p>'
   +(full?'<h3>Pour être presque sûr d’avoir 500</h3><ol class="sure">'+li(R.run===3,'3 tests complets de suite à '+SURE+' ou plus','Pour l’instant : '+R.run+' sur 3. Un test refait ne compte pas.')+li(R.book,'Dont 1 test d’un livre ou de la FNEGE','Mes tests ne sont pas calibrés sur le vrai. Il faut une preuve extérieure.')+li(R.low,'Aucun sous-test sous 10 sur 15','Dans ces 3 tests. Un trou dans un sous-test peut tout faire tomber.')+'</ol><details class="small"><summary>Pourquoi '+SURE+' et pas 500 ?</summary><p>Le même jour, au même niveau, ton score peut bouger d’environ 25 points par hasard. Si ton niveau est exactement 500, tu as une chance sur deux de passer dessous. Avec trois tests à '+SURE+', tu as environ 9 chances sur 10 d’avoir 500.</p></details><details class="small"><summary>Et 600 ?</summary><p>600, c’est 90 bonnes réponses sur 90. Même quelqu’un qui répond juste 99 fois sur 100 ne fait 90 sur 90 qu’environ 4 fois sur 10. Personne ne peut en être sûr. Viser 600 sert à dépasser 500 avec de la marge.</p></details><details class="small"><summary>Comment c’est calculé ?</summary><p>On compte seulement les tests faits pour la première fois, au chrono. Les récents comptent plus. L’entraînement, les cartes et le jeu ne comptent pas. La chance tient compte du hasard des 90 questions, du petit nombre de tests et de la différence possible entre mes tests et le vrai. C’est un calcul, pas une promesse.</p></details>'
     :'<button type="button" class="btn" data-go="score">Ce qu’il faut pour être sûr</button>')+'</section>'; };

/* ---------- Deux passages avant la fin des dossiers ----------
   Sources officielles lues le 25 déc. 2026 : tagemage.fr (règlement et FAQ), concours.skema.edu (FAQ AST), em-lyon.com (fin des candidatures). Le 9 avril pour emlyon vient de guides privés : non confirmé. */
window.twoCard=function(){ if(T()>new Date(2027,3,12).getTime()) return ""; const st=(c,d,t,x)=>'<li class="'+c+'"><i></i><div><b>'+d+'</b><span>'+t+(x?'<br>'+x:'')+'</span></div></li>';
  return '<section class="card stack"><h3>Tu as 2 chances, pas une seule</h3><p class="small">Tu peux passer le test une fois par trimestre. Les écoles reçoivent ton meilleur score : un mauvais passage ne te pénalise pas.</p><ol class="two-l">'
   +st("a","4 mars","1er passage","")+st("","12 mars","Fin des candidatures emlyon","Même si tu n’as pas encore ton score")+st("","5 avril, midi","Fin des inscriptions SKEMA, session 3","La session 2 ferme le 16 février : trop tôt pour ton test de mars")+st("a","Début avril","2e passage possible","SKEMA accepte les tests jusqu’au 12 avril, midi. emlyon : date à demander à l’école")+'</ol><p class="small"><b>À faire :</b> cherche une session début avril. Réserve ta place dès qu’elle ouvre.</p><p class="tiny muted">Vérifié le 25 décembre 2026 sur les sites de la FNEGE, de SKEMA et d’emlyon. Des guides privés parlent du 9 avril pour emlyon : je ne l’ai pas trouvé sur le site de l’école.</p><div class="row"><a class="btn" href="https://www.tagemage.fr/session/fnege-france" target="_blank" rel="noopener noreferrer">Sessions FNEGE</a><a class="btn" href="https://concours.skema.edu/faq?pcKey=ast" target="_blank" rel="noopener noreferrer">FAQ SKEMA</a><a class="btn" href="https://em-lyon.com/en/student/master-in-management/ast" target="_blank" rel="noopener noreferrer">Page emlyon</a></div></section>'; };

/* ---------- Duels : il reste deux réponses, une seule est la bonne ---------- */
const KEYQ={"r-affaiblir":"Laquelle casse le lien entre la preuve et la conclusion ?","r-renforcer":"Laquelle enlève un doute entre la preuve et la conclusion ?","r-hyp":"Dis le contraire de chacune. Laquelle fait tomber l’argument ?","r-concl":"Laquelle est obligée par le texte ? Méfie-toi de « tous » et « jamais ».","r-faille":"Dis la faute en 5 mots. Laquelle colle ?","r-paral":"Remplace par A et B. Laquelle garde le même ordre ?","r-syllo":"Peux-tu imaginer un cas où elle est fausse ? Alors elle tombe.","r-deduc":"Suis la flèche. Elle ne remonte jamais.","r-menteur":"Teste chaque nom. Combien de phrases deviennent vraies ?","r-ordre":"Place chaque nom dans ta file. Lequel tient ?"};
const RK=["r-affaiblir","r-hyp","r-concl","r-renforcer","r-syllo","r-deduc","r-paral","r-faille","r-menteur","r-ordre"], GOOD=8, CAP=16;
let U=null;
function build(){
  const mine=shuffle(Object.values(S.err).filter(e=>!e.del&&!e.done&&TYPES[e.type]&&TYPES[e.type].st===3&&e.ch!=null)).slice(0,3).map(e=>{ const q=e.q?Q[e.q]:e.g?genQ(e.g):null; return q&&e.ch!==q.a?{q,b:e.ch,own:1}:null; }).filter(Boolean), du=PR().du||{};
  const ks=shuffle(RK.slice()).sort((a,b)=>{ const r=k=>du[k]&&du[k][0]?du[k][1]/du[k][0]:.5; return r(a)-r(b); }), L=mine.slice(); let i=0;
  while(L.length<CAP&&i<200){ const k=ks[i++%ks.length]; let q; if(i<=10&&HB[k]) q=genQ(hbQ(k,ri(0,HB[k].length-1))); else { const x=SEA.makeQ(k,3); if(!x||x.id) continue; q=genQ(x); } if(L.some(x=>x.q.q===q.q)) continue; const w=q.c.map((_,j)=>j).filter(j=>j!==q.a), hard=w.filter(j=>!/^On ne peut/.test(q.c[j])); L.push({q,b:pick(hard.length?hard:w)}); }
  return L; }
function duel(){ U={L:build(),i:0,ok:0,sel:null}; order(); $("#ex").hidden=false; document.body.style.overflow="hidden"; draw(); }
function order(){ const x=U.L[U.i]; U.sel=null; if(x) U.o=shuffle([x.q.a,x.b]); }
function quit(){ U=null; $("#ex").hidden=true; document.body.style.overflow=""; render(); }
function draw(){
  const ex=$("#ex"), x=U.L[U.i], fin=!x||(U.sel===null&&U.ok>=GOOD); let h='<div class="ex-in sea duel"><div class="ex-top"><button type="button" class="btn sm" data-act="y-x" aria-label="Quitter">✕</button><b class="grow">Duel de Raisonnement</b><span class="small muted">'+U.ok+' / '+GOOD+'</span></div>';
  if(fin){ const w=U.ok>=GOOD; if(w) mark("duel"); h+='<div class="card stack sea-mid"><h2>'+(w?"Bloc réussi":"Pas encore")+'</h2><p>'+U.ok+' justes sur '+U.i+'.</p><p class="muted">'+(w?"Au test, fais pareil : quand il reste deux réponses, pose la question-clé.":"Il faut "+GOOD+" justes. Fais une pause de 5 min, puis recommence.")+'</p></div><button type="button" class="btn pri" data-act="y-x">'+(w?"Terminer":"Retour")+'</button>'; }
  else { const q=x.q; h+='<span class="tiny muted">'+esc(TYPES[q.k].n)+(x.own?" · tu l’avais ratée":"")+'</span><div class="qtext">'+rich(q.q)+'</div><div class="duel-k"><span>Question-clé</span><b>'+esc(KEYQ[q.k]||"Laquelle est prouvée par le texte ?")+'</b></div>';
    if(U.sel===null) h+='<div class="duel-c">'+U.o.map(j=>'<button type="button" class="btn" data-act="y-pick" data-i="'+j+'">'+rich(q.c[j])+'</button>').join('<span>ou</span>')+'</div>';
    else h+='<div class="sea-v '+(U.sel===q.a?"ok":"ko")+'" role="status"><b>'+(U.sel===q.a?"Juste.":"Faux. L’autre était la bonne.")+'</b></div>'+COR.answers(q,U.sel)+COR.btn(U.sel===q.a?"Voir l’explication":"Revoir l’explication")+'<button type="button" class="btn pri" data-act="dnext" data-duel="1">Duel suivant</button>'; }
  ex.innerHTML=h+'</div>'; ex.scrollTop=0; }
document.addEventListener("click",e=>{
  const nx=e.target.closest('[data-duel]'); if(nx&&U){ e.stopImmediatePropagation(); U.i++; order(); draw(); return; }
  const b=e.target.closest("[data-act^='y-']"); if(!b) return; const a=b.dataset.act.slice(2);
  if(a==="go"){ const n=nextIt(); if(n) n.k==="livre"||n.k==="sleep"?go("accueil"):run(n); }
  else if(a==="run"){ const it=items().find(i=>i.k===b.dataset.k); if(it) run(it); }
  else if(a==="st"){ VIEW.rst=+b.dataset.st; go("revision"); }
  else if(a==="man"){ mark(b.dataset.k); render(); }
  else if(a==="fat"){ (PR().fat=PR().fat||{})[dk()]=1; touchMeta(); render(); toast("Journée courte : 3 blocs. Ce soir, couche-toi tôt."); }
  else if(a==="esc"){ (PR().esc=PR().esc||{})[dk()]=1; touchMeta(); render(); }
  else if(a==="x") quit();
  else if(a==="pick"&&U&&U.sel===null){ const q=U.L[U.i].q; U.sel=+b.dataset.i; const ok=U.sel===q.a, d=PR().du||(PR().du={}), r=d[q.k]||(d[q.k]=[0,0]); r[0]++; if(ok){ r[1]++; U.ok++; } touchMeta(); draw(); COR.put({q,a:U.sel},"duel"+U.i+q.q,!ok); }
},true);
window.PROF={ev,odds,proof,mark,locked,pageLock,duel,build,run,nextIt,word,get U(){return U;}};
})();
