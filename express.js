/* ================= Test express : les 6 sous-tests en petit, avec des questions neuves à chaque fois =================
   18 questions (3 par sous-test, 4 min chacun) ou 36 questions (6 par sous-test, 8 min chacun) : 80 s par question, comme au vrai test.
   Ne touche pas aux 13 tests complets. Résultats dans S.meta.exp (30 derniers), erreurs dans le cahier. La partie en cours est gardée sur l’appareil. */
(function(){
const KEY="tmexp27", H=()=>S.meta.exp||[]; let X=null, iv=0, last=0;
const load=()=>{ try{ return JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){ return null; } }, store=()=>{ try{ X&&!X.fin?localStorage.setItem(KEY,JSON.stringify(X)):localStorage.removeItem(KEY); }catch(e){} };
const KS=s=>Object.keys(TYPES).filter(k=>TYPES[k].st===s&&!TYPES[k].mm&&k!=="x-autre");
const show=()=>{ $("#ex").hidden=false; document.body.style.overflow="hidden"; };
function build(n){ return [1,2,3,4,5,6].flatMap(s=>{ const L=[]; let T=shuffle(KS(s)), g=0;
  if(s===5){ const F=shuffle([["e-gram","e-homo","e-lex","e-pleo"],["e-reform","e-expr"],["e-connect","e-suite"]].map(x=>shuffle(x))); T=[0,1,2,3].flatMap(i=>F.map(f=>f[i%f.length])); T=T.filter((k,i)=>T.indexOf(k)===i); } /* un tiers corriger, un tiers reformuler, un tiers cohérence : répartition donnée par la FNEGE (tagemage.fr, sous-tests) */
   while(L.length<n&&g<200){ const k=T[g++%T.length], q=SEA.makeQ(k,g%2?3:2); if(!q||q.id||L.some(x=>x.q===q.q||(s!==1&&x.k===k&&T.length>=n))) continue; L.push({k,q:q.q,c:q.c,a:q.a,m:q.m,sc:q.sc||null,cube:q.cube||null,stack:q.stack||null,gk:q.gk||null}); } return L; }); }
function start(n){ const L=build(n); if(L.length!==6*n){ toast("Impossible de préparer le test. Réessaie."); return; } X={n,L,st:1,i:0,ph:"intro",left:80*n,ans:L.map(()=>null),ms:L.map(()=>0)}; store(); show(); draw(); }
const base=()=>(X.st-1)*X.n, cur=()=>base()+X.i;
function tick(){ const now=Date.now(), dt=Math.min(2000,now-last); last=now; if(!X||X.ph!=="q"||document.hidden) return; X.left-=dt/1000; X.ms[cur()]+=dt; const c=$("#clock"); if(c){ c.textContent=mmss(Math.max(0,X.left)); c.classList.toggle("low",X.left<30); } if(X.left<=0){ toast("Temps écoulé : sous-test suivant."); next(); } }
function next(){ X.conf=0; if(X.st>=6) return end(); X.st++; X.i=0; X.left=80*X.n; X.ph="intro"; store(); draw(); }
function quit(){ clearInterval(iv); iv=0; store(); X=null; $("#ex").hidden=true; document.body.style.overflow=""; render(); }
function end(){
  X.ph="fin"; X.fin=true; clearInterval(iv); iv=0; const c=[1,2,3,4,5,6].map(()=>0), docs=[];
  X.L.forEach((q,j)=>{ const s=Math.floor(j/X.n), a=X.ans[j], ok=a===q.a, ms=X.ms[j], fast=ok&&ms<=(s===0?80000:55000); if(ok) c[s]++; if(a!==null) trAdd(q.k,ok,fast,ms); if(!ok) docs.push(errAdd({k:"g-"+hashStr(q.q+"|"+q.c.join("|")).toString(36),g:q,src:"Test express",st:s+1,type:q.k,kind:a===null?"vide":"faux",ch:a,ms:Math.round(ms)})); });
  X.c=c; const t=Date.now(); S.meta.exp=H().concat([{t,n:X.n,c}]).slice(-30); save(docs); touchMeta(); if(window.PROF) PROF.mark("vit"); store(); draw(); }
/* Fourchette à 90 % (Wilson) : avec 18 questions, elle est large, et on le montre */
function rng(ok,n){ const z=1.645, p=ok/n, d=1+z*z/n, m=(p+z*z/2/n)/d, e=z*Math.sqrt(p*(1-p)/n+z*z/4/n/n)/d; return [Math.max(0,m-e),Math.min(1,m+e)].map(x=>Math.round(x*60)*10); }
function draw(){
  const ex=$("#ex"), top=(t,r)=>'<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="e-x">'+(X.fin?"Fermer":"Pause")+'</button>'+t+'<span class="grow"></span><span class="small muted">'+r+'</span></div>';
  if(X.ph==="intro"){ ex.innerHTML=top("","Test express")+'<div class="stack" style="margin:auto 0"><div class="eyebrow">Sous-test '+X.st+' sur 6</div><h1>'+esc(ST_NAMES[X.st])+'</h1><p class="muted">'+X.n+' questions, '+(80*X.n/60)+' minutes. Tu peux revenir en arrière dans ce sous-test. Une erreur ne coûte rien : ne laisse aucune case vide.</p><button type="button" class="btn pri" data-act="e-s">C’est parti</button></div></div>'; return; }
  if(X.ph==="q"){ const j=cur(), q=X.L[j], a=X.ans[j], v=X.ans.slice(base(),base()+X.n).filter(x=>x===null).length, z=X.i===X.n-1;
    ex.innerHTML=top('<span id="clock" class="clock">'+mmss(X.left)+'</span>',esc(ST_SHORT[X.st]))+'<div class="qnav" role="group" aria-label="Questions">'+Array.from({length:X.n},(_,i)=>'<button type="button" data-act="e-g" data-i="'+i+'" class="'+(X.ans[base()+i]!==null?"a ":"")+(i===X.i?"cur":"")+'" aria-label="Question '+(i+1)+'">'+(i+1)+'</button>').join("")+'</div><div class="qtext">'+rich(q.q)+'</div><div class="chs">'+q.c.map((c,i)=>'<button type="button" class="ch" data-act="e-p" data-i="'+i+'" aria-pressed="'+(a===i)+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+'</span></button>').join("")+'</div><button type="button" class="btn '+(X.conf?"red":"pri")+'" data-act="e-n">'+(z?X.conf?"Encore "+v+" case"+(v>1?"s":"")+" vide"+(v>1?"s":"")+" : terminer quand même":X.st<6?"Terminer ce sous-test":"Voir mon résultat":"Suivante")+'</button></div>'; ex.scrollTop=0; if(!iv){ last=Date.now(); iv=setInterval(tick,250); } return; }
  const N=X.L.length, ok=X.c.reduce((a,b)=>a+b,0), r=rng(ok,N), P=H().filter(x=>x.n===X.n).slice(-2)[0], pv=H().filter(x=>x.n===X.n).length>1?P.c.reduce((a,b)=>a+b,0):null, W=X.L.map((q,j)=>j).filter(j=>X.ans[j]!==X.L[j].a);
  ex.innerHTML=top("","Test express")+'<div class="card stack"><p class="big" style="margin:0">'+ok+' / '+N+'</p><p>Au vrai test, ça donnerait entre <b>'+r[0]+' et '+r[1]+'</b> sur 600. La fourchette est large : '+N+' questions, c’est peu.</p>'+(pv===null?'':'<p class="small muted">Le dernier de cette taille : '+pv+' / '+N+(ok>pv?". Tu montes.":ok<pv?". Regarde tes erreurs, puis refais-en un demain.":". Pareil.")+'</p>')+'<div class="pst6">'+X.c.map((c,i)=>'<div><span>'+esc(ST_SHORT[i+1])+'</span><b class="mono">'+c+'/'+X.n+'</b><i><u class="'+(c===X.n?"g":c<X.n/2?"r":"")+'" style="width:'+100*c/X.n+'%"></u></i></div>').join("")+'</div></div>'
   +(W.length?'<div class="card stack"><h3>À corriger maintenant</h3><p class="small muted" style="margin:0">C’est ici que tu gagnes des points. Chaque erreur reviendra aussi demain dans « Mes erreurs ».</p><div>'+W.map(j=>'<button type="button" class="lr in" data-act="e-c" data-i="'+j+'"><span class="grow"><b>'+esc(TYPES[X.L[j].k].n)+'</b><span>'+esc(ST_SHORT[Math.floor(j/X.n)+1])+(X.ans[j]===null?" · laissée vide":"")+(X.vu&&X.vu[j]?" · corrigée ✓":"")+'</span></span>'+uic("go")+'</button>').join("")+'</div></div>':'<div class="card stack"><p>Tout juste. Essaie le test de 36 questions, ou un test complet.</p></div>')+'<button type="button" class="btn pri" data-act="e-x">Terminer</button></div>'; ex.scrollTop=X.sc||0; }
window.expCard=function(){ const s=load(), h=H(), l=h[h.length-1];
  return '<section class="card stack"><div class="row"><h2 class="grow">Test express</h2>'+(l?'<span class="badge">dernier : '+l.c.reduce((a,b)=>a+b,0)+' / '+l.n*6+'</span>':'')+'</div><p class="muted">Les 6 sous-tests en petit. Questions neuves à chaque fois, sans toucher à tes 13 tests.</p>'+(s?'<button type="button" class="btn pri" data-act="e-r">Reprendre le test en cours</button>':'')+'<div class="g2"><button type="button" class="btn" data-act="e-go" data-n="3">18 questions<br>24 min</button><button type="button" class="btn" data-act="e-go" data-n="6">36 questions<br>48 min</button></div>'
   +(h.length>1?'<div class="exh" role="img" aria-label="Tes '+Math.min(10,h.length)+' derniers tests express, en % de réponses justes">'+h.slice(-10).map(x=>{ const p=Math.round(100*x.c.reduce((a,b)=>a+b,0)/x.n/6); return '<div><b>'+p+'</b><i style="height:'+Math.max(4,p*.6)+'px"></i></div>'; }).join("")+'</div><p class="tiny muted">% de réponses justes. 83 % = 500 points.</p>':'')+'</section>'; };
document.addEventListener("click",e=>{ const b=e.target.closest("[data-act^='e-']"); if(!b) return; const a=b.dataset.act.slice(2);
  if(a==="go"){ start(+b.dataset.n); return; }
  if(a==="r"){ X=load(); if(X){ show(); draw(); } else render(); return; }
  if(!X) return;
  if(a==="x") quit();
  else if(a==="s"){ X.ph="q"; draw(); }
  else if(a==="g"){ X.i=+b.dataset.i; X.conf=0; draw(); }
  else if(a==="p"){ X.ans[cur()]=+b.dataset.i; X.conf=0; store(); const y=$("#ex").scrollTop; draw(); $("#ex").scrollTop=y; }
  else if(a==="n"){ if(X.i<X.n-1){ X.i++; store(); draw(); } else if(!X.conf&&X.ans.slice(base(),base()+X.n).some(x=>x===null)){ X.conf=1; draw(); } else next(); }
  else if(a==="c"){ const j=+b.dataset.i; X.sc=$("#ex").scrollTop; (X.vu=X.vu||{})[j]=1; draw(); COR.put({q:genQ(X.L[j]),a:X.ans[j]},"exp"+j+Date.now(),true); }
});
window.EXP={build,start,rng,get X(){return X;}};
})();
