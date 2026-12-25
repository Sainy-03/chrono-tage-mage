/* ================= Séance guidée : un seul bouton, tout le reste est choisi pour toi =================
   Échauffement → rappel de mémoire → erreurs dues → questions nouvelles mélangées → bilan.
   Principes : récupération espacée, entrelacement, exemple résolu puis à toi, sûreté de réponse, question jumelle après une erreur, niveaux par type (juste d’abord, vite ensuite). */
(function(){
const M=()=>S.meta, KS=Object.keys(TYPES).filter(k=>TYPES[k].st>=1&&TYPES[k].st<=6&&!TYPES[k].mm&&k!=="x-autre");
const PLAN={10:{calc:3,rap:6,err:2,nw:4,ex:1},20:{calc:5,rap:10,err:4,nw:8,ex:2},40:{calc:6,rap:15,err:7,nw:16,ex:3}};
const LIM=[0,120,80,55,55], LVN=["pas commencé","niveau 1 · juste","niveau 2 · 80 s","niveau 3 · 55 s","maîtrisé"];
const STEP={note:["Hier","#8b5cf6"],calc:["Échauffement","var(--accent)"],rap:["Rappel","#8b5cf6"],err:["Tes erreurs","var(--warn)"],nw:["Nouveau","var(--good)"],diag:["Diagnostic","var(--accent)"]};
const IC={calc:'<path d="M5 12h6M8 9v6M14 9l5 5M19 9l-5 5"/>',rap:'<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/>',err:'<path d="M6 6l12 12M18 6 6 18"/>',nw:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',fin:'<path d="M5 12l4 4 10-10"/>'};
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>';
const vib=ms=>{ try{ if(navigator.vibrate) navigator.vibrate(ms); }catch(e){} };

/* ---------- Niveaux par type ---------- */
const LV=()=>M().lv||(M().lv={}), lvOf=k=>LV()[k]?LV()[k].l:0;
/* Monte avec 4 réussites sur les 5 dernières au niveau en cours ; redescend après 2 échecs de suite. Un coup de chance ne compte pas. */
function lvUp(k,good){
  if(!TYPES[k]||TYPES[k].mm) return 0; const o=LV()[k]||(LV()[k]={l:1,r:""}), b=o.l; o.r=(o.r+(good?"1":"0")).slice(-5); o.t=Date.now();
  if(o.r.split("1").length-1>=4&&o.l<4){ o.l++; o.r=""; } else if(o.r.endsWith("00")&&o.l>1){ o.l--; o.r=""; }
  return o.l-b;
}
const mastery=()=>{ const s=KS.reduce((a,k)=>a+Math.max(0,lvOf(k)-1),0); return {s,max:KS.length*3,p:s/(KS.length*3),done:KS.filter(k=>lvOf(k)===4).length}; };

/* ---------- Fabriquer les questions ---------- */
const gensOf=(k,h)=>Object.keys(GEN).filter(g=>GEN[g].k===k&&(h||!GEN[g].h));
const tryGen=g=>{ for(let i=0;i<40;i++){ try{ return Object.assign({kind:"q",k:GEN[g].k,gk:g},GEN[g].f()); }catch(e){} } return null; };
function makeQ(k,l){
  if((k==="l-cube"||k==="l-cpt")&&Math.random()<.15){ const q=pick(A3.filter(q=>q.k===k)); return q?{kind:"q",k,id:q.id}:null; }
  let g=gensOf(k,l>=3); if(l>=3){ const h=g.filter(x=>GEN[x].h); if(h.length&&Math.random()<.6) g=h; }
  return g.length?tryGen(pick(g)):null;
}
/* Question jumelle : même mécanique, autres nombres */
const sig=t=>String(t).replace(/[\d\s.,+−\-%/]+/g,"");
function twin(o){
  const gs=o.gk&&GEN[o.gk]?[o.gk]:gensOf(o.k,true); let any=null;
  for(let i=0;i<80&&gs.length;i++){ const t=tryGen(gs[i%gs.length]); if(!t||t.q===o.q) continue; if(sig(t.q)===sig(o.q)) return t; any=any||t; }
  return any;
}
const qOf=it=>it.id?Q[it.id]:Object.assign(genQ(it),{s:it.tx?80:LIM[Math.max(2,it.l||2)]});
/* Choix des types : fragiles d’abord, tous les sous-tests représentés, jamais deux fois le même sous-test de suite, une question plus facile pour finir */
function chooseTypes(n){
  const T=typeStats(), W=KS.map(k=>{ const l=lvOf(k), t=T[k]||{}; return {k,st:TYPES[k].st,l,w:(l===4?.25:l===0?.9:1.4)+(t.status==="weak"?2:0)+Math.min(3,(t.err||0)*.6)+(t.age>=7?.7:0)+(window.PFA&&PFA.act().includes(k)?1:0)}; });
  const out=[], cnt={}; let last=0;
  for(let i=0;i<n;i++){ const max=Math.ceil(n/6)+(n<6?0:1), C=W.filter(x=>x.st!==last&&!out.includes(x)&&(cnt[x.st]||0)<max); const P=C.length?C:W.filter(x=>!out.includes(x)); let r=Math.random()*P.reduce((a,x)=>a+x.w,0), c=P[P.length-1]; for(const x of P){ r-=x.w; if(r<=0){ c=x; break; } } out.push(c); cnt[c.st]=(cnt[c.st]||0)+1; last=c.st; }
  let e=-1; out.forEach((x,i)=>{ if(e<0||x.l>out[e].l) e=i; }); if(e>=0&&out[e].l>=2&&e<out.length-1){ const c=out.splice(e,1)[0]; if(!out.length||out[out.length-1].st!==c.st) out.push(c); else out.splice(e,0,c); }
  return out;
}

/* ---------- Construire la séance ---------- */
const errOk=e=>e&&!e.del&&!e.done&&((e.q&&Q[e.q])||e.g);
function counts(min){ const P=PLAN[min], due=dueErrs().filter(errOk).length; return {calc:P.calc,rap:P.rap,err:Math.min(P.err,due),nw:P.nw+(due<P.err?Math.ceil((P.err-due)/2):0)}; }
/* Cartes dues et nouvelles ; s’il en manque, on complète avec les cartes jamais vues, dans l’ordre des paquets (les bases d’abord) */
function cards(n){
  const L=AUTO.dailyItems().slice(0,n), has=new Set(L.map(x=>x.k));
  for(const d of AUTO.DECKS){ if(L.length>=n) break; if(d.gen) continue; let q=0; d.cards.forEach((c,i)=>{ const k=d.id+"#"+i; if(L.length<n&&q<3&&!AUTO.ST.cards[k]&&!has.has(k)){ L.push({k,c}); has.add(k); q++; } }); }
  return L.map(x=>({kind:"card",key:x.k,c:x.c}));
}
function build(min){
  const P=PLAN[min], C=counts(min), L=[], add=(st,a)=>a.forEach(x=>{ if(x){ x.step=st; L.push(x); } });
  if(M().sn&&M().sn.x&&dKey(M().sn.t)!==dKey(Date.now())) add("note",[{kind:"note",x:M().sn.x,t:M().sn.t}]);
  if(window.CR){ const cx=M().cx||{}, sc=t=>cx[t.id]?cx[t.id][1]/cx[t.id][0]:.5; add("calc",shuffle(CR.T).sort((a,b)=>sc(a)-sc(b)+(Math.random()-.5)*.6).slice(0,C.calc).map(t=>Object.assign({kind:"calc",t:t.id},t.g()))); }
  const rp=window.RAP?RAP.pick(Math.round(C.rap*.3)).map(x=>({kind:"rap",x})):[], cd=window.AUTO?cards(C.rap-rp.length):[];
  add("rap",shuffle(rp.concat(cd)));
  const seen={}; add("err",shuffle(dueErrs().filter(errOk)).sort((a,b)=>(b.hits||1)-(a.hits||1)).filter(e=>{ seen[e.type]=(seen[e.type]||0)+1; return seen[e.type]<=3; }).slice(0,C.err).map(e=>{
    /* dès la 2e révision, on change les nombres : on vérifie la méthode, pas le souvenir de la réponse */
    const o=e.q?{kind:"q",k:Q[e.q].k,id:e.q}:Object.assign({kind:"q"},e.g), t=e.g&&(e.step||0)>=1?twin(e.g):null; return Object.assign(t||o,{ek:e.k,l:2}); }));
  let ex=0; add("nw",[].concat(...chooseTypes(C.nw).map(t=>{ const q=makeQ(t.k,t.l||1); if(!q) return []; q.l=Math.max(1,t.l);
    if(!t.l&&q.gk&&TYPES[t.k].st!==1&&TYPES[t.k].st!==5&&ex<P.ex){ const x=twin(q); if(x){ ex++; return [{kind:"ex",k:t.k,q:x},q]; } } return [q]; })));
  return L;
}
function buildDiag(){
  const L=[]; [1,2,3,4,5,6].forEach(st=>shuffle(KS.filter(k=>TYPES[k].st===st)).slice(0,5).forEach((k,i)=>{ const q=makeQ(k,i<3?1:3); if(q){ q.step="diag"; q.l=2; q.st=st; L.push(q); } }));
  const by=[1,2,3,4,5,6].map(s=>L.filter(x=>x.st===s)); return [].concat(...[0,1,2,3,4].map(i=>by.map(b=>b[i]).filter(Boolean)));
}

/* ---------- Déroulement ---------- */
let SE=null;
function open(L,o){ if(!L.length){ toast("Rien à lancer pour l’instant."); return; } SE=Object.assign({L,i:0,ms:0,ph:"q",sel:null,ok:0,n:0,combo:0,best:0,ups:[],miss:[],conf:{},t0:Date.now(),st:{}},o); $("#ex").hidden=false; document.body.style.overflow="hidden"; clearInterval(open.iv); open.last=Date.now(); open.iv=setInterval(tickS,250); draw(); }
function tickS(){ const n=Date.now(); if(SE&&SE.ph==="q"&&!document.hidden) SE.ms+=Math.min(2000,n-open.last); open.last=n; if(!SE) return;
  const r=$("#ring"); if(r){ const it=SE.L[SE.i], lim=(it.tx?150:it.kind==="calc"?20:LIM[it.l||2])*1000; $(".fg",r).setAttribute("stroke-dasharray",(Math.min(1,SE.ms/lim)*113).toFixed(1)+" 113"); r.classList.toggle("over",SE.ms>lim); $("#ringt").textContent=secs(SE.ms)+" s"; }
  if(SE.rest){ const l=Math.max(0,SE.rest-n), e=$("#srest"); if(e) e.textContent=mmss(l/1000); if(!l){ SE.rest=0; vib(60); draw(); } } }
function log(partial){ /* trace de la journée : série, programme du calendrier */
  const d=dKey(Date.now()), D=M().sea||(M().sea={}), o=D[d]||(D[d]={n:0,ok:0,s:0}); o.n+=SE.n; o.ok+=SE.ok; o.s+=Math.round((Date.now()-SE.t0)/1000); if(!partial) o.f=1;
  if(!partial&&SE.min>=20&&today()<PROF0){ const c=(M().cal||(M().cal={})); const x=c[d]||(c[d]={}); x.err=x.st=x.mini=true; }
  if(SE.diag&&!partial) M().diag={t:Date.now(),st:SE.st};
  touchMeta(); SE.logged=true;
}
function close(){ if(SE&&!SE.logged&&SE.n) log(true); SE=null; clearInterval(open.iv); $("#ex").hidden=true; document.body.style.overflow=""; render(); }
function next(){ SE.i++; SE.ms=0; SE.ph="q"; SE.sel=null; SE.res=null; open.last=Date.now(); if(SE.i>=SE.L.length&&!SE.logged){ log(false); vib([30,60,30]); } draw(); }
const goodCount=ok=>{ SE.n++; if(ok){ SE.ok++; SE.combo++; SE.best=Math.max(SE.best,SE.combo); vib(12); } else SE.combo=0; };

/* Réponse à une question, avec la sûreté : s = sûr, h = j’hésite, g = au hasard */
function answer(cf){
  const it=SE.L[SE.i], q=qOf(it), ok=SE.sel===q.a, ms=SE.ms, st=TYPES[it.k].st, real=ok&&cf!=="g", inT=st===1||ms<=LIM[Math.max(2,it.l||1)]*1000;
  const C=M().cf||(M().cf={}); [C,SE.conf].forEach(c=>{ const o=c[cf]||(c[cf]=[0,0]); o[0]++; if(ok) o[1]++; });
  goodCount(ok); trAdd(it.k,ok,ok&&ms<=55000,ms); if(SE.diag){ const s=SE.st[st]||(SE.st[st]=[0,0]); s[0]++; if(ok) s[1]++; }
  const d=lvUp(it.k,real&&((it.l||1)<2||inT)); if(d>0) SE.ups.push([it.k,lvOf(it.k)]);
  const key=it.ek||(it.id||"g-"+hashStr(q.q+"|"+q.c.join("|")).toString(36)), prev=S.err[key], docs=[]; let rec=null;
  if(it.ek){ const e=S.err[it.ek]; if(real&&inT){ e.step=(e.step||0)+1; if(e.step>=STEPS.length) e.done=true; else e.due=addD(today(),STEPS[e.step]); } else { if(!ok){ rec=e.g&&e.g.q!==it.q?null:recCtx(e,SE.sel,q.a); e.step=0; e.hits=(e.hits||1)+1; if(!(e.g&&e.g.q!==it.q)){ e.chs=(e.chs||(e.ch!=null?[e.ch]:[])).concat([SE.sel]).slice(-6); e.ch=SE.sel; } } e.due=addD(today(),1); } e.u=Date.now(); docs.push("e_"+e.k); }
  else if(!real){ rec=ok?null:recCtx(prev,SE.sel,q.a); docs.push(errAdd(it.id?{k:key,q:it.id,src:"Séance",st,type:it.k,kind:ok?"chance":"faux",ch:SE.sel,ms:Math.round(ms)}:{k:key,g:{q:it.q,c:it.c,a:it.a,m:it.m,k:it.k,sc:it.sc||null,cube:it.cube||null,stack:it.stack||null,gk:it.gk||null},src:"Séance",st,type:it.k,kind:ok?"chance":"faux",ch:SE.sel,ms:Math.round(ms)})); }
  if(!ok) SE.miss.push(it.k);
  if(!ok&&!SE.diag&&!it.tw){ const t=it.id?makeQ(it.k,1):twin(it); if(t){ t.tw=1; t.l=1; t.step=it.step; SE.L.splice(Math.min(SE.L.length,SE.i+3),0,t); SE.tw=true; } else SE.tw=false; } else SE.tw=false;
  SE.res={ok,cf,ms,rec,d,key}; save(docs);
  if(SE.diag) return next(); SE.ph="r"; draw();
}
function checkCalc(v){
  const it=SE.L[SE.i], x=parseFloat(String(v).replace(/[\s  €%]/g,"").replace("−","-").replace(",",".")); if(!isFinite(x)) return;
  const ok=Math.abs(x-it.a)<1e-6, C=M().cx||(M().cx={}), o=C[it.t]||(C[it.t]=[0,0]); o[0]++; if(ok) o[1]++; goodCount(ok); touchMeta(); SE.res={ok,v:x,ms:SE.ms}; SE.ph="r"; draw();
}
function gradeRap(g){ const it=SE.L[SE.i], ok=g===2; goodCount(ok); if(it.kind==="card") AUTO.srs(it.key,ok); else { RAP.grade(it.x.id,g); touchMeta(); }
  if(g===0&&!it.ag){ it.ag=1; SE.L.splice(Math.min(SE.L.length,SE.i+4),0,Object.assign({},it)); } next(); }

/* ---------- Affichage ---------- */
function top(){ const it=SE.L[SE.i], n=SE.L.length, s=it?STEP[it.step]:["Bilan","var(--good)"], t=it&&SE.ph==="q"&&(it.kind==="q"||it.kind==="calc");
  return '<div class="ex-top"><button type="button" class="btn sm" data-act="z-close" aria-label="Quitter la séance">✕</button><div class="grow sea-h"><div class="sea-hl"><b style="color:'+s[1]+'">'+s[0]+'</b><span>'+Math.min(n,SE.i+1)+' / '+n+(SE.combo>=3?' · <em class="sea-cb">'+SE.combo+' d’affilée</em>':'')+'</span></div><div class="ubar"><i style="width:'+Math.round(100*SE.i/n)+'%"></i></div></div>'
    +(t?'<svg id="ring" class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" cx="22" cy="22" r="18" stroke-dasharray="0 113"/></svg><span id="ringt" class="mono small" style="min-width:38px">'+secs(SE.ms)+' s</span>':'')+'</div>'; }
const MSG={s1:["Juste, et tu le savais.",""],h1:["Juste. Tu en sais plus que tu ne crois.","La prochaine fois, fais-toi confiance plus vite."],g1:["Juste, mais par chance.","Je la garde dans ton cahier : elle reviendra demain pour vérifier."],s0:["Tu étais sûr, et c’est faux.","C’est le meilleur moment pour corriger : une erreur dont on était sûr se corrige mieux, à condition de bien lire la correction."],h0:["Tu avais raison de douter.","Trouve l’étape où ça a dérapé."],g0:["Pas encore connue.","Normal. Lis la méthode, tu vas la refaire dans un instant."]};
function drawQ(it){
  const q=qOf(it), T=TYPES[it.k], r=SE.res; let h='<div class="sea-tag"><span class="badge ac">'+esc(ST_SHORT[T.st])+'</span>'+(SE.diag?'':'<span class="badge">'+LVN[it.l||1]+'</span>')+(it.tw?'<span class="badge wa">Deuxième chance : même méthode</span>':'')+'</div>';
  if(SE.ph==="q"){
    h+='<div class="qtext'+(it.tx?" sea-tx":"")+'">'+rich(q.q)+'</div><div class="chs">'+q.c.map((c,i)=>'<button type="button" class="ch" data-act="z-sel" data-i="'+i+'" aria-pressed="'+(SE.sel===i)+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+'</span></button>').join("")+'</div>';
    h+='<div class="sea-cf'+(SE.sel===null?" off":"")+'"><span>'+(SE.sel===null?"Choisis une réponse":"Valide : à quel point es-tu sûr ?")+'</span><div><button type="button" class="btn s" data-act="z-ans" data-c="s"'+(SE.sel===null?" disabled":"")+'>Sûr</button><button type="button" class="btn h" data-act="z-ans" data-c="h"'+(SE.sel===null?" disabled":"")+'>J’hésite</button><button type="button" class="btn g" data-act="z-ans" data-c="g"'+(SE.sel===null?" disabled":"")+'>Au hasard</button></div></div>';
    return h; }
  const m=MSG[r.cf+(r.ok?1:0)];
  h+='<div class="sea-v '+(r.ok?(r.cf==="g"?"wa":"ok"):"ko")+'" role="status"><b>'+m[0]+'</b>'+(m[1]?'<span>'+m[1]+'</span>':'')+(r.d>0?'<span class="sea-up">↑ '+esc(T.n)+' : '+LVN[lvOf(it.k)]+'</span>':'')+(SE.tw?'<span>Une question du même type arrive bientôt, pour vérifier que c’est compris.</span>':'')+'</div>';
  h+=debrief(q,SE.sel,r.ms,{rec:r.rec});
  if(!r.ok&&S.err[r.key]) h+='<div class="card stack" style="gap:8px;padding:12px"><b class="small">Pourquoi tu t’es trompé ?</b><div class="chips" style="flex-wrap:wrap;overflow:visible">'+Object.keys(CAUSES).map(k=>'<button type="button" class="chip" data-act="z-cause" data-v="'+k+'" aria-pressed="'+(S.err[r.key].cause===k)+'">'+CAUSES[k][0]+'</button>').join("")+'</div></div>';
  return h+'<button type="button" class="btn pri" data-act="z-next">Question suivante</button>';
}
function draw(){
  const ex=$("#ex"), it=SE.L[SE.i]; let h='<div class="ex-in sea">'+top();
  if(!it) h+=fin();
  else if(it.kind==="q") h+=drawQ(it);
  else if(it.kind==="note") h+='<div class="card stack sea-mid"><span class="tiny muted">Ta dernière séance · '+esc(dFr(it.t))+'</span><h2>Quelle phrase avais-tu notée ?</h2>'+(SE.ph==="q"?'<p class="muted" style="margin:0">Cherche-la dans ta tête avant de regarder.</p><button type="button" class="btn pri" data-act="z-rev">Voir ma phrase</button>':'<p class="sea-big">« '+esc(it.x)+' »</p><button type="button" class="btn pri" data-act="z-next">Continuer</button>')+'</div>';
  else if(it.kind==="calc"){ const r=SE.res; h+='<div class="card stack sea-mid"><span class="tiny muted">De tête</span><p class="sea-calc">'+esc(it.q)+'</p>'+(SE.ph==="q"?'<div class="row" style="flex-wrap:nowrap"><input class="inp grow" id="sin2" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse"><button type="button" class="btn pri" data-act="z-calc">Valider</button></div><button type="button" class="link" data-act="z-idk">Je ne sais pas</button>'
      :'<div class="sea-v '+(r.ok?"ok":"ko")+'"><b>'+(r.ok?"Exact en "+secs(r.ms)+" s.":"La réponse : "+fmt(it.a,4))+'</b></div>'+COR.stepsBox(it.q.replace(/ = \?$/,""),fmt(it.a,4),it.s,r.ok,"z"+SE.i+it.q)+'<button type="button" class="btn pri" data-act="z-next">Continuer</button>')+'</div>'; }
  else if(it.kind==="ex"){ const T=TYPES[it.k], q=genQ(it.q); h+='<div class="card stack"><span class="badge ac" style="align-self:flex-start">Exemple résolu</span><h2>'+esc(T.n)+'</h2><p class="mpq">'+rich(T.r)+'</p><p style="margin:0;white-space:normal">'+rich(q.q)+'</p><div class="sea-sol"><b>'+rich(q.c[q.a])+'</b><ol class="sea-st">'+splitSteps(q.m).map(x=>'<li>'+rich(x)+'</li>').join("")+'</ol></div>'+(T.v?'<p class="mref">'+rich(T.v)+'</p>':'')+'<p class="small muted" style="margin:0">Relis chaque étape et demande-toi pourquoi elle est là. La question suivante est pour toi.</p></div><button type="button" class="btn pri" data-act="z-next">À moi</button>'; }
  else { const card=it.kind==="card", c=it.c; h+='<div class="card stack sea-mid"><span class="tiny muted">'+(it.ag?"2e essai · ":"")+'Réponds dans ta tête, puis vérifie</span><div class="sea-q">'+(card?c.q:RAP.prompt(it.x))+'</div>'+(SE.ph==="q"?'<button type="button" class="btn pri" data-act="z-rev">Voir la réponse</button>':'<div class="sea-ans"><span>La réponse</span><div class="rans sea-a">'+(card?c.a:RAP.answerHtml(it.x))+'</div></div>'+(card&&c.note?'<p class="small muted" style="margin:0">'+esc(c.note)+'</p>':'')+'<div class="sea-g"><button type="button" class="btn g" data-act="z-rap" data-g="0">Oublié</button>'+(card?'':'<button type="button" class="btn h" data-act="z-rap" data-g="1">Hésité</button>')+'<button type="button" class="btn s" data-act="z-rap" data-g="2">Je savais</button></div>')+'</div>'; }
  ex.innerHTML=h+'</div>'; ex.scrollTop=0; const i=$("#sin2"); if(i) i.focus();
}
const COL2=p=>p>=.8?"g":p<.5?"r":"";
function fin(){
  if(SE.rest) return '<div class="card stack sea-mid sea-rest"><div class="sea-br" aria-hidden="true"></div><h2 id="srest">2:00</h2><p class="muted">Ferme les yeux. Ne fais rien, ne pense pas à l’examen. Ton cerveau range ce que tu viens d’apprendre.</p><button type="button" class="btn" data-act="z-rest0">Arrêter</button></div>';
  const pc=Math.round(100*SE.ok/Math.max(1,SE.n)), min=Math.max(1,Math.round((Date.now()-SE.t0)/60000)), s=SE.conf.s, miss=[...new Set(SE.miss)].slice(0,3);
  let h='<div class="card stack sea-mid"><span class="eyebrow">'+(SE.diag?"Diagnostic terminé":"Séance terminée")+'</span><p class="sea-calc" style="margin:0">'+SE.ok+' / '+SE.n+'</p><p class="muted" style="margin:0">'+pc+' % juste · '+min+' min'+(SE.best>=4?' · meilleure série : '+SE.best:'')+'</p></div>';
  if(SE.diag) h+='<section class="card stack"><h3>Par sous-test</h3>'+[1,2,3,4,5,6].map(k=>{ const o=SE.st[k]||[0,0], p=o[0]?o[1]/o[0]:0; return '<div class="kv"><span>'+esc(ST_SHORT[k])+'</span><b class="mono">'+o[1]+' / '+o[0]+'</b></div><div class="bar '+COL2(p)+'"><i style="width:'+Math.round(100*p)+'%"></i></div>'; }).join("")+'<p class="tiny muted" style="margin:0">Ce n’est pas un score TAGE MAGE : 30 questions courtes, plus faciles que le vrai test. Ça sert à choisir par où commencer. Tes erreurs sont rangées : elles reviennent dans tes séances.</p></section>';
  if(SE.ups.length) h+='<section class="card stack"><h3>Tu as progressé</h3>'+SE.ups.map(u=>'<div class="kv"><span>'+esc(TYPES[u[0]].n)+'</span><b class="sea-lv">'+dots(u[1])+' '+LVN[u[1]].split(" · ")[0]+'</b></div>').join("")+'</section>';
  if(s&&s[0]>=3) h+='<section class="card stack" style="gap:6px"><h3>Est-ce que tu te connais bien ?</h3><p style="margin:0">Quand tu as dit « sûr », tu avais raison <b>'+s[1]+' fois sur '+s[0]+'</b>. '+(s[1]/s[0]<.75?"Tu vas trop vite sur ces questions : relis la question une fois avant de valider.":"Tu peux te faire confiance : au test, valide et passe à la suite.")+'</p></section>';
  if(miss.length) h+='<section class="card stack"><h3>À retenir de tes erreurs</h3>'+miss.map(k=>'<div><b class="small">'+esc(TYPES[k].n)+'</b><p class="mref" style="margin-top:4px">'+rich(TYPES[k].v||TYPES[k].r)+'</p></div>').join("")+'</section>';
  h+='<section class="card stack"><h3>1 · Une phrase, sans regarder</h3><p class="small muted" style="margin:0">Qu’est-ce que tu veux garder de cette séance ? Je te la redemanderai la prochaine fois.</p><div class="row"><input class="inp grow" id="snote" maxlength="160" autocomplete="off" placeholder="Ex. : après une hausse, je divise pour revenir" value="'+esc(SE.saved||"")+'" aria-label="Ta phrase"><button type="button" class="btn" data-act="z-note">'+(SE.saved?"Notée ✓":"Garder")+'</button></div></section>';
  h+='<section class="card stack"><h3>2 · La prochaine séance</h3><p class="small muted" style="margin:0">Accroche-la à un moment précis de ta journée : un plan « si… alors… » se tient bien mieux qu’une bonne intention.</p><div class="chips" style="flex-wrap:wrap;overflow:visible">'+IFP.map((x,i)=>'<button type="button" class="chip" data-act="z-ifp" data-i="'+i+'" aria-pressed="'+(M().ifp===i)+'">'+x+'</button>').join("")+'</div>'+(M().ifp!=null?'<p class="mref">Si '+IFT[M().ifp]+', alors j’ouvre Chrono et je lance ma séance.</p>':'')+'</section>';
  h+='<div class="row"><button type="button" class="btn grow" data-act="z-rest">Pause yeux fermés · 2 min</button><button type="button" class="btn pri grow" data-act="z-close">Terminer</button></div>';
  return h;
}
const IFP=["Au petit-déjeuner","En rentrant des cours","Après le dîner","Avant de dormir"], IFT=["j’ai fini mon petit-déjeuner","je pose mon sac en rentrant","j’ai débarrassé la table","je suis dans mon lit"];
const dots=l=>'<span class="sea-dots" aria-hidden="true">'+[1,2,3,4].map(i=>'<i class="'+(i<=l?"on":"")+'"></i>').join("")+'</span>';

/* ---------- Prévision de mémoire ----------
   Courbe d’oubli de FSRS : R = (1 + 19/81 × t/S)^−0,5, où S est le nombre de jours où il reste 90 % de chances de se souvenir.
   shortcut: S = l’intervalle atteint par l’élément, à remplacer par un vrai réglage FSRS si l’historique complet des révisions est un jour enregistré. */
const Rt=(t,s)=>Math.pow(1+19/81*Math.max(0,t)/s,-0.5);
function memItems(){ const L=[], I=[.5,1,2,4,8,16,32], I2=[.5,1,3,7,16,35];
  if(window.AUTO) Object.values(AUTO.ST.cards||{}).forEach(c=>L.push([I[c.b]||.5,c.due-(c.b?I[c.b]:0)*DAY]));
  Object.values(M().rap||{}).forEach(o=>L.push([I2[o[0]]||.5,o[1]-(I2[o[0]]||1)*DAY]));
  Object.values(S.err).forEach(e=>{ if(!e.del) L.push(e.done?[21,e.u||e.d]:[STEPS[e.step||0]/((e.step||0)?1:2),e.due-STEPS[e.step||0]*DAY]); }); return L; }
function memAt(L,t){ return L.reduce((a,x)=>a+Rt((t-x[1])/DAY,x[0]),0)/L.length; }
function memCard(){
  const L=memItems(); if(L.length<10) return '<section class="card stack"><h3>Ta mémoire le jour J</h3><p class="small muted" style="margin:0">La courbe apparaît après ta première séance.</p></section>';
  const n=Math.max(1,Math.round((EXAM-Date.now())/DAY)), W=320, H=130, X=d=>8+d/n*(W-16), Y=r=>10+(1-r)*(H-34), pts=[]; for(let i=0;i<=24;i++){ const d=n*i/24; pts.push(X(d).toFixed(1)+","+Y(memAt(L,Date.now()+d*DAY)).toFixed(1)); }
  const end=memAt(L,EXAM), pe=Math.round(100*end);
  return '<section class="card stack"><h3>Ta mémoire le jour J</h3><svg viewBox="0 0 '+W+' '+H+'" class="sea-mem" role="img" aria-label="Si tu arrêtes aujourd’hui, environ '+pe+' % retenu le jour du test"><line x1="8" x2="'+(W-8)+'" y1="'+Y(.9)+'" y2="'+Y(.9)+'" class="tg"/><text x="'+(W-8)+'" y="'+(Y(.9)-5)+'" text-anchor="end" class="tgt">avec les rappels : ≈ 90 %</text><polyline points="'+pts.join(" ")+'"/><circle cx="'+X(n)+'" cy="'+Y(end)+'" r="4.5"/><text x="'+(W-12)+'" y="'+Math.min(H-24,Y(end)+18)+'" text-anchor="end" class="en">'+pe+' %</text><text x="8" y="'+(H-4)+'">aujourd’hui</text><text x="'+(W-8)+'" y="'+(H-4)+'" text-anchor="end">4 mars</text></svg>'
   +'<p style="margin:0">Si tu arrêtes aujourd’hui, tu te souviendras d’environ <b>'+pe+' %</b> de ce que tu as déjà appris ('+L.length+' éléments). Chaque rappel fait au bon moment remonte la courbe.</p><p class="tiny muted" style="margin:0">Estimation avec un modèle d’oubli connu (FSRS), pas une mesure de ton cerveau.</p></section>';
}

/* ---------- Carte de maîtrise, sûreté, respiration ---------- */
function mapHtml(){ const m=mastery();
  return '<section class="card stack"><div class="row"><h3 class="grow" style="margin:0">'+KS.length+' types de questions</h3><b class="mono">'+Math.round(100*m.p)+' %</b></div><div class="ubar"><i style="width:'+Math.round(100*m.p)+'%"></i></div><p class="small muted" style="margin:0">4 points = maîtrisé : juste, en moins de 55 s, 4 fois sur 5. Touche un type pour t’entraîner dessus.</p>'
   +[1,2,3,4,5,6].map(st=>'<div class="sea-ms"><h4>'+esc(ST_NAMES[st])+'</h4><div>'+KS.filter(k=>TYPES[k].st===st).map(k=>'<button type="button" class="sea-t l'+lvOf(k)+'" data-act="z-type" data-k="'+k+'" aria-label="'+esc(TYPES[k].n)+', '+LVN[lvOf(k)]+'"><span>'+esc(TYPES[k].n)+'</span>'+dots(lvOf(k))+'</button>').join("")+'</div></div>').join("")+'</section>'; }
function confCard(){ const C=M().cf||{}, N=[["s","Sûr"],["h","J’hésite"],["g","Au hasard"]].filter(x=>C[x[0]]&&C[x[0]][0]>=3); if(!N.length) return "";
  return '<section class="card stack"><h3>Est-ce que tu te connais bien ?</h3>'+N.map(x=>{ const o=C[x[0]], p=Math.round(100*o[1]/o[0]); return '<div class="kv"><span>Quand tu dis « '+x[1]+' »</span><b class="mono">'+p+' % juste</b></div><div class="bar '+(x[0]==="s"?COL2(p/100):"")+'"><i style="width:'+p+'%"></i></div>'; }).join("")+'<p class="small muted" style="margin:0">Au vrai test : si « sûr » dépasse 90 %, valide sans relire. Si « j’hésite » est souvent juste, garde ta première idée et avance.</p></section>'; }
function breathHtml(){ const on=VIEW.br; return '<section class="card stack'+(on?" sea-mid":"")+'">'+(on?'<div class="sea-br go" aria-hidden="true"></div>':'')+'<div class="row" style="flex-wrap:nowrap"><div class="grow"><h3>'+(on?"Suis le cercle":"Stressé avant un test\u00a0?")+'</h3><p class="small muted">'+(on?"Il grandit : inspire. Il rétrécit : expire. Une minute.":"Inspire 4\u00a0s, expire 6\u00a0s, pendant une minute.")+'</p></div><button type="button" class="btn sm" data-act="z-br">'+(on?"Arrêter":"Respirer")+'</button></div></section>'; }
const MINS=()=>[10,20,40].includes(M().smin)?M().smin:20;
function card(){
  const D=M().sea||{}, td=D[dKey(Date.now())], min=MINS(), C=counts(min), noData=!M().diag&&!Object.values(S.att).some(a=>!a.del&&a.done);
  /* Trois états, une seule action principale : pas encore de données → diagnostic ; à faire → séance ; faite → bravo */
  if(noData) return '<section class="card stack sea-home"><h2>Commence par le diagnostic</h2><p>30 questions, environ 30 min. Il trouve tes points faibles et règle toutes tes séances. Pas de note.</p><button type="button" class="btn sea-go" data-act="z-diag">Faire mon diagnostic</button><button type="button" class="btn sea-gh" data-act="z-go" data-m="10">Plutôt une séance de 10 min</button></section>';
  if(td&&td.f&&!VIEW.more) return '<section class="card stack sea-home done"><h2>C’est fait pour aujourd’hui</h2><p>'+td.ok+' réponses justes sur '+td.n+'. '+(M().ifp!=null?'Prochaine séance demain : '+IFP[M().ifp].toLowerCase()+'.':'À demain.')+'</p><button type="button" class="btn sea-gh" data-act="z-more">Encore une séance</button></section>';
  return '<section class="card stack sea-home"><div class="row"><h2 class="grow">Ta séance</h2>'+(M().ifp!=null?'<span class="sea-pl">'+IFP[M().ifp]+'</span>':'')+'</div>'
   +'<div class="sea-min" role="group" aria-label="Durée">'+[10,20,40].map(m=>'<button type="button" data-act="z-min" data-m="'+m+'" aria-pressed="'+(m===min)+'">'+m+' min</button>').join("")+'</div>'
   +'<div class="sea-path">'+[["calc",C.calc,"calculs"],["rap",C.rap,"rappels"],["err",C.err,C.err>1?"erreurs":"erreur"],["nw",C.nw,"questions"]].map(x=>'<span class="'+(x[1]?"":"z")+'"><i>'+svg(x[0])+'</i><b>'+x[1]+'</b>'+x[2]+'</span>').join("")+'</div>'
   +'<button type="button" class="btn sea-go" data-act="z-go">Commencer</button></section>';
}
window.breathCard=breathHtml;
window.seaCard=card;
window.pageSeance=function(){ APP().innerHTML='<div class="stack">'+mapHtml()+memCard()+confCard()+(M().diag?'<button type="button" class="btn" data-act="z-diag">Refaire le diagnostic ('+esc(dFr(M().diag.t))+')</button>':'')+'</div>'; };

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act^='z-']"); if(!b) return; const a=b.dataset.act.slice(2);
  if(a==="min"){ M().smin=+b.dataset.m; touchMeta(); render(); return; }
  if(a==="more"){ VIEW.more=true; render(); return; }
  if(a==="go"){ const m=+b.dataset.m||MINS(); VIEW.more=false; open(build(m),{min:m}); return; }
  if(a==="diag"){ open(buildDiag(),{min:30,diag:true}); return; }
  if(a==="type"){ const k=b.dataset.k, l=Math.max(1,lvOf(k)), L=[], seen=new Set(); if(!lvOf(k)&&gensOf(k).length&&![1,5].includes(TYPES[k].st)){ const x=makeQ(k,1); if(x&&x.gk) L.push({kind:"ex",k,q:x,step:"nw"}); } for(let i=0;i<60&&seen.size<8;i++){ const q=makeQ(k,l), id=q&&(q.id||q.q); if(!q||seen.has(id)) continue; seen.add(id); q.l=l; q.step="nw"; L.push(q); } open(L,{min:8}); return; }
  if(a==="br"){ VIEW.br=!VIEW.br; clearTimeout(breathHtml.t); if(VIEW.br) breathHtml.t=setTimeout(()=>{ VIEW.br=false; if(route()==="blancs"&&!SE) reKeep(); },60000); reKeep(); return; }
  if(!SE) return;
  if(a==="close") close();
  else if(a==="sel"){ SE.sel=+b.dataset.i; $$("#ex .ch").forEach((x,i)=>x.setAttribute("aria-pressed",String(i===SE.sel))); const c=$("#ex .sea-cf"); c.classList.remove("off"); $("span",c).textContent="Valide : à quel point es-tu sûr ?"; $$("button",c).forEach(x=>{ x.disabled=false; }); }
  else if(a==="ans"&&SE.ph==="q"&&SE.sel!==null){ SE.full=false; answer(b.dataset.c); }
  else if(a==="next") next();
  else if(a==="full"){ SE.full=true; draw(); }
  else if(a==="rev"){ SE.ph="r"; draw(); }
  else if(a==="rap"&&SE.ph==="r") gradeRap(+b.dataset.g);
  else if(a==="calc") checkCalc($("#sin2").value);
  else if(a==="idk"&&SE.ph==="q"){ goodCount(false); SE.res={ok:false,ms:SE.ms}; SE.ph="r"; draw(); }
  else if(a==="cause"){ const x=S.err[SE.res.key]; if(x){ x.cause=b.dataset.v; x.u=Date.now(); save(["e_"+x.k]); b.parentNode.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",String(c===b))); } }
  else if(a==="note"){ const v=$("#snote").value.trim(); if(v){ M().sn={x:v,t:Date.now()}; SE.saved=v; touchMeta(); b.textContent="Notée ✓"; } }
  else if(a==="ifp"){ M().ifp=+b.dataset.i; touchMeta(); keepNote(); }
  else if(a==="rest"){ SE.saved=($("#snote").value||"").trim()||SE.saved; SE.rest=Date.now()+120000; draw(); }
  else if(a==="rest0"){ SE.rest=0; draw(); }
});
const reKeep=()=>{ const y=window.scrollY; render(); window.scrollTo(0,y); };
function keepNote(){ const v=$("#snote").value; const y=$("#ex").scrollTop; SE.saved=SE.saved||""; draw(); $("#snote").value=v; $("#ex").scrollTop=y; }
document.addEventListener("keydown",e=>{ if(!SE) return; const inp=e.target.matches&&e.target.matches("input"); if(e.key==="Enter"&&inp&&e.target.id==="sin2"){ e.preventDefault(); checkCalc(e.target.value); return; } if(inp) return;
  const it=SE.L[SE.i]; if(it&&it.kind==="q"&&SE.ph==="q"){ const i="abcde".indexOf(e.key.toLowerCase()); if(i>=0&&e.key.length===1){ const x=$('#ex .ch[data-i="'+i+'"]'); if(x) x.click(); } else if("123".includes(e.key)){ const x=$$("#ex .sea-cf button")[+e.key-1]; if(x) x.click(); } } });
window.SEA={gensOf,build,buildDiag,twin,sig,lvUp,lvOf,mastery,memItems,memAt,counts,KS,makeQ,get SE(){return SE;}}; /* exposé pour les tests */
})();
