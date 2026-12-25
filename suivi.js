/* Suivi et coach : à partir de tes tests, de ton entraînement et de ton cahier d’erreurs,
   propose chaque jour la meilleure explication, le meilleur exercice et le prochain test,
   selon les principes vérifiés par la recherche (se tester, espacer, mélanger, corriger ses erreurs, dormir). */
const SUIVI={open:null,st:0};
function typeStats(){
  const T={}; const g=k=>T[k]||(T[k]={k,n:0,ok:0,ms:0,nms:0,last:0,lost:0,slow:0});
  Object.values(S.att).filter(a=>!a.del&&a.done&&a.st).forEach(a=>{ for(let st=1;st<=6;st++){ const r=a.st[st]; if(!r) continue;
    (r.ok||[]).forEach((ok,i)=>{ let k=null; if(a.k==="m"){ const q=Q[a.bid+"-"+st+"-"+(i+1)]; k=q&&q.k; } else k=a.types&&a.types[st]&&a.types[st][i]; if(!k||!TYPES[k]) return;
      const t=g(k); t.n++; if(ok) t.ok++; if(r.ms&&r.ms[i]&&st!==1){ t.ms+=r.ms[i]; t.nms++; } t.last=Math.max(t.last,a.d||0); if(!ok) t.lost++; else if(st!==1&&r.ms&&r.ms[i]>80000) t.slow++; }); } });
  const tr=S.meta.tr||{}; Object.keys(tr).forEach(k=>{ if(!TYPES[k]||TYPES[k].mm) return; const t=g(k), x=tr[k]; t.n+=x.n; t.ok+=x.ok||0; t.ms+=x.ms||0; t.nms+=x.n; t.last=Math.max(t.last,x.last||0); });
  const errs={}; Object.values(S.err||{}).forEach(e=>{ if(!e.del&&!e.done&&e.type) errs[e.type]=(errs[e.type]||0)+1; });
  Object.keys(TYPES).filter(k=>TYPES[k].st&&!TYPES[k].mm).forEach(k=>{ const t=g(k); t.err=errs[k]||0; t.acc=t.n?t.ok/t.n:null; t.avg=t.nms?t.ms/t.nms/1000:null; t.age=t.last?Math.floor((today()-d0(t.last))/DAY):null;
    t.status=!t.n?"new":((t.n>=3&&t.acc<0.6)||(t.err>=2&&t.acc<0.75))?"weak":(t.avg!==null&&TYPES[k].st!==1&&t.avg>80&&t.n>=3)?"slow":(t.age!==null&&t.age>=10&&t.acc>=0.6)?"stale":(t.acc>=0.85&&t.n>=5)?"ok":"wip";
    t.prio=(t.n?(1-t.acc)*Math.min(t.n,12):0)+t.err*1.5+t.slow*0.5+(t.status==="stale"?1.5:0)+(t.status==="new"?0.6:0); });
  return T;
}
const ST_LAB={new:["jamais vu",""],weak:["faible","ko"],slow:["trop lent","wa"],stale:["à rafraîchir","wa"],ok:["acquis","ok"],wip:["en cours","ac"]};
function techDrill(k){ const ids=(TMAP[k]||[]).filter(id=>TECH[id]&&TECH[id].drill&&MM[TECH[id].drill]); return ids.length?TECH[ids[0]].drill:null; }
function hasPat(k){ return typeof PAT!=="undefined"&&PAT.some(p=>p.k===k); }
function typeBtns(k){
  const sn=TYPES[k].st!==1?mSeen(k).length:0, dr=techDrill(k);
  return '<div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" data-act="mopen" data-k="'+k+'">Explication</button>'
   +(hasPat(k)?'<button type="button" class="btn sm" data-act="patgo" data-k="'+k+'">Piège type</button>':'')
   +(sn?'<button type="button" class="btn sm pri" data-act="mtrain" data-k="'+k+'">Exercices ('+Math.min(sn,12)+')</button>':'')
   +(dr?'<button type="button" class="btn sm" data-act="mmgo" data-t="'+dr+'">Série de 10</button>':'')+'</div>';
}
/* Recommandations du jour, classées par rentabilité */
function coachItems(){
  const L=[], T=typeStats(), due=dueErrs().length, AT=window.AUTO?AUTO.totals():null, ns=nextSlot();
  const last=Object.values(S.att).filter(a=>!a.del&&a.done&&a.full!==false).sort((a,b)=>b.d-a.d)[0];
  if(ns&&slotStatus(ns)!=="next") L.push({w:10,t:slotStatus(ns)==="late"?"Test blanc en retard":"Test blanc du jour",d:"Se tester est la méthode la plus efficace pour retenir, surtout en QCM. Corrige ensuite chaque question, même celles réussies par chance.",b:ns.k==="m"&&BL[ns.i]?'<button type="button" class="btn sm pri" data-act="start" data-id="'+BL[ns.i].id+'">Commencer (2 h)</button>':'<button type="button" class="btn sm pri" data-act="xstart">Feuille de réponses</button>'});
  if(last){ let nb=0; for(let st=1;st<=6;st++){ const r=last.st&&last.st[st]; if(r&&r.ans) nb+=r.ans.filter(a=>a===null).length; } if(nb) L.push({w:9,t:nb+" case"+(nb>1?"s":"")+" vide"+(nb>1?"s":"")+" à ton dernier test",d:"Aucune pénalité : au hasard, tu aurais gagné environ "+fmt(nb/5,1)+" bonne(s) réponse(s). Au prochain test, tout est coché à 1 min de la fin.",b:'<button type="button" class="btn sm" data-go="guide">Règle des deux passages</button>'}); }
  if(due) L.push({w:8,t:"Revoir "+due+" erreur"+(due>1?"s":""),d:"Elles reviennent aujourd’hui : J+1, J+7 puis J+21. Revoir au bon moment fixe la correction avant l’oubli.",b:'<button type="button" class="btn sm pri" data-act="review">Revoir</button>'});
  if(AT&&AT.due) L.push({w:7,t:"Mémo : "+AT.due+" carte"+(AT.due>1?"s":"")+" à revoir",d:"Formules et règles en récupération espacée : 10 minutes suffisent.",b:'<button type="button" class="btn sm" data-act="a-daily">Lancer</button>'});
  const ks=Object.values(T).filter(t=>t.status!=="ok"&&t.prio>0).sort((a,b)=>b.prio-a.prio);
  const w1=ks.find(t=>t.status==="weak"||t.err)||ks[0];
  if(w1) L.push({w:6.5,t:"Point faible : "+TYPES[w1.k].n,d:(w1.n?Math.round(100*w1.acc)+" % de réussite sur "+w1.n+" question"+(w1.n>1?"s":"")+(w1.err?", "+w1.err+" erreur"+(w1.err>1?"s":"")+" en cours":"")+". ":"")+"Lis l’explication (méthode, formules, piège), puis fais une série : comprendre puis se tester.",b:typeBtns(w1.k)});
  const st1=ks.find(t=>t.status==="stale"&&t!==w1);
  if(st1) L.push({w:5,t:"À rafraîchir : "+TYPES[st1.k].n,d:"Pas travaillé depuis "+st1.age+" jours. L’oubli est rapide : une courte série maintenant le remet en place pour longtemps.",b:typeBtns(st1.k)});
  const sl=Object.values(T).filter(t=>t.status==="slow").sort((a,b)=>b.avg-a.avg)[0];
  if(sl) L.push({w:4.5,t:"Trop lent : "+TYPES[sl.k].n,d:"En moyenne "+Math.round(sl.avg)+" s par question pour 80 s disponibles. Automatise la technique, puis refais une série chronométrée.",b:typeBtns(sl.k)});
  if(firstAtts("m").length) L.push({w:4,t:"Série entrelacée",d:"Calcul, Conditions minimales et Logique mélangés : apprendre à reconnaître la méthode, comme au vrai test.",b:'<button type="button" class="btn sm" data-act="mix" data-st="246">Lancer (12 questions)</button>'});
  const c={}; Object.values(S.err||{}).forEach(e=>{ if(!e.del&&!e.done&&e.cause) c[e.cause]=(c[e.cause]||0)+1; }); const ck=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
  if(ck&&typeof CAUSES!=="undefined") L.push({w:3.5,t:"Ta cause d’erreur n°1 : "+CAUSES[ck][0].toLowerCase(),d:CAUSES[ck][2],b:''});
  const hab=S.meta.hab||{}; let ns7=0; for(let i=1;i<=7;i++){ const h=hab[dKey(addD(today(),-i))]; if(h&&h.s) ns7++; }
  if(Object.keys(hab).length&&ns7<5) L.push({w:3,t:"Sommeil : "+ns7+" nuit"+(ns7>1?"s":"")+" de 7 h ou plus sur 7",d:"Le manque de sommeil frappe d’abord l’attention et la vitesse, exactement ce que mesure le test.",b:'<button type="button" class="btn sm" data-go="suivi">Habitudes</button>'});
  if(!L.length) L.push({w:1,t:"Passe ton premier test blanc",d:"Le suivi s’appuie sur tes résultats : un test complet donne un diagnostic par sous-test et par type de question.",b:'<button type="button" class="btn sm pri" data-go="blancs">Choisir un test</button>'});
  return L.sort((a,b)=>b.w-a.w);
}
function coachCard(){
  const L=coachItems().slice(0,3);
  return '<section class="card stack coach"><div class="row"><h3 class="grow" style="margin:0">Ton coach du jour</h3><button type="button" class="link" data-go="suivi">Suivi complet</button></div>'
   +L.map((x,i)=>'<div class="ci"><span class="gn">'+(i+1)+'</span><div class="stack" style="gap:6px;min-width:0"><b>'+esc(x.t)+'</b><p class="small muted" style="margin:0">'+esc(x.d)+'</p>'+(x.b||'')+'</div></div>').join("")+'</section>';
}
function pageSuivi(){
  const T=typeStats(), E=estimate(), all=coachItems(), hab=S.meta.hab||{};
  let h='<div class="stack suivi"><h1>Suivi</h1>';
  h+='<section class="card stack"><h3>Priorités</h3>'+all.map((x,i)=>'<div class="ci"><span class="gn">'+(i+1)+'</span><div class="stack" style="gap:6px;min-width:0"><b>'+esc(x.t)+'</b><p class="small muted" style="margin:0">'+esc(x.d)+'</p>'+(x.b||'')+'</div></div>').join("")+'</section>';
  /* par sous-test */
  h+='<section class="card stack"><h3>Par sous-test</h3><div class="sst">'+[1,2,3,4,5,6].map(st=>{ const ks=Object.values(T).filter(t=>TYPES[t.k].st===st), n=ks.reduce((s,t)=>s+t.n,0), ok=ks.reduce((s,t)=>s+t.ok,0), er=ks.reduce((s,t)=>s+t.err,0), p=E&&E.per?E.per[st]:(n?ok/n:null);
    return '<button type="button" class="sstb'+(SUIVI.st===st?" on":"")+'" data-act="sust" data-st="'+st+'"><b>'+esc(ST_SHORT[st])+'</b><span class="v">'+(p!=null?fmt(15*p,1)+'<small>/15</small>':'–')+'</span><span class="bar '+(p==null?"":p>=0.833?"g":p<0.55?"r":"")+'"><i style="width:'+(p!=null?Math.round(100*p):0)+'%"></i></span><span class="tiny muted">'+n+' question'+(n>1?"s":"")+(er?' · '+er+' erreur'+(er>1?"s":""):'')+'</span></button>'; }).join("")+'</div><p class="tiny muted" style="margin:0">Objectif 500 : environ 12,5 sur 15 partout. Touche un sous-test pour filtrer les types.</p></section>';
  /* par type */
  const order={weak:0,slow:1,stale:2,wip:3,new:4,ok:5};
  const ks=Object.values(T).filter(t=>!SUIVI.st||TYPES[t.k].st===SUIVI.st).sort((a,b)=>order[a.status]-order[b.status]||b.prio-a.prio), news=ks.filter(t=>t.status==="new"), cut=!SUIVI.st&&!SUIVI.all&&news.length>3, shown=cut?ks.filter(t=>t.status!=="new"):ks;
  h+='<section class="card stack"><div class="row"><h3 class="grow" style="margin:0">Par type de question'+(SUIVI.st?' · '+esc(ST_SHORT[SUIVI.st]):'')+'</h3>'+(SUIVI.st?'<button type="button" class="link" data-act="sust" data-st="0">Tout</button>':'')+'</div><div class="stack" style="gap:6px">'
   +shown.map(t=>{ const ty=TYPES[t.k], lab=ST_LAB[t.status], op=SUIVI.open===t.k;
     return '<div class="trow'+(op?" open":"")+'"><button type="button" class="trh" data-act="suty" data-k="'+t.k+'" aria-expanded="'+op+'"><span class="grow"><b>'+esc(ty.n)+'</b><span class="tiny muted">'+(SUIVI.st?'':esc(ST_SHORT[ty.st])+' · ')+(t.n?Math.round(100*t.acc)+' % sur '+t.n+(t.avg!=null&&ty.st!==1?' · '+Math.round(t.avg)+' s':'')+(t.age!=null?' · '+(t.age?'il y a '+t.age+' j':"aujourd’hui"):''):'pas encore travaillé')+(t.err?' · '+t.err+' erreur'+(t.err>1?"s":""):'')+'</span></span><span class="badge '+lab[1]+'">'+lab[0]+'</span></button>'
      +(op?'<div class="trb"><p class="small" style="margin:0"><b>Méthode :</b> '+rich(ty.r||"")+'</p><p class="small" style="margin:0"><b>Réflexe :</b> '+rich(ty.v||"")+'</p>'+typeBtns(t.k)+'</div>':'')+'</div>'; }).join("")+'</div>'+(cut?'<button type="button" class="btn" data-act="suall">Voir les '+news.length+' types jamais vus</button>':'')
   +'<p class="tiny muted" style="margin:0">Faible : moins de 60 % de réussite. Trop lent : plus de 80 s en moyenne. À rafraîchir : réussi, mais pas revu depuis 10 jours ou plus. Acquis : 85 % ou plus sur au moins 5 questions.</p></section>';
  /* habitudes */
  const days=[]; for(let i=6;i>=0;i--) days.push(addD(today(),-i));
  const cnt=k=>days.filter(t=>(hab[dKey(t)]||{})[k]).length;
  h+='<section class="card stack"><h3>Habitudes de la semaine</h3><p class="small muted" style="margin:0">Le sommeil consolide ce que tu apprends ; le sport régulier aide la mémoire sur plusieurs mois. Coche honnêtement.</p><div class="hab"><span></span>'+days.map(t=>'<span class="tiny muted">'+esc(new Date(t).toLocaleDateString("fr-FR",{weekday:"narrow"}))+'</span>').join("")
   +[["s","Nuit 7 h+"],["p","Sport"],["c","Café le matin"]].map(([k,l])=>'<span class="small">'+l+'</span>'+days.map(t=>{ const on=!!(hab[dKey(t)]||{})[k]; return '<button type="button" class="hb'+(on?" on":"")+'" data-act="hab" data-t="'+t+'" data-k="'+k+'" aria-pressed="'+on+'" aria-label="'+esc(l+" · "+dFr(t))+'">✓</button>'; }).join("")).join("")+'</div>'
   +'<p class="small" style="margin:0">Cette semaine : <b>'+cnt("s")+'/7</b> nuits de 7 h ou plus · <b>'+cnt("p")+'</b> séance'+(cnt("p")>1?"s":"")+' de sport (vise 3) · <b>'+cnt("c")+'/7</b> jours sans café l’après-midi.</p></section>';
  APP().innerHTML=h+'</div>';
}
window.pageSuivi=pageSuivi; window.coachCard=coachCard;
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]"); if(!b) return; const a=b.dataset.act;
  if(a==="suall"){ SUIVI.all=true; const y=window.scrollY; pageSuivi(); window.scrollTo(0,y); }
  else if(a==="sust"){ SUIVI.st=+b.dataset.st; SUIVI.open=null; pageSuivi(); }
  else if(a==="suty"){ SUIVI.open=SUIVI.open===b.dataset.k?null:b.dataset.k; const y=window.scrollY; pageSuivi(); window.scrollTo(0,y); }
  else if(a==="hab"){ const t=+b.dataset.t, k=b.dataset.k, key=dKey(t); S.meta.hab=S.meta.hab||{}; const d=S.meta.hab[key]=S.meta.hab[key]||{}; d[k]=!d[k]; if(!d[k]) delete d[k]; touchMeta(); const y=window.scrollY; pageSuivi(); window.scrollTo(0,y); }
  else if(a==="patgo"&&window.patOpen){ patOpen(b.dataset.k); }
});
