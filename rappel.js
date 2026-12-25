/* ================= Rappel : « suis-je à jour ? » + rappel actif espacé des formules et techniques ================= */
(function(){
const DAYMS=864e5, INT=[1,3,7,16,35]; /* jours avant le prochain rappel selon la boîte atteinte */
const R=()=>S.meta.rap||(S.meta.rap={}); /* id → [boîte 0-5, échéance ms] ; synchronisé avec le compte via S.meta */
function items(){
  const A=window.AUTO; if(!A) return [];
  const chN={}; (A.CH||[]).forEach(c=>chN[c.id]=c.t);
  const f=A.FICHES.map(x=>({id:"f:"+x.id,kind:"f",ref:x.id,cat:chN[x.ch]||"Formules",p:x.t}));
  const t=Object.keys(TECH).map(k=>({id:"t:"+k,kind:"t",ref:k,cat:"Techniques",p:TECH[k].n}));
  return f.concat(t);
}
function grade(id,g,now){ /* g : 0 oublié, 1 hésité, 2 su */
  const r=R(), o=r[id]||[0,0]; let b=o[0];
  if(g===0) b=0; else if(g===2) b=Math.min(5,b+1); else b=Math.max(1,b);
  r[id]=[b,(now??Date.now())+(g===0?1:INT[Math.max(0,b-(g===1?2:1))])*DAYMS];
  return r[id];
}
function stats(){
  const r=R(), now=Date.now(), L=items(), out={f:{n:0,seen:0,due:0,ok:0},t:{n:0,seen:0,due:0,ok:0}}, weak=[];
  L.forEach(it=>{ const s=out[it.kind], o=r[it.id]; s.n++; if(!o) return; s.seen++; if(o[1]<=now) s.due++; if(o[0]>=3) s.ok++; if(o[0]===0) weak.push(it); });
  const c=window.AUTO&&AUTO.totals?AUTO.totals():{tot:0,ma:0,due:0,st:0};
  return {out,weak,c,due:out.f.due+out.t.due+c.due};
}
function pick(n){
  const r=R(), now=Date.now(), L=items();
  const due=L.filter(x=>r[x.id]&&r[x.id][1]<=now).sort((a,b)=>r[a.id][1]-r[b.id][1]);
  const fresh=shuffle(L.filter(x=>!r[x.id]));
  const nf=fresh.filter(x=>x.kind==="f"), nt=fresh.filter(x=>x.kind==="t"), nw=[];
  while(nw.length<10&&(nf.length||nt.length)) nw.push((nw.length%2?nt:nf).shift()||(nf.shift()||nt.shift()));
  const d=due.slice(0,n); return shuffle(d.concat(nw.slice(0,Math.min(10,n-d.length))));
}
window.rapDue=()=>stats().due;

/* ---------- Page ---------- */
const row=(lab,s,extra)=>'<div class="rrow"><div class="grow"><b>'+lab+'</b><span class="tiny muted">'+s.seen+' / '+s.n+' déjà rappelées · '+s.ok+' ancrées'+(extra||"")+'</span><div class="ubar" style="margin-top:6px"><i style="width:'+Math.round(100*s.ok/Math.max(1,s.n))+'%"></i></div></div><span class="rdue'+(s.due?" on":"")+'">'+s.due+'<small>à revoir</small></span></div>';
window.pageRappel=function(){
  const x=stats(), late=x.due, never=x.out.f.n+x.out.t.n-x.out.f.seen-x.out.t.seen;
  const verdict=late===0?["ok","Tu es à jour","Rien d’échu aujourd’hui. Une séance courte ajoute de nouvelles formules et techniques."]:late<=10?["wa",late+" rappel"+(late>1?"s":"")+" en attente","Une séance de 15 rappels suffit pour revenir à jour."]:["ko",late+" rappels en retard","Fais une séance maintenant, puis une par jour : le retard fond en quelques jours."];
  let h='<section class="card stack urg u-'+verdict[0]+'"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Suis-je à jour ?</h3><span class="ulvl">'+verdict[1]+'</span></div><p class="upunch" style="font-weight:600">'+verdict[2]+'</p>'
   +row("Formules",x.out.f)+row("Techniques",x.out.t)
   +'<div class="rrow"><div class="grow"><b>Automatismes (cartes du Mémo)</b><span class="tiny muted">'+x.c.st+' / '+x.c.tot+' commencées · '+x.c.ma+' ancrées</span><div class="ubar" style="margin-top:6px"><i style="width:'+Math.round(100*x.c.ma/Math.max(1,x.c.tot))+'%"></i></div></div><span class="rdue'+(x.c.due?" on":"")+'">'+x.c.due+'<small>à revoir</small></span></div>'
   +'<div class="row"><button type="button" class="btn grow" data-act="r-go">Séance de rappel · 15</button><button type="button" class="btn grow" data-act="a-daily">Cartes d’automatismes</button></div>'
   +'<p class="tiny muted" style="margin:0">« Ancrée » = réussie de tête au moins 3 fois, à des jours d’écart. Encore jamais vues : '+never+'.</p></section>';
  h+='<section class="card stack"><h3 style="margin:0">Comment ça force la mémoire</h3><p class="small" style="margin:0">Tu ne relis pas : tu dois d’abord <b>sortir la réponse de ta tête</b> (l’écrire ou la dire), puis tu compares. Ce qui est su revient de plus en plus tard (1, 3, 7, 16, puis 35 jours) ; ce qui est oublié revient dès le lendemain. Cet effort de rappel est ce qui fixe le souvenir, bien plus qu’une relecture.</p></section>';
  if(x.weak.length) h+='<section class="card stack"><h3 style="margin:0">Points fragiles · '+x.weak.length+'</h3><p class="tiny muted" style="margin:0">Oubliés à la dernière séance : ils reviennent en priorité.</p><div class="row" style="flex-wrap:wrap;gap:6px">'+x.weak.slice(0,24).map(w=>'<span class="chip">'+esc(w.p)+'</span>').join("")+'</div></section>';
  APP().innerHTML='<div class="stack">'+h+'</div>';
};

/* ---------- Séance ---------- */
let SE=null;
function answerHtml(it){
  if(it.kind==="f") return AUTO.fxById(it.ref);
  const T=TECH[it.ref]; return '<div class="stack" style="gap:8px"><p style="margin:0">'+rich(T.r)+'</p>'+(T.demo?'<ol class="small" style="margin:0;padding-left:20px">'+T.demo.map(d=>'<li>'+rich(d)+'</li>').join("")+'</ol>':"")+'</div>';
}
function prompt(it){ return it.kind==="f"?'Écris la ou les formules de : <b>'+rich(it.p)+'</b>':'Technique <b>« '+esc(it.p)+' »</b> : quand l’utiliser et comment ? Donne un exemple.'; }
function render(){
  let box=document.getElementById("rap"); if(!box){ box=document.createElement("div"); box.id="rap"; box.className="rap"; document.body.appendChild(box); }
  if(!SE){ box.remove(); document.body.style.overflow=""; return; }
  document.body.style.overflow="hidden";
  const top='<div class="ses-top"><button type="button" class="btn sm" data-act="r-close" aria-label="Quitter la séance">✕</button><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+SE.n+'" aria-valuenow="'+SE.done+'"><i style="width:'+Math.round(100*SE.done/SE.n)+'%"></i></div><span class="small muted">'+SE.done+'/'+SE.n+'</span></div>';
  if(!SE.q.length){ const pc=Math.round(100*SE.ok/Math.max(1,SE.n));
    box.innerHTML='<div class="rap-in">'+top+'<div class="card stack"><h3 style="margin:0">Séance terminée</h3><p class="sum-big" style="margin:0">'+SE.ok+' / '+SE.n+'</p><p class="small" style="margin:0">'+pc+' % sus du premier coup. Les oubliés reviennent demain, les sus plus tard.</p><button type="button" class="btn" data-act="r-close">Terminer</button></div></div>'; return; }
  const it=SE.q[0];
  box.innerHTML='<div class="rap-in">'+top+'<div class="card stack"><span class="tiny muted">'+esc(it.cat)+(SE.again.has(it.id)?" · 2e essai":"")+'</span><p style="margin:0;font-size:17px;line-height:1.45">'+prompt(it)+'</p>'
   +(SE.rev?'<div class="rans">'+answerHtml(it)+'</div><p class="small muted" style="margin:0">Honnêtement, tu l’avais ?</p><div class="rgr"><button type="button" class="btn" data-act="r-g" data-g="0">Oublié</button><button type="button" class="btn" data-act="r-g" data-g="1">Hésité</button><button type="button" class="btn" data-act="r-g" data-g="2">Su</button></div>'
     :'<label class="tiny muted" for="rtxt">Écris-la de tête, ou dis-la à voix haute</label><textarea id="rtxt" rows="3" class="rtxt" placeholder="Ta réponse…"></textarea><button type="button" class="btn" data-act="r-rev">Voir la réponse</button>')
   +'</div></div>';
  if(!SE.rev){ const t=document.getElementById("rtxt"); if(t) t.focus(); }
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act^='r-']"); if(!b||b.dataset.act==="r-") return; const a=b.dataset.act;
  if(a==="r-go"){ const q=pick(15); if(!q.length){ toast("Rien à rappeler pour l’instant."); return; } SE={q,n:q.length,done:0,ok:0,rev:false,again:new Set()}; render(); return; }
  if(!SE) return;
  if(a==="r-close"){ SE=null; render(); if(route()==="rappel") pageRappel(); return; }
  if(a==="r-rev"){ SE.rev=true; render(); return; }
  if(a==="r-g"){ const g=+b.dataset.g, it=SE.q.shift();
    if(!SE.again.has(it.id)){ grade(it.id,g); touchMeta(); SE.done++; if(g===2) SE.ok++; }
    if(g===0&&!SE.again.has(it.id)){ SE.again.add(it.id); SE.q.push(it); } /* un oublié est reposé en fin de séance, sans changer sa note */
    SE.rev=false; render(); }
});
window.RAP={grade,pick,stats,items,prompt,answerHtml}; /* exposé pour les tests */
})();
