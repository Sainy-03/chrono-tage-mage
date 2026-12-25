"use strict";
/* ================= Outils ================= */
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const DAY=864e5, LETTERS="ABCDE";
const fmt=(x,d)=>{ if(d===undefined)d=1; let s=(+x).toFixed(d); if(s.indexOf(".")>=0) s=s.replace(/0+$/,"").replace(/\.$/,""); return s.replace(".",",").replace(/^-/,"−"); };
const d0=ms=>{ const d=new Date(ms); return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(); };
const addD=(ms,n)=>{ const d=new Date(ms); return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n).getTime(); };
const today=()=>d0(Date.now());
const dFr=ms=>new Date(ms).toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
const secs=ms=>Math.round(ms/1000);
const mmss=s=>{ s=Math.max(0,Math.ceil(s)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };
function hashStr(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const shuffle=(arr,r)=>{ r=r||Math.random; const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick=(a,r)=>a[Math.floor((r||Math.random)()*a.length)];
function toast(m){ const t=$("#toast"); t.textContent=m; t.hidden=false; clearTimeout(toast.h); toast.h=setTimeout(()=>{t.hidden=true;},3200); }

/* Mini formules : ^ et _ , {a~b} fraction, √x, "texte" droit */
function tex(src){
  let i=0; const n=src.length;
  function group(){ i++; const parts=[""]; while(i<n&&src[i]!=="}"){ if(src[i]==="~"){parts.push("");i++;} else parts[parts.length-1]+=unit(); } i++; return parts.length===2?'<span class="fr"><span class="n">'+parts[0]+'</span><span class="d">'+parts[1]+"</span></span>":parts.join(""); }
  function arg(){ if(src[i]==="{") return group(); let s=""; if(src[i]==="-"||src[i]==="−"){s="−";i++;} if(/[0-9]/.test(src[i]||"")){ let d=""; while(i<n&&/[0-9]/.test(src[i])) d+=src[i++]; return s+d; } const c=src[i++]; return s+(/[A-Za-z]/.test(c)?"<i>"+c+"</i>":esc(c)); }
  function unit(){ const c=src[i]; if(c==="{") return group(); if(c==="^"||c==="_"){ i++; const t=c==="^"?"sup":"sub"; return "<"+t+">"+arg()+"</"+t+">"; } if(c==="√"){ i++; return '<span class="sq">√<span class="ov">'+arg()+"</span></span>"; } if(c==='"'){ i++; let t=""; while(i<n&&src[i]!=='"') t+=src[i++]; i++; return '<span class="up">'+esc(t)+"</span>"; } i++; return /[A-Za-z]/.test(c)?"<i>"+c+"</i>":esc(c); }
  let out=""; while(i<n) out+=unit(); return '<span class="m">'+out+"</span>";
}
/* Dominos et cartes */
const PIPS={0:[],1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
function domHalf(v,y){ if(v==="?") return '<text x="15" y="'+(y+19)+'" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">?</text>'; return (PIPS[v]||[]).map(([cx,cy])=>'<circle cx="'+(7+cx*8)+'" cy="'+(y+6+cy*8)+'" r="2.6" fill="currentColor"/>').join(""); }
function domino(a,b){ return '<svg class="dm do" width="30" height="58" viewBox="0 0 30 58" role="img" aria-label="domino '+a+' sur '+b+'"><rect x="1" y="1" width="28" height="56" rx="5" fill="var(--surface)" stroke="currentColor" stroke-width="1.6"/><line x1="4" y1="29" x2="26" y2="29" stroke="currentColor" stroke-width="1.2"/>'+domHalf(a==="?"?"?":+a,1)+domHalf(b==="?"?"?":+b,29)+"</svg>"; }
const SUIT={H:["♥",1,"cœur"],D:["♦",1,"carreau"],C:["♣",0,"trèfle"],S:["♠",0,"pique"]};
function card(v,s){ if(v==="?") return '<span class="dm" style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:52px;border:1.6px solid currentColor;border-radius:6px;font-weight:700">?</span>'; const su=SUIT[s]; const lab=v==="1"?"As":v; return '<span class="dm ca" role="img" aria-label="'+lab+' de '+su[2]+'" style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:38px;height:52px;border:1.6px solid currentColor;border-radius:6px;background:var(--surface);font:700 14px/1.1 var(--f-m);'+(su[1]?"color:var(--red)":"")+'"><span>'+esc(lab==="As"?"A":v)+'</span><span style="font-size:17px">'+su[0]+"</span></span>"; }
function fig(spec){
  if(spec==="?") return '<span class="dm fq">?</span>';
  const [shape,rot,fill,dots]=spec.split(","), f=fill==="f", n=+dots, R=' transform="rotate('+(+rot)+' 25 25)"';
  const geo=st=>{ if(shape==="arrow") return '<polygon points="25,5 38,20 30,20 30,44 20,44 20,20 12,20" '+st+'/>';
    if(shape==="tri") return '<polygon points="25,7 44,41 6,41" '+st+'/>';
    if(shape==="sq") return '<rect x="9" y="9" width="32" height="32" rx="1.5" '+st+'/>';
    if(shape==="pent"){ const p=[0,1,2,3,4].map(k=>{ const a=(-90+72*k)*Math.PI/180; return (25+19*Math.cos(a)).toFixed(1)+","+(27+19*Math.sin(a)).toFixed(1); }).join(" "); return '<polygon points="'+p+'" '+st+'/>'; }
    if(shape==="hand") return '<circle cx="25" cy="25" r="19" '+st+'/>';
    return ""; };
  /* Relief : la même forme décalée vers le bas à droite, plus sombre, sous la face du dessus (lumière en haut à gauche). */
  const side='fill="'+(f?"var(--fg-side-f)":"var(--fg-side)")+'" stroke="'+(f?"var(--fg-side-f)":"var(--fg-side)")+'" stroke-width="2.2" stroke-linejoin="round"';
  let b=[3.2,2.2,1.2].map(d=>'<g transform="translate('+(d*0.8).toFixed(2)+","+d+')"><g'+R+'>'+geo(side)+"</g></g>").join("");
  let top=geo('fill="'+(f?"var(--fg-full)":"var(--fg-empty)")+'" stroke="'+(f?"var(--fg-full)":"var(--fg-line)")+'" stroke-width="2.2" stroke-linejoin="round"');
  if(shape==="hand") top+='<line x1="25" y1="25" x2="25" y2="9" stroke="'+(f?"var(--fg-dot-f)":"var(--fg-line)")+'" stroke-width="3" stroke-linecap="round"/>';
  const dc=f?"var(--fg-dot-f)":"var(--fg-line)", cy=shape==="tri"?30:shape==="hand"?33:26, rows=n>3?[3,n-3]:[n];
  rows.forEach((m,ri)=>{ for(let i=0;i<m;i++){ const x=25+(i-(m-1)/2)*6.5, y=cy+ri*7-(rows.length>1?3:0); top+='<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="2.3" fill="'+dc+'"/>'; } });
  const nm={arrow:"flèche",tri:"triangle",sq:"carré",pent:"pentagone",hand:"cadran"}[shape]||shape;
  return '<svg class="dm fg3" width="52" height="52" viewBox="0 0 54 54" role="img" aria-label="'+nm+", "+rot+" degrés, "+(f?"plein":"vide")+", "+n+' point'+(n>1?"s":"")+'">'+b+"<g"+R+">"+top+"</g></svg>";
}
function rich(s){
  s=String(s==null?"":s);
  return s.split("$").map((p,k)=>{
    if(k%2) return tex(p);
    let h=esc(p).replace(/« /g,"«\u00a0").replace(/ ([»:;!?%€])/g,"\u00a0$1").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
    h=h.replace(/\[D:([0-6?])\|([0-6?])\]/g,(m,a,b)=>domino(a,b)).replace(/\[C:(\d{1,2}|\?)([HDCS]?)\]/g,(m,v,su)=>card(v,su)).replace(/\[F:(\?|[a-z]+,\d+,[ef],\d)\]/g,(m,sp)=>fig(sp));
    if(window.SPACE) h=SPACE.tok(h);
    return h;
  }).join("");
}

/* ================= Banque : tests écrits à la main ================= */
const CM_CH=["(1) seule suffit, mais pas (2) seule.","(2) seule suffit, mais pas (1) seule.","Les deux ensemble suffisent, mais aucune seule ne suffit.","Chacune suffit séparément.","Même ensemble, (1) et (2) ne suffisent pas."];
const BL=(window.BLANCS||[]).slice().sort((a,b)=>a.id<b.id?-1:1);
const Q={};
BL.forEach(b=>{ b.list=[]; for(let st=1;st<=6;st++){ (b.q[st]||[]).forEach((q,i)=>{
  q.id=b.id+"-"+st+"-"+(i+1); q.st=st; q.n=i+1; q.bid=b.id;
  if(st===4&&!q.c) q.c=CM_CH.slice();
  /* Ordre des réponses figé dans les fichiers de tests (plus de mélange automatique). */
  if(q.pos!==undefined&&q.a===0&&!q.placed){ const idx=[1,2,3,4], nc=[], nw={}; for(let i=0;i<5;i++){ if(i===q.pos){ nc[i]=q.c[0]; } else { const o=idx.shift(); nc[i]=q.c[o]; if(q.w&&q.w[o]!==undefined) nw[i]=q.w[o]; } } q.c=nc; q.w=nw; q.a=q.pos; q.placed=true; }
  q.s=q.s||55; Q[q.id]=q; b.list.push(q);
}); } });
/* Atelier 3D : hors tests blancs, hors estimation directe */
const A3=(window.ATELIER3D||[]).map((q,i)=>{ q.id="A3D-"+(i+1); q.st=6; q.n=i+1; q.bid="A3D"; q.s=q.s||55; Q[q.id]=q; return q; });

/* ================= État et sauvegarde ================= */
const KEY="tmchrono27";
let S={meta:{tr:{},u:0},att:{},err:{},pdf:{}}; /* pdf : questions importées par la personne depuis ses propres PDF (privées) */
try{ const r=localStorage.getItem(KEY); if(r){ const o=JSON.parse(r); S.meta=Object.assign(S.meta,o.meta||{}); S.att=o.att||{}; S.err=o.err||{}; S.pdf=o.pdf||{}; } }catch(e){}
const saveLocal=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} };
let DB=null, COL=null, IN=false; const PEND=new Map(); let PT=0;
function queueDoc(id){ if(!COL) return; PEND.set(id,1); clearTimeout(PT); PT=setTimeout(flush,700); }
/* Plusieurs appareils : SYNC garde la dernière version commune. Si seul un côté a changé, on prend ce côté ; si les deux ont changé, on fusionne sans rien perdre. */
const SYNC=(()=>{ try{ return JSON.parse(localStorage.getItem("tmsync")||"{}"); }catch(e){ return {}; } })(), SENT=new Set(), synced=(k,u)=>{ SYNC[k]=u; try{ localStorage.setItem("tmsync",JSON.stringify(SYNC)); }catch(e){} };
const isO=x=>x&&typeof x==="object"&&!Array.isArray(x), stab=x=>JSON.stringify(x,(k,v)=>isO(v)?Object.keys(v).sort().reduce((o,k)=>{ o[k]=v[k]; return o; },{}):v);
/* a = la version la plus récente, b = l’autre */
function mergeMeta(a,b){
  const o=JSON.parse(JSON.stringify(a)); b=JSON.parse(JSON.stringify(b)); const by=(k,best)=>{ if(!isO(b[k])) return; o[k]=isO(o[k])?o[k]:{}; Object.keys(b[k]).forEach(x=>{ o[k][x]=o[k][x]===undefined?b[k][x]:best(o[k][x],b[k][x]); }); }, more=f=>(x,y)=>(y[f]||0)>(x[f]||0)?y:x, tot=c=>Object.values(c||{}).reduce((s,x)=>s+((x&&x[0])||0),0);
  by("tr",more("n")); by("lv",more("t")); by("sea",more("n")); by("cal",(x,y)=>Object.assign({},y,x)); by("hab",(x,y)=>Object.assign({},y,x)); by("vu",(x,y)=>Object.assign({},y,x)); by("rap",(x,y)=>isO(x)&&isO(y)?((y.t||y.last||y.due||0)>(x.t||x.last||x.due||0)?y:x):x);
  by("cr",(x,y)=>Array.isArray(x)&&Array.isArray(y)?[...new Set(x.concat(y))].sort((p,q)=>p-q):isO(x)&&isO(y)?((y.b||0)>(x.b||0)?y:x):x);
  by("pf",(x,y)=>(y.n||0)>(x.n||0)||((y.n||0)===(x.n||0)&&(y.s||0)>(x.s||0))?Object.assign({},y,{off:x.off}):x);
  if(b.exp){ const s={}; (o.exp||[]).concat(b.exp).forEach(x=>s[x.t]=x); o.exp=Object.values(s).sort((x,y)=>x.t-y.t).slice(-30); } if(tot(b.cf)>tot(o.cf)) o.cf=b.cf; if(b.diag&&(!o.diag||(b.diag.t||0)>(o.diag.t||0))) o.diag=b.diag;
  if(isO(b.jeu)){ if(!isO(o.jeu)) o.jeu=b.jeu; else { const A=o.jeu, B=b.jeu, w=j=>(j.lv||[]).reduce((s,x)=>s+(x.w?1000:0)+(x.n||0),0), m=(k,f)=>{ A[k]=A[k]||{}; Object.keys(B[k]||{}).forEach(x=>{ A[k][x]=A[k][x]===undefined?B[k][x]:f(A[k][x],B[k][x]); }); }; if(w(B)>w(A)) A.lv=B.lv; m("o",(x,y)=>(y.w?1e4:0)+(y.n||0)>(x.w?1e4:0)+(x.n||0)?y:x); m("ok",Math.max); m("q",Math.max); } }
  Object.keys(b).forEach(k=>{ if(o[k]===undefined) o[k]=b[k]; }); return o; }
/* Une version arrive du compte. Renvoie [version à garder, faut-il la renvoyer au compte ?] */
function reconcile(k,mine,theirs,merge){
  const mu=(mine&&mine.u)||0, tu=theirs.u||0; if(SENT.has(k+tu)) synced(k,tu); /* l’écho de notre propre envoi */ if(tu===SYNC[k]&&mu>=tu) return [mine,mu>tu];
  if(!mu||(mu===SYNC[k]&&tu>mu)){ synced(k,tu); return [theirs,false]; }
  if(mu===tu){ synced(k,tu); return [mine,false]; }
  const M=tu>mu?merge(theirs,mine):merge(mine,theirs), bare=x=>{ const y=Object.assign({},x); delete y.u; return stab(y); };
  if(bare(M)===bare(theirs)){ synced(k,tu); return [Object.assign(M,{u:tu}),false]; }
  SYNC[k]=tu; M.u=Math.max(Date.now(),tu+1,mu+1); return [M,true]; }
async function flush(){ if(!COL||!IN) return; const ids=[...PEND.keys()]; PEND.clear(); for(const id of ids){ let data=null; if(id==="meta") data=S.meta; else if(id==="auto") data=window.AUTO&&AUTO.state(); else if(id.startsWith("a_")) data=S.att[id.slice(2)]; else if(id.startsWith("e_")) data=S.err[id.slice(2)]; else if(id.startsWith("p_")) data=S.pdf[id.slice(2)]; /* shortcut: un document par PDF importé (≈100 Ko), à découper par sous-test si la limite de taille d’un document est atteinte */ if(!data) continue; try{ const u=data.u; if(id==="meta"||id==="auto") SENT.add(id+u); await COL.doc(id).set(Object.assign(JSON.parse(JSON.stringify(data)),{_k:id})); if(id==="meta"||id==="auto") synced(id,u); }catch(e){ console.warn("sync",e); } } }
function save(docs){ saveLocal(); (docs||[]).forEach(queueDoc); }
function touchMeta(){ S.meta.u=Date.now(); save(["meta"]); }
/* Fiches déjà ouvertes : m = méthodes, t = questions types, s = stratégies (barres de la page Apprendre) */
function vuMark(k,id){ const v=S.meta.vu||(S.meta.vu={}), m=v[k]||(v[k]={}); if(!m[id]){ m[id]=1; touchMeta(); } }
const vuN=k=>Object.keys((S.meta.vu||{})[k]||{}).length;
(async()=>{ try{
  if(!(window.claude&&window.claude.use)) return;
  const db=await window.claude.use("db"), user=await window.claude.use("user"); if(!db||!user) return;
  const id=await user.id(); if(!id) return; DB=db; COL=db.collection("data/users/"+id);
  let first=true, seen={};
  COL.onSnapshot(snap=>{
    let changed=false;
    (snap.docs||[]).forEach(d=>{ const data=d.data&&d.data(); if(!data) return; const k=d.id||data._k; const o=JSON.parse(JSON.stringify(data)); /* copie complète : les données reçues du compte sont en lecture seule */ delete o._k;
      if(k==="meta"){ seen.meta=1; const u=S.meta.u, [m,push]=reconcile("meta",S.meta,o,mergeMeta); if(m!==S.meta||m.u!==u){ S.meta=m; changed=true; } if(push) queueDoc("meta"); }
      else if(k==="auto"){ seen.auto=1; if(window.AUTO){ if(AUTO.take(o)) changed=true; } else window.AUTO_IN=o; }
      else if(k&&k.startsWith("a_")){ const x=k.slice(2); if(!S.att[x]||(o.u||0)>(S.att[x].u||0)){ S.att[x]=o; changed=true; } }
      else if(k&&k.startsWith("e_")){ const x=k.slice(2); if(!S.err[x]||(o.u||0)>(S.err[x].u||0)){ S.err[x]=o; changed=true; } }
      else if(k&&k.startsWith("p_")){ const x=k.slice(2); if(!S.pdf[x]||(o.u||0)>(S.pdf[x].u||0)){ S.pdf[x]=o; changed=true; } } });
    if(first&&!(snap.metadata&&snap.metadata.fromCache)){ first=false; IN=true; /* on n’envoie rien avant d’avoir lu le compte : un appareil vide n’écrase plus les progrès */ Object.keys(S.att).forEach(k=>queueDoc("a_"+k)); Object.keys(S.err).forEach(k=>queueDoc("e_"+k)); Object.keys(S.pdf).forEach(k=>queueDoc("p_"+k)); if(S.meta.u&&!seen.meta) queueDoc("meta"); if(!seen.auto&&window.AUTO&&AUTO.state().u) queueDoc("auto"); if(PEND.size) queueDoc([...PEND.keys()][0]); }
    if(changed){ saveLocal(); if(!RUN&&!REV&&!(window.PFA&&PFA.W)&&!(window.SEA&&SEA.SE)&&!(window.AUTO&&AUTO.busy())) render(); }
  },e=>console.warn(e));
}catch(e){ console.warn("db indisponible",e); } })();

/* ================= Calendrier : 2 tests par semaine + travail quotidien ================= */
const EXAM=new Date(EXAM_YMD[0],EXAM_YMD[1],EXAM_YMD[2]).getTime();
const CAL0=new Date(2026,11,19).getTime(); /* nouveau départ : samedi 19 décembre 2026 */
const PH2=new Date(2027,0,18).getTime(), PH3=new Date(2027,1,15).getTime();
const PROF0=new Date(2026,11,23).getTime(), XDEB=new Date(2027,0,17).getTime(), XEND=new Date(2027,1,7).getTime(); /* programme strict dès le 23 décembre */
const LIGHT=["2026-12-24","2026-12-25","2026-12-31","2027-01-01"];
function phaseOf(t){ if(t<CAL0||t>=EXAM) return null; if(t<PH2) return {n:1,l:"Phase 1 · Fondations",d:"apprendre les méthodes et les automatismes"}; if(t<PH3) return {n:2,l:"Phase 2 · Vitesse",d:"mêmes exercices, mais chronométrés"}; return {n:3,l:"Phase 3 · Conditions réelles",d:"tests à 13 h 15, mini-tests mélangés, zéro case vide"}; }
const CALEND=addD(EXAM,-(new Date(EXAM).getDay()||7)); /* dimanche avant l’épreuve */
const SLOTS=(()=>{ const L=[]; let t=CAL0, m=0, x=0;
  /* week-end seulement : le samedi un test de l’appli ; le dimanche, 3 tests de livre fin janvier, puis un 2e test de l’appli en février */
  while(t<CALEND){ const wd=new Date(t).getDay(); if(t>=PROF0){ if(wd===6||(wd===0&&t>=XEND)) L.push({t,k:"m",i:m++}); else if(wd===0&&t>=XDEB) L.push({t,k:"x",i:x++}); } t=addD(t,1); } return L; })();
const firstAtts=k=>Object.values(S.att).filter(a=>!a.del&&a.first&&a.k===k&&a.full!==false).sort((a,b)=>a.d-b.d);
function slotStatus(sl){ const n=firstAtts(sl.k).length; if(sl.i<n) return "done"; if(sl.t<today()) return "late"; if(sl.t===today()) return "today"; return "next"; }
function nextSlot(){ return SLOTS.find(s=>slotStatus(s)!=="done"); }
const ROT=[2,4,6,3,5,1]; /* calcul et conditions minimales d’abord */
const dKey=t=>{ const d=new Date(t); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
let CALSEL=null;
/* Dès le 26 décembre, la journée commence par les erreurs : sinon on enchaîne les cartes et les erreurs s’accumulent */
const ERR1=new Date(2026,11,26).getTime(), ERRB={k:"err",l:"Tes erreurs : 8 questions",d:"Celles que tu répètes passent en premier",min:15};
function dayPlan(t){
  if(t===EXAM) return {exam:true,items:[]};
  if(t<CAL0||t>EXAM) return {items:[]};
  const sl=SLOTS.find(s=>s.t===t), L=[];
  if(sl){ const b=sl.k==="m"?BL[sl.i]:null;
    L.push({k:"test",sl,l:(sl.k==="m"?(b?b.t:"Test blanc (prochain lot)"):"Test blanc d’un de tes livres")+(t>=addD(EXAM,-28)?" · à 13 h 15, comme le jour J":""),min:120});
    if(t<PROF0||new Date(t).getDay()===0) L.push({k:"err",l:"Corriger les erreurs du test",min:t<PROF0?20:45}); }
  else if(t===addD(EXAM,-1)){ L.push({k:"memo",l:"Veille : relire tes cartes « pièges », rien de nouveau",min:15},{k:"sleep",l:"Préparer convocation et pièce d’identité, coucher à l’heure habituelle",min:10}); }
  else if(t>CALEND){ L.push({k:"memo",l:"Séance Mémo (cartes), pas de nouveau chapitre",min:10},{k:"err",l:"Revoir les erreurs dues",min:15}); }
  else if(LIGHT.includes(dKey(t))){ if(t<PROF0) L.push({k:"memo",l:"Jour de fête : juste la séance Mémo",min:10}); else if(t>=ERR1) L.push(ERRB,{k:"duel",l:"Duels de Raisonnement",d:"8 justes pour finir",min:20}); else L.push({k:"calc",l:"Jour de fête : 20 cartes",min:10},{k:"duel",l:"Duels de Raisonnement",d:"8 justes pour finir",min:20}); }
  else if(t>=PROF0){ /* programme du prof : le plus dur d’abord, 7 blocs, environ 3 h 30 + pauses */
    let n=0; for(let u=PROF0;u<t;u=addD(u,1)){ const w=new Date(u).getDay(); if(w&&w!==6&&!LIGHT.includes(dKey(u))) n++; }
    const st=ROT.filter(x=>x!==1)[n%5], bk=[3,2,5,3,4,6,1][n%7], fat=((S.meta.pr||{}).fat||{})[dKey(t)], sun=new Date(t).getDay()===0;
    const D={k:"duel",l:"Duels de Raisonnement",d:"Il reste 2 réponses, tu choisis la bonne. 8 justes pour finir",min:20}, G={k:"jeu",l:"Le jeu"+(fat?" : une leçon":" : avance d’un niveau environ"),d:fat?"Une leçon, ou deux paquets de cartes":"Une leçon compte 1, un paquet ou un calcul 0,5, un boss 2. Il faut 4",min:fat?20:45,goal:fat?1:4}, E={k:"err",l:sun?"Corriger le test d’hier, question par question":"Revoir tes erreurs",d:"Refais-les sans regarder la réponse",min:sun?60:20};
    if(sun) L.push(E,D); else if(fat) L.push(...(t>=ERR1?[ERRB,D,G]:[D,G,E])); else L.push(...(t>=ERR1?[ERRB,D,G,{k:"calc",l:"20 cartes",d:"Pas plus de 20",min:10}]:[{k:"calc",l:"Échauffement : 20 cartes",d:"Pas plus : garde ta tête pour la suite",min:10},D,G,E]),{k:"vit",st,l:"Vitesse : 15 questions · "+ST_SHORT[st],d:"Moins de 80 secondes par question",min:25},{k:"sea",l:"Séance guidée",d:"Des questions mélangées, choisies pour toi",min:30},{k:"livre",l:"Livre : 20 questions · "+ST_SHORT[bk],d:"La Bible ou Mister TAGE MAGE, avec un chrono de 25 min, puis tu corriges",min:60}); }
  else { let n=0; for(let u=CAL0;u<t;u=addD(u,1)){ const w=new Date(u).getDay(); if(w!==3&&w!==0&&!LIGHT.includes(dKey(u))) n++; } const st=ROT[n%6], ph=phaseOf(t).n;
    L.push({k:"memo",l:"Séance Mémo (cartes)",min:10},{k:"err",l:"Revoir les erreurs dues",min:15});
    if(ph===1) L.push({k:"st",st,l:"Sous-test ciblé : "+ST_NAMES[st],min:20});
    else if(ph===2) L.push({k:"st",st,l:"Sous-test chronométré : "+ST_NAMES[st]+" · 80 s par question max",min:25});
    else L.push({k:"mini",l:"Mini-test mélangé de 15 questions (5 sous-tests) · chrono",min:25}); }
  return {sl,items:L};
}
/* Trois paliers par jour : le minimum garde la série et ouvre l’appli, « bien » est une vraie journée, « complet » finit tout */
const tiers=n=>n>=6?[2,4,n]:n===3?[1,2,3]:n===2?[1,2]:n?[n]:[];
const TIERN=n=>n>=3?["Minimum","Bien","Complet"]:n===2?["Minimum","Complet"]:["Complet"];
function dayState(t){ const L=dayPlan(t).items, n=L.length, d=L.filter(i=>itemDone(i,t)).length, T=tiers(n), min=T[0]||0; return {L,n,d,T,min,ok:n>0&&d>=min,all:n>0&&d===n}; }
function itemDone(it,t){
  const c=(S.meta.cal||{})[dKey(t)]||{};
  if(it.k==="test") return slotStatus(it.sl)==="done";
  if(it.k==="memo") return !!(window.AUTO&&AUTO.ST.days&&AUTO.ST.days[dKey(t)]);
  if(it.k==="err") return !!c.err||(t===today()&&!dueErrs().length&&!(it.sl&&slotStatus(it.sl)!=="done"));
  if(c[it.k]) return true; if(t!==today()) return false;
  if(it.k==="calc") return !!(window.AUTO&&(AUTO.state().days||{})[dKey(t)]>=20);
  if(it.k==="jeu"){ const d=(S.meta.jeu||{}).d; return !!(d&&d.d===dKey(t)&&d.n>=it.goal); }
  if(it.k==="sea") return !!(((S.meta.sea||{})[dKey(t)]||{}).f);
  return false;
}
function itemBtn(it){
  if(it.k==="test") return it.sl.k==="m"&&BL[it.sl.i]?'<button type="button" class="btn sm pri" data-act="start" data-id="'+BL[it.sl.i].id+'">Commencer</button>':'<button type="button" class="btn sm pri" data-act="xstart">Feuille de réponses</button>';
  if(it.k==="memo") return '<button type="button" class="btn sm" data-act="a-daily">Lancer</button>';
  if(it.k==="err") return '<button type="button" class="btn sm" data-act="review">Revoir</button>';
  if(it.k==="sleep"||it.k==="livre") return "";
  if(["calc","duel","jeu","vit","sea"].includes(it.k)) return '<button type="button" class="btn sm" data-act="y-run" data-k="'+it.k+'">Lancer</button>';
  if(it.k==="mini") return '<button type="button" class="btn sm" data-act="mini" data-st="23456">Lancer</button>';
  if(it.k==="st") return it.st!==1?'<button type="button" class="btn sm" data-act="mix" data-st="'+it.st+'">S’entraîner</button>':'<button type="button" class="btn sm" data-go="blancs">Un texte</button>';
  return "";
}
function dayHtml(t){
  const P=dayPlan(t), isT=t===today();
  let h='<div class="cday"><div class="row" style="justify-content:space-between;align-items:baseline"><b class="cdt">'+(isT?"Aujourd’hui":esc(dFr(t)))+'</b>';
  if(P.exam) return h+'</div><p class="small" style="margin:0">Jour du TAGE MAGE. Dors bien la veille, arrive en avance, pièce d’identité en main.</p></div>';
  if(!P.items.length) return h+'</div><p class="small muted" style="margin:0">'+(t<CAL0?"Le programme commence demain, samedi 19 décembre.":"Rien de prévu ce jour-là.")+'</p></div>';
  const ph=phaseOf(t); if(ph) h='<div class="cday"><span class="phb ph'+ph.n+'">'+ph.l+'</span><div class="row" style="justify-content:space-between;align-items:baseline"><b class="cdt">'+(isT?"Aujourd’hui":esc(dFr(t)))+'</b>';
  const nd=P.items.filter(it=>itemDone(it,t)).length, min=P.items.reduce((a,it)=>a+it.min,0);
  h+='<span class="small muted">'+nd+' / '+P.items.length+' · ≈ '+(min>=60?Math.floor(min/60)+' h '+String(min%60).padStart(2,"0"):min+' min')+'</span></div><div class="citems">';
  P.items.forEach(it=>{ const dn=itemDone(it,t), man=it.k==="err"||it.k==="st"||it.k==="sleep"||it.k==="livre"||it.k==="mini", late=!dn&&t<today()&&!dayState(t).ok;
    h+='<div class="citem'+(dn?" done":"")+'">'+(man?'<button type="button" class="cchk" data-act="calck" data-t="'+t+'" data-k="'+it.k+'" aria-pressed="'+dn+'" aria-label="Marquer comme fait">✓</button>':'<span class="cchk" aria-hidden="true">✓</span>')
      +'<div class="grow"><b>'+esc(it.l)+'</b><span class="small muted">≈ '+(it.min>=60?it.min/60+' h':it.min+' min')+(late?' · <span class="badge ko">en retard</span>':'')+(!man&&!dn?' · se coche tout seul':'')+'</span></div>'+((isT||t<today())&&!dn?itemBtn(it):'')+'</div>'; });
  return h+'</div>'+(isT&&t<PROF0&&!P.sl&&P.items.length>1&&nd<P.items.length&&window.seaCard?'<p class="tiny muted" style="margin:0">Une séance de 20 min ou plus coche tout le programme du jour.</p>':'')+'</div>';
}
function calHtml(){
  const sel=CALSEL===null?Math.min(Math.max(today(),CAL0),EXAM):CALSEL;
  let h=dayHtml(sel)+'<div class="cal">'+["L","M","M","J","V","S","D"].map(x=>'<div class="h">'+x+"</div>").join("");
  let t=addD(CAL0,-((new Date(CAL0).getDay()+6)%7)); let end=addD(EXAM,(7-new Date(EXAM).getDay())%7);
  if(!VIEW.calfull){ t=addD(sel,-((new Date(sel).getDay()+6)%7)); end=addD(t,6); }
  while(t<=end){ const dd=new Date(t);
    const P=dayPlan(t); let cls="d", lab="";
    if(t===EXAM){ cls+=" jj"; lab="J"; }
    else if(P.items.length){ const nd=P.items.filter(it=>itemDone(it,t)).length; if(P.sl){ cls+=" "+P.sl.k; lab="test"; } if(nd>=(tiers(P.items.length)[0]||1)) cls+=" done"; else if(t<today()) cls+=nd?" part":" late"; }
    else cls+=" off";
    if(t===today()) cls+=" today"; if(t===sel) cls+=" sel";
    if(!lab&&(dd.getDate()===1||t===addD(CAL0,-((new Date(CAL0).getDay()+6)%7)))) lab=dd.toLocaleDateString("fr-FR",{month:"short"});
    h+='<button type="button" class="'+cls+'" data-act="calsel" data-t="'+t+'" aria-label="'+esc(dFr(t))+'"><b>'+dd.getDate()+"</b>"+(lab?"<span>"+lab+"</span>":"")+"</button>"; t=addD(t,1); }
  h+='</div><button type="button" class="link" data-act="calfull" style="align-self:flex-start;margin-top:6px">'+(VIEW.calfull?"Voir seulement cette semaine":"Voir tout le calendrier jusqu’au "+EXAM_FR_S)+'</button>';
  return h+'<div class="row tiny muted cleg" style="margin-top:8px;flex-wrap:wrap;gap:6px 10px"><span><i class="lg m"></i>test (le mien)</span><span><i class="lg x"></i>test d’un livre</span><span><i class="lg done"></i>minimum fait</span><span><i class="lg late"></i>rien fait</span></div><details class="tiny muted"><summary>Comment marche ce programme ?</summary><p style="margin:6px 0 0">Samedi : un test complet de l’appli. Dimanche : tu corriges le test. Les 17, 24 et 31 janvier : un test de tes livres en plus. En février : un 2e test de l’appli le dimanche. Du lundi au vendredi : 7 blocs, environ 3 h 30 sans les pauses. Le minimum : 2 blocs (environ 35 min), tes erreurs puis les duels. Il garde ta série et ouvre toute l’appli. 24, 25, 31 déc. et 1er janv. : jours légers. Touche un jour pour voir son programme.</p></details>';
}

/* ================= Bibliothèque de tests gratuits (repérés par une recherche Gemini, déc. 2026) ================= */
const RES=[
 {id:"teachero",n:"Teachero",u:"https://www.teachero.fr/tage-mage-blanc/complet/",f:"c",d:"1 test complet sans compte, jusqu’à 15 avec un compte gratuit. Financé par Prepaya : questions peut-être proches."},
 {id:"prepaya",n:"Prepaya",u:"https://www.prepaya.fr/tests-blancs/",f:"c",d:"Test complet sans compte, score sur 600."},
 {id:"ftm1",n:"France Tage Mage n°1",u:"https://prepa-tage-mage.fr/test-blanc-tage-mage-gratuit/",f:"c",d:"Sans inscription, corrigé complet, imprimable."},
 {id:"ftm2",n:"France Tage Mage n°2",u:"https://prepa-tage-mage.fr/test-blanc-tage-mage-2/",f:"c",d:"Score gratuit ; corrigé détaillé contre tes coordonnées."},
 {id:"uptest",n:"Uptest",u:"https://uptest.fr/test-blanc-tage-mage",f:"c",d:"Sans inscription ; compte gratuit pour voir les corrections."},
 {id:"magetoo",n:"Magetoo",u:"https://magetoo.fr/test-tage-mage-gratuit",f:"c",d:"Compte gratuit ; corrections expliquées limitées à 3 erreurs."},
 {id:"aurlom",n:"Aurlom",u:"https://www.aurlom.com/tage-mage/tests-blancs",f:"c",d:"Test complet gratuit."},
 {id:"mastercampus",n:"Master Campus",u:"https://mastercampus.fr/",f:"c",d:"Offre découverte : 1 examen blanc complet."},
 {id:"ipesup",n:"IPESUP · cahiers par sous-test (PDF)",u:"https://www.ipesup.fr/les-cahiers-ipesup-ast-tage-mage-blanc/",f:"s",d:"PDF de 15 questions en 20 min par sous-test, avec corrigés. Datés de 2023-2024 : ignore les points négatifs."},
 {id:"ftmlog",n:"France Tage Mage · Logique (PDF)",u:"https://prepa-tage-mage.fr/wp-content/uploads/2025/04/tage-mage_logique_2012.pdf",f:"s",d:"Sous-test Logique, sujet ancien (2012)."},
 {id:"hello",n:"Hello Prépa · mini test (PDF)",u:"https://www.hello-tage-mage.com/tage-mage-blanc-gratuit",f:"m",d:"30 questions en 42 min, formulaire à remplir."},
 {id:"aurlompos",n:"Aurlom · test de positionnement",u:"https://www.aurlom.com/tests-de-positionnement/tage-mage",f:"m",d:"30 questions en 36 min, sans compte."},
 {id:"tagemajor",n:"TageMajor · mini test",u:"https://tagemajor.com/test-gratuit-tage-mage-tage-major/",f:"m",d:"15 questions en 20 min."},
 {id:"fnege",n:"FNEGE · tests blancs officiels (payants)",u:"https://www.tagemage.fr/inscription/produits",f:"o",d:"Anciens sujets officiels : les plus proches du vrai test. Prix à vérifier sur le site."},
 {id:"livret",n:"FNEGE · livret du candidat",u:"https://www.tagemage.fr/page/livret-du-candidat",f:"o",d:"Consignes et exemples officiels, gratuit."}
];
const resUsed=()=>new Set(Object.values(S.att).filter(a=>!a.del&&a.res).map(a=>a.res+(a.full===false?"-"+Object.keys(a.st||{})[0]:"")));
const nextRes=()=>{ const u=resUsed(); return RES.find(r=>r.f==="c"&&!u.has(r.id)); };
function resHtml(){
  const u=resUsed(), G=[["c","Tests complets gratuits (90 questions)"],["s","Par sous-test (15 questions, PDF)"],["m","Tests courts (à faire sur leur site)"],["o","Officiel FNEGE"]];
  return '<details class="card dt"><summary><b>Tests gratuits ailleurs</b><span>'+RES.length+' liens vers des prépas et la FNEGE</span></summary><div class="stack"><p class="tiny muted">Repérés par une recherche Gemini en décembre 2026, non vérifiés un par un : ouvre-les pour confirmer qu’ils sont toujours gratuits. Questions des prépas, pas officielles. Leurs barèmes anciens avec points négatifs ne s’appliquent plus : coche toujours.</p>'
   +G.map(([f,t])=>'<div class="stack" style="gap:0"><div class="small" style="font-weight:700;margin-top:6px">'+t+"</div>"+RES.filter(r=>r.f===f).map(r=>{ const done=f==="c"&&u.has(r.id); return '<div class="lrow"><div class="grow"><b>'+esc(r.n)+"</b>"+(done?' <span class="badge ok">fait</span>':"")+'<div class="tiny muted">'+esc(r.d)+'</div></div><a class="btn sm" href="'+esc(r.u)+'" target="_blank" rel="noopener noreferrer">Ouvrir</a>'+(f==="c"?'<button type="button" class="btn sm pri" data-act="xres" data-id="'+r.id+'">Feuille</button>':f==="s"?'<button type="button" class="btn sm pri" data-act="xsub" data-id="'+r.id+'">Feuille</button>':"")+"</div>"+(f==="s"&&VIEW.xsub===r.id?'<div class="chips" style="padding:6px 0">'+[1,2,3,4,5,6].map(st=>'<button type="button" class="chip" data-act="xsubgo" data-id="'+r.id+'" data-st="'+st+'"'+(u.has(r.id+"-"+st)?' aria-pressed="true"':"")+">"+esc(ST_SHORT[st])+"</button>").join("")+"</div>":""); }).join("")+"</div>").join("")+"</div></details>";
}

/* ================= Statistiques, estimateur, Pareto ================= */
function attScore(a){ let c=0; for(let st=1;st<=6;st++) c+=(a.st&&a.st[st]?a.st[st].c:0); return {c,score:Math.round(c*20/3)}; }
/* Score estimé : seulement des tests faits pour la première fois, jamais l’entraînement (il est plus facile que le vrai test et ferait monter le chiffre) */
function estimate(){
  const atts=Object.values(S.att).filter(a=>!a.del&&a.first&&a.done).sort((a,b)=>b.d-a.d);
  const per={}; let varC=0, have=0, sumC=0;
  for(let st=1;st<=6;st++){
    let sw=0,sc=0; atts.forEach((a,r)=>{ if(a.st&&a.st[st]&&a.st[st].n&&!(a.seen&&a.seen.indexOf(st)>=0)){ const w=Math.pow(0.75,r); sw+=w; sc+=w*a.st[st].c/15; } });
    let p=null, neff=0;
    if(sw>0){ p=sc/sw; neff=15*sw; }
    per[st]=p; if(p!==null){ have++; sumC+=15*p; varC+=225*p*(1-p)/Math.max(neff,1); }
  }
  if(!have||!atts.some(a=>a.full!==false)) return null; /* pas de score avant un vrai test complet */
  if(have<6){ const avg=sumC/(15*have); for(let st=1;st<=6;st++) if(per[st]===null){ per[st]=avg; sumC+=15*avg; varC+=225*avg*(1-avg)/5; } }
  let sd=20/3*Math.sqrt(varC);
  const fullA=atts.filter(a=>a.full!==false); const sc=fullA.map(a=>attScore(a).score);
  if(sc.length>=3){ const m=sc.reduce((x,y)=>x+y,0)/sc.length; const emp=Math.sqrt(sc.reduce((x,y)=>x+(y-m)*(y-m),0)/(sc.length-1)); sd=Math.max(sd,emp*0.7); }
  const score=Math.round(sumC*20/3);
  let trend=null; if(sc.length>=3){ const ys=sc.slice(0,6).reverse(), n=ys.length, xm=(n-1)/2, ym=ys.reduce((a,b)=>a+b,0)/n; let nu=0,de=0; ys.forEach((y,i)=>{nu+=(i-xm)*(y-ym);de+=(i-xm)*(i-xm);}); trend=nu/de; }
  const rel=fullA.length>=4?"bonne":fullA.length>=2?"moyenne":"faible";
  const avgOf=k=>{ const L=fullA.filter(a=>a.k===k).slice(0,3).map(a=>attScore(a).score); return L.length?Math.round(L.reduce((x,y)=>x+y,0)/L.length):null; };
  return {score,lo:Math.max(0,Math.round(score-1.64*sd)),hi:Math.min(600,Math.round(score+1.64*sd)),per,correct:sumC,n:fullA.length,rel,trend,m:avgOf("m"),x:avgOf("x")};
}
function pareto(){
  const T={};
  const add=(k,lost,slow,okq)=>{ if(!k) return; const t=T[k]||(T[k]={k,n:0,lost:0,slow:0,ok:0}); t.n++; t.lost+=lost; t.slow+=slow; t.ok+=okq; };
  Object.values(S.att).filter(a=>!a.del&&a.first&&a.done).forEach(a=>{ for(let st=1;st<=6;st++){ const r=a.st&&a.st[st]; if(!r||(a.seen&&a.seen.indexOf(st)>=0)) continue;
    (r.ok||[]).forEach((ok,i)=>{ let k=null; if(a.k==="m"){ const q=Q[a.bid+"-"+st+"-"+(i+1)]; k=q&&q.k; } else k=(a.types&&a.types[st]&&a.types[st][i])||(ok?null:"x-autre");
      const slow=ok&&st!==1&&r.ms&&r.ms[i]>55000?1:0; add(k,ok?0:1,slow,ok?1:0); }); } });
  const L=Object.values(T).filter(t=>t.lost+t.slow>0).sort((a,b)=>(b.lost+0.5*b.slow)-(a.lost+0.5*a.slow));
  const tot=L.reduce((s,t)=>s+t.lost+0.5*t.slow,0); let cum=0; L.forEach(t=>{ cum+=t.lost+0.5*t.slow; t.cum=tot?cum/tot:0; });
  let cut=L.findIndex(t=>t.cum>=0.8); return {L,tot,top:cut<0?L.length:cut+1};
}

/* ================= Cahier d'erreurs ================= */
const STEPS=[1,7,21]; /* J+1, J+7, J+21 : écarts croissants (Cepeda et al. 2008) */
function errAdd(o){ const k=o.k; const prev=S.err[k]; const e=Object.assign({step:0,due:addD(today(),1),done:false,d:Date.now(),hits:(prev&&prev.hits||0)+1},o,{u:Date.now()}); if(prev&&prev.note&&!o.note) e.note=prev.note; const h0=(prev&&!prev.del&&(prev.chs||(prev.ch!=null?[prev.ch]:[])))||[]; e.chs=h0.concat(o.ch!=null?[o.ch]:[]).slice(-6); if(prev&&!prev.del&&prev.d) e.d=prev.d; S.err[k]=e; return "e_"+k; }
/* Contexte « récidive » : à calculer AVANT d'enregistrer la nouvelle erreur. */
function recCtx(prev,ans,good){
  if(!prev||prev.del) return null; const hist=(prev.chs||(prev.ch!=null?[prev.ch]:[])).filter(x=>x!=null&&x!==good);
  const last=hist.length?hist[hist.length-1]:null;
  return {n:(prev.hits||1)+1,prev:last,same:last!=null&&last===ans,since:prev.d?new Date(prev.d).toLocaleDateString("fr-FR",{day:"numeric",month:"long"}):""};
}
/* Série d'erreurs dans une session de révision ou d'entraînement */
function streakUpd(ok){ if(!REV) return; if(ok){ REV.broke=(REV.streak||0)>=2; REV.streak=0; REV.pause=false; } else { REV.broke=false; REV.streak=(REV.streak||0)+1; REV.pause=REV.streak>=3&&REV.streak%3===0; } }
function genQ(g){ const t=TYPES[g.k]||{}; return {q:g.q,c:g.c,a:g.a,m:g.m,k:g.k,sc:g.sc,cube:g.cube||null,stack:g.stack||null,gk:g.gk||null,s:55,st:t.st,r:t.r,v:t.v,gen:true}; }
function bibleChips(){ const done=new Set(Object.values(S.att).filter(a=>!a.del&&a.k==="x").map(a=>a.name)); let n=0;
  const ch=Array.from({length:15},(_,i)=>{ const nm="Bible TAGE MAGE 2025 · Test blanc "+(i+1), d=done.has(nm); if(d) n++; return '<button type="button" class="chip'+(d?" done":"")+'" data-act="xpre" data-n="'+(i+1)+'" aria-label="Test blanc '+(i+1)+(d?", déjà fait":"")+'">'+(d?"✓ ":"")+(i+1)+"</button>"; }).join("");
  return '<div class="small"><b>Bible du TAGE MAGE 2025</b> · '+n+" test"+(n>1?"s":"")+' blanc'+(n>1?"s":"")+' sur 15 faits</div><div class="chips bch">'+ch+"</div>"; }
function mtmCard(){ return '<section class="card stack"><div class="row"><h3 class="grow" style="margin:0">Si tu utilises Mister TAGE MAGE</h3></div><p class="small muted" style="margin:0">Raccourcis vers ce site, sans lien avec cette appli : il faut y avoir un compte. Ici, tu as les questions corrigées pas à pas.</p><div class="chips mtmc">'+MTM.home.map(x=>mtmA(x[0],x[1])).join("")+'</div><details class="tiny"><summary>Plus de liens</summary><div class="chips mtmc" style="margin-top:6px">'+MTM.more.map(x=>mtmA(x[0],x[1])).join("")+"</div></details></section>"; }
function mmRow(id){ const t=(S.meta.tr||{})["mm-"+id], T=TECH[id], open=VIEW.tdemo===id; return '<div class="mmrow'+(open?" open":"")+'"><div class="row"><div class="grow"><b>'+esc(MM_N[id])+'</b><div class="tiny muted">'+(t?Math.round(100*t.ok/t.n)+" % juste · "+Math.round(t.ms/t.n/1000)+" s en moyenne · "+t.n+" question"+(t.n>1?"s":""):"Jamais fait")+'</div></div><button type="button" class="btn sm" data-act="tdemo" data-t="'+id+'" aria-expanded="'+open+'">'+(open?"Masquer":"Voir")+'</button><button type="button" class="btn sm pri" data-act="mmgo" data-t="'+id+'">S’entraîner</button></div>'+(open?'<div class="mmdemo"><p class="small">'+esc(T.r)+"</p>"+techDemo(id)+"</div>":"")+"</div>"; }
/* Couverture du programme : chapitres du sommaire de la Bible du TAGE MAGE → où les travailler ici */
const COVER=[
 [1,"Compréhension",[["Questions de source, de conclusion, analyse critique",["c-detail","c-infer","c-idee","c-auteur","c-fonction","c-synth","c-vocab"],[]],["Quantificateurs absolus et leurres",[],[],"Technique « Fuir les extrêmes » et pièges expliqués dans chaque correction"]]],
 [2,"Calcul",[["Arithmétique et manipulation des nombres",["arith","pow"],["x25","x9","arrondi","unite"]],["Calcul mental : tables 11 à 20, carrés, cubes",[],["tables","id"]],["Pourcentages",["pct","fin"],["p10","frac","cm"]],["Moyennes",["moy"],["ecart"]],["Équation du second degré",["eqn"],["secdeg"]],["Vitesses, temps, distances",["vit","deb"],["conv"]],["Unités et conversions",[],["unites","conv"]],["Géométrie",["geo"],[]],["Probabilités, dénombrement, « combien de rencontres ? »",["denb"],["renc"]],["Suites et proportions",["suite","prop","age"],[]],["Formulaire de calcul",[],[],"Formulaire dans « Compléments du programme »"]]],
 [3,"Raisonnement et argumentation",[["Logique formelle (négations, si… alors, nécessaire ou suffisant)",["r-deduc","r-syllo","r-paral","r-ordre","r-menteur"],["neg"],"Cours Raisonnement : principes, négations, erreurs de raisonnement"],["Argumentation",["r-affaiblir","r-renforcer","r-hyp","r-concl","r-faille"],[]],["Figures en 3D et représentations",["l-spat"],[],"Atelier 3D (patrons, cubes, empilements). Ici rangé en Logique."]]],
 [4,"Conditions minimales",[["Arbre de décision A à E",["cm-alg","cm-geo","cm-pct","cm-stat","cm-vit"],[],"Le chemin A → E est dessiné dans chaque correction"],["Questions fermées (oui ou non)",["cm-ent","cm-arith"],[],"Technique « Question fermée : un non ferme suffit »"]]],
 [5,"Expression",[["Grammaire, orthographe, accords, conjugaison",["e-gram","e-homo"],[]],["Vocabulaire et style",["e-lex","e-pleo","e-reform","e-connect","e-suite"],["vocab"]],["Registres et tons",[],["registres"],"Cours Expression : registres et tons"],["Proverbes et expressions (mythologie, Bible, tournures anciennes)",["e-expr"],["expr"]]]],
 [6,"Logique",[["EJOTY et suites de lettres",["l-let"],[]],["Séries doubles lettres et chiffres",[],["lc"]],["Multiples simples et complexes (7, 13, 17, 19)",["l-num"],["mult"]],["Séparations (somme, produit, puissance)",[],["sep"]],["Séries graphiques",["l-spat","l-dom","l-cart","l-grille","l-intrus"],[]]]]
];
function typeCount(){ if(typeCount.c) return typeCount.c; const c={}; BL.forEach(b=>{ for(let st=1;st<=6;st++) (b.q[st]||[]).forEach(q=>{ c[q.k]=(c[q.k]||0)+1; }); }); A3.forEach(q=>{ c[q.k]=(c[q.k]||0)+1; }); return typeCount.c=c; }
function coverHtml(){ const c=typeCount(); const open=!!VIEW.cover;
  return '<section class="card stack"><div class="row"><div class="grow"><h3 style="margin:0">Le programme, chapitre par chapitre</h3><p class="tiny muted" style="margin:2px 0 0">Les grands thèmes du test, et où les travailler ici.</p></div><button type="button" class="btn sm" data-act="cover" aria-expanded="'+open+'">'+(open?"Masquer":"Voir")+"</button></div>"
   +(open?COVER.map(([st,lab,rows])=>'<div class="cov"><h4>'+esc(lab)+'</h4><div class="covw" style="margin-bottom:4px">'+mtmA(MTM.st[st],"Cours sur Mister TAGE MAGE")+(MTM.tr[st]||[]).map(x=>mtmA(x[0],x[1])).join("")+"</div>"+rows.map(([t,ks,mm,note])=>{ const n=ks.reduce((x,k)=>x+(c[k]||0),0); return '<div class="covr"><div class="small"><b>'+esc(t)+'</b></div><div class="covw">'+(n?'<span class="badge ac">'+n+" questions dans les tests</span>":"")+mm.map(id=>'<button type="button" class="chip" data-act="mmgo" data-t="'+id+'">'+esc(MM_N[id])+"</button>").join("")+(note?'<span class="tiny muted">'+esc(note)+"</span>":"")+"</div></div>"; }).join("")+"</div>").join("")+'<p class="tiny muted">Non couvert ici : les scores visés par école (à vérifier sur le site de chaque école) et les 15 tests blancs du livre, à passer avec la feuille de réponses de la page Tests.</p>':"")+"</section>"; }
/* ================= Cours ================= */
let CRS=null;
function crRead(st){ const r=(S.meta.cr||{})[st]; return Array.isArray(r)?r:[]; }
function crMark(st,i){ if(i<0) return; const a=crRead(st).slice(); if(a.indexOf(i)<0){ a.push(i); (S.meta.cr||(S.meta.cr={}))[st]=a; touchMeta(); } }
function openCours(st){ CRS={st,open:0}; crMark(st,0); $("#ex").hidden=false; document.body.style.overflow="hidden"; coursRender(); $("#ex").scrollTop=0; }
function cBlock(b){
  if(b.p) return '<p class="crp">'+rich(b.p)+"</p>";
  if(b.ul) return '<ul class="crl">'+b.ul.map(x=>"<li>"+rich(x)+"</li>").join("")+"</ul>";
  if(b.ol) return '<ol class="stp crol">'+b.ol.map(x=>"<li>"+rich(x)+"</li>").join("")+"</ol>";
  if(b.tb) return '<div class="crtw"><table class="crt"><thead><tr>'+b.tb.th.map(x=>"<th>"+esc(x)+"</th>").join("")+"</tr></thead><tbody>"+b.tb.r.map(r=>"<tr>"+r.map(c=>"<td>"+rich(c)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";
  if(b.pi) return '<div class="crpi"><b>Les pièges</b><ul>'+b.pi.map(x=>"<li>"+rich(x)+"</li>").join("")+"</ul></div>";
  if(b.ex){ const e=b.ex, n=e.s.length+2; let k=0; const SS=lab=>{ k++; return ' data-s="'+k+'" data-lab="'+esc(lab)+'"'+(k===1?" data-on":""); };
    return '<div class="deb pas crex" data-n="'+n+'"><b class="t">Exemple guidé</b><div class="qtext small"'+SS("Énoncé")+">"+rich(e.q)+"</div>"+e.s.map((x,i)=>'<div class="crst"'+SS("Étape "+(i+1)+"/"+e.s.length)+'><span class="crsn">'+(i+1)+"</span><span>"+rich(x)+"</span></div>").join("")+'<div class="crans"'+SS("Réponse")+"><b>Réponse :</b> "+rich(e.a)+"</div>"+stepCtl(1,n,"Énoncé")+"</div>"; }
  if(b.go) return '<div class="bx crgo"><b class="t">S’entraîner</b><div class="tchips">'+b.go.map(g=>{ if(g[0]==="mm"&&MM[g[1]]) return '<button type="button" class="btn sm pri" data-act="mmgo" data-t="'+g[1]+'">'+esc(MM_N[g[1]])+"</button>"; if(g[0]==="tech"&&TECH[g[1]]) return '<button type="button" class="tchip" data-act="tech" data-t="'+g[1]+'" aria-expanded="false"><span aria-hidden="true">⚡</span> '+esc(TECH[g[1]].n)+"</button>"; if(g[0]==="a3d") return '<button type="button" class="btn sm" data-act="a3d">Atelier 3D</button>'; if(g[0]==="mtm") return mtmA(g[1],g[2]); return ""; }).join("")+'</div><div class="tslot"></div></div>';
  return "";
}
function coursRender(){ const C=COURS[CRS.st], rd=crRead(CRS.st), N=C.s.length;
  let h='<div class="ex-in crs"><div class="ex-top"><button type="button" class="btn sm" data-act="revclose">Fermer</button><span class="grow"></span><span class="small muted">'+rd.length+" / "+N+" sections lues</span></div>"
   +'<div class="chips crtabs" role="tablist" aria-label="Cours">'+[0,1,2,3,4,5,6].map(k=>'<button type="button" class="chip'+(k===CRS.st?" on":"")+'" data-act="cst" data-st="'+k+'" role="tab" aria-selected="'+(k===CRS.st)+'">'+esc(k?ST_SHORT[k]:"Méthode")+"</button>").join("")+"</div>"
   +'<h1 class="crh">'+esc(C.t)+'</h1><div class="crbar" aria-hidden="true"><i style="width:'+Math.round(100*rd.length/N)+'%"></i></div>'
   +C.s.map((sec,i)=>{ const op=CRS.open===i, r=rd.indexOf(i)>=0; return '<section class="crsec'+(op?" open":"")+'" id="crs-'+i+'"><button type="button" class="crhd" data-act="csec" data-i="'+i+'" aria-expanded="'+op+'"><span class="crn'+(r?" rd":"")+'">'+(r?"✓":i+1)+'</span><span class="grow">'+esc(sec.h)+'</span><span class="crch" aria-hidden="true">›</span></button>'+(op?'<div class="crbd">'+sec.b.map(cBlock).join("")+(i<N-1?'<button type="button" class="btn pri" data-act="cnext">Section suivante <span aria-hidden="true">→</span></button>':(CRS.st<6?'<button type="button" class="btn pri" data-act="cst" data-st="'+(CRS.st+1)+'">Cours suivant : '+esc(COURS[CRS.st+1].t)+' <span aria-hidden="true">→</span></button>':'<p class="small muted">Dernier cours terminé. Passe aux séries d’entraînement ou à un test blanc.</p>'))+"</div>":"")+"</section>"; }).join("")
   +"</div>";
  $("#ex").innerHTML=h; }
function crGo(i){ const el=$("#crs-"+i); if(el) el.scrollIntoView({block:"start",behavior:(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)?"auto":"smooth"}); }
function coursCard(){ return '<section class="card stack"><h3>Cours par sous-test</h3><p class="small muted" style="margin:0">Le programme complet, en sections courtes, avec un exemple guidé pas à pas et les séries qui vont avec.</p><div class="crgrid">'+[0,1,2,3,4,5,6].map(k=>{ const n=COURS[k].s.length, r=crRead(k).length; return '<button type="button" class="crc'+(r>=n?" done":"")+'" data-act="copen" data-st="'+k+'"><b>'+esc(COURS[k].t)+'</b><span class="tiny muted">'+(r?r+" / "+n+" lues":n+" sections")+'</span><i style="width:'+Math.round(100*r/n)+'%"></i></button>'; }).join("")+"</div></section>"; }

/* ================= Méthodes par type de question (vue du Mémo) =================
   Pour chaque sous-test et chaque type : formules à savoir par cœur (fiches du Mémo),
   règles du cours, techniques avec démonstration, méthode, réflexe, entraînement. */
let METH={st:2,open:null};
const FMAP={pct:["pct-part","pct-hausse","pct-taux","pct-reverse","pct-succ","pct-annuler","pct-points","pct-pct","pct-tva"],prop:["prop-croix","prop-ratio","prop-regle3","frac-ops","frac-comp"],vit:["vit-base","vit-moy","vit-conv","vit-rel","vit-train","vit-minutes"],deb:["vit-travail","prop-regle3"],moy:["moy-ar","moy-med"],age:["eq-1","eq-sys"],eqn:["eq-1","eq-2","eq-sys","eq-abs","id-carre","id-diff","id-astuce"],pow:["pow-prod","pow-spec","pow-pieges","root-ops","root-rat","sci","id-cube"],geo:["geo-rect","geo-tri","geo-equi","geo-pyth","geo-thales","geo-quad","geo-cercle","geo-poly","geo-vol","geo-aire3d","geo-ratio","geo-unit"],denb:["den-mult","den-fact","den-arr","den-comb","den-anag","pro-base","pro-union"],arith:["ar-crit","ar-711","ar-euclid","ar-pgcd","ar-nbdiv","ar-parite","ar-dernier","ar-premiers","log-clock","log-cal","log-bis"],fin:["int-simple","int-72","pct-succ"],suite:["suite-arith","suite-gauss","suite-impairs","suite-geo","suite-nb"],
 "cm-alg":["eq-1","eq-sys","eq-2","eq-abs"],"cm-ent":["ar-parite","ar-euclid","ar-crit"],"cm-geo":["geo-pyth","geo-tri","geo-rect","geo-cercle","geo-poly"],"cm-pct":["pct-hausse","pct-taux","pct-succ","pct-reverse"],"cm-stat":["moy-ar","moy-med"],"cm-arith":["ar-pgcd","ar-nbdiv","ar-crit","ar-premiers"],"cm-vit":["vit-base","vit-moy","vit-rel","vit-travail"],
 "r-deduc":["log-impl","log-neg","log-nec"],"r-syllo":["log-syl","log-ens2","log-ens3","log-neg"],"r-menteur":["log-neg"],"r-paral":["log-impl","log-syl"],
 "l-num":["suite-logique","suite-arith","suite-geo","suite-impairs"],"l-let":["suite-logique"],"l-grille":["suite-logique"],"l-intrus":["ar-crit","ar-premiers"]};
const MCOMMON={1:[[1,1],[1,2],[1,3]],2:[[2,1],[2,0]],3:[[3,1],[3,2],[3,3]],4:[[4,0],[4,1],[4,2],[4,3],[4,4]],5:[[5,0]],6:[[6,1],[6,2],[6,6]]};
const MSEC={"r-deduc":[[3,4]],"r-syllo":[[3,8]],"r-ordre":[[3,8]],"r-menteur":[[3,8]],"r-affaiblir":[[3,5],[3,7]],"r-renforcer":[[3,5],[3,7]],"r-hyp":[[3,7]],"r-concl":[[3,7]],"r-faille":[[3,6]],"r-paral":[[3,6]],
 "e-gram":[[5,1]],"e-homo":[[5,2]],"e-lex":[[5,3]],"e-pleo":[[5,3]],"e-reform":[[5,3],[5,5]],"e-expr":[[5,5]],"e-connect":[[5,4]],"e-suite":[[5,4]],
 "l-let":[[6,3]],"l-dom":[[6,4]],"l-cart":[[6,4]],"l-spat":[[6,4]],"l-cube":[[6,5]],"l-cpt":[[6,5]],"l-intrus":[[6,4]]};
function mSec(st,i){ const sec=COURS[st]&&COURS[st].s[i]; if(!sec) return ""; return '<div class="mcs"><h4>'+esc(sec.h)+'</h4>'+sec.b.filter(b=>!b.go&&!b.ex).map(cBlock).join("")+'<button type="button" class="link" data-act="copen" data-st="'+st+'" data-sec="'+i+'">Ouvrir dans le cours</button></div>'; }
function mTech(ids){ ids=(ids||[]).filter(id=>TECH[id]); if(!ids.length) return "";
  return '<div class="bx crgo mtec">'+ids.map(id=>{ const T=TECH[id]; return '<div class="mtk"><b>'+esc(T.n)+'</b><p class="small">'+esc(T.r)+'</p><div class="row" style="gap:6px"><button type="button" class="tchip" data-act="tech" data-t="'+id+'" aria-expanded="false">Voir la démo</button>'+(T.drill&&MM[T.drill]?'<button type="button" class="btn sm" data-act="mmgo" data-t="'+T.drill+'">S’entraîner · 10</button>':"")+"</div></div>"; }).join("")+'<div class="tslot"></div></div>'; }
function mSeen(k){ const seen=new Set(firstAtts("m").map(x=>x.bid)); return Object.values(Q).filter(q=>q.k===k&&seen.has(q.bid)); }
const MIC={q:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',f:'<path d="M17 5H7l6 7-6 7h10"/>',t:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',s:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',c:'<path d="M5 12l4 4 10-10"/>',m:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',k:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>'};
const mic=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+MIC[n]+'</svg>';
/* « La méthode » : une liste courte devient des étiquettes, une phrase reste une phrase */
function mTags(r){ r=String(r||"").trim(); const parts=r.replace(/\.$/,"").split(/,\s+|\s;\s/);
  if(r.includes(" : ")||/\.\s/.test(r)||parts.length<2||parts.length>6||parts.some(x=>x.split(/\s+/).length>7)) return '<p class="mpq">'+rich(r)+'</p>';
  return '<div class="mtags">'+parts.map(x=>'<span>'+rich(x.charAt(0).toUpperCase()+x.slice(1))+'</span>').join("")+'</div>'; }
function methRender(){
  const host=$("#memo-body"); if(!host) return; const st=METH.st, c=typeCount(); if(METH.open&&TYPES[METH.open]) vuMark("m",METH.open);
  const errs={}; Object.values(S.err||{}).forEach(e=>{ if(!e.del&&!e.done&&e.type) errs[e.type]=(errs[e.type]||0)+1; });
  const types=Object.keys(TYPES).filter(k=>TYPES[k].st===st&&!TYPES[k].mm);
  const item=(key,lead,title,sub,body,cls)=>{ const op=METH.open===key; return '<section class="crsec mty'+(cls?" "+cls:"")+(op?" open":"")+'" id="mt-'+key+'"><button type="button" class="crhd" data-act="mtype" data-k="'+key+'" aria-expanded="'+op+'"><span class="mtn">'+lead+'</span><span class="grow"><span style="display:block">'+esc(title)+'</span><span class="mtg">'+sub+'</span></span><span class="crch" aria-hidden="true">›</span></button>'+(op?'<div class="crbd">'+body()+"</div>":"")+"</section>"; };
  const tag=(ic,txt,cl)=>'<span class="mtgi'+(cl?" "+cl:"")+'">'+mic(ic)+txt+'</span>';
  const step=(n,cl,title,inner)=>'<div class="mst'+(cl?" "+cl:"")+'"><span class="mpn">'+n+'</span><div><h4>'+title+'</h4>'+inner+'</div></div>';
  let h='<div class="stack" style="gap:12px">'
   +'<div class="mflow" aria-label="Pour chaque type : 3 étapes"><span><i>1</i>Comprends la méthode</span><span><i>2</i>Apprends par cœur</span><span><i>3</i>Entraîne-toi</span></div>'
   +'<div class="chips mseg" role="tablist" aria-label="Sous-test">'+[1,2,3,4,5,6].map(k=>'<button type="button" class="chip" role="tab" data-act="mst" data-st="'+k+'" aria-pressed="'+(k===st)+'" aria-selected="'+(k===st)+'">'+esc(ST_SHORT[k])+"</button>").join("")+"</div>";
  h+=item("base-"+st,mic("s"),"Les bases du sous-test",tag("c","À lire avant tout · "+esc(ST_NAMES[st])),()=>(MCOMMON[st]||[]).map(x=>mSec(x[0],x[1])).join("")+'<button type="button" class="btn sm" data-act="copen" data-st="'+st+'">Tout le cours de '+esc(ST_SHORT[st])+"</button>","mbase");
  types.forEach((k,i)=>{ const t=TYPES[k], n=c[k]||0, e=errs[k]||0;
    const F=(FMAP[k]||[]).filter(id=>window.AUTO&&AUTO.ficheTitle(id)), SC=MSEC[k]||[], TK=(TMAP[k]||[]).filter(id=>TECH[id]);
    const sub=tag("q",n?n+" question"+(n>1?"s":""):"pas encore testé",n?"":"mute")+(F.length?tag("f",F.length+" formule"+(F.length>1?"s":"")):"")+(TK.length?tag("k",TK.length+" technique"+(TK.length>1?"s":"")):"")+(e?'<span class="badge ko">'+e+" erreur"+(e>1?"s":"")+"</span>":"");
    h+=item(k,String(i+1),t.n,sub,()=>{
      let b='<div class="mtl">';
      b+=step(mic("m"),"","La méthode",mTags(t.r));
      if(t.v) b+=step(mic("t"),"mw","Le réflexe à avoir",'<p class="mref">'+rich(t.v)+'</p>');
      if(F.length||SC.length){ let in2="";
        if(F.length) in2+='<p class="tiny muted" style="margin:0 0 8px">Touche une fiche : le schéma, d’où vient la formule, un exemple et le piège.</p><div class="auto mfg">'+F.map(id=>AUTO.ficheById(id,"meth")).join("")+"</div>";
        if(SC.length) in2+=(F.length?'<h4 class="mh">Les règles du cours</h4>':"")+'<div class="stack" style="gap:8px">'+SC.map(x=>mSec(x[0],x[1])).join("")+"</div>";
        b+=step(mic("f"),"mb",F.length?"À savoir par cœur · "+F.length+" formule"+(F.length>1?"s":""):"À savoir par cœur",in2); }
      if(TK.length) b+=step(mic("k"),"mp","Les techniques pour aller vite",mTech(TK));
      const sn=st!==1?mSeen(k):[];
      b+=step(mic("c"),"mg","Entraîne-toi",'<div class="row" style="gap:8px;flex-wrap:wrap">'+(sn.length?'<button type="button" class="btn sm pri" data-act="mtrain" data-k="'+k+'">Mes questions de ce type ('+sn.length+')</button>':"")+'<button type="button" class="btn sm" data-act="copen" data-st="'+st+'">Cours de '+esc(ST_SHORT[st])+"</button>"+(MTM.st[st]?mtmA(MTM.st[st],"Cours Mister TAGE MAGE","btn sm"):"")+"</div>");
      return b+"</div>"; }); });
  host.innerHTML=h+"</div>";
  if(window.AUTO) AUTO.mountOpen(host);
}
window.methRender=methRender;
function methOpen(k){ const t=TYPES[k]; if(!t) return; METH.st=t.st; METH.open=k; if(!$("#ex").hidden) closeRev(); if(window.AUTO) AUTO.go("meth"); setTimeout(()=>{ const el=$("#mt-"+k); if(el) el.scrollIntoView({block:"start"}); },60); }
function startMM(id){ const G=MM[id]; if(!G) return; const items=[]; for(let i=0;i<10;i++) items.push(G.f()); startDrill(items,(TYPES["mm-"+id]||{n:MM_N[id]}).n); }
function pauseView(){ return '<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="revclose">Quitter</button><span class="grow"></span></div>'+pauseHtml(REV.streak)+"</div>"; }
const dueErrs=()=>Object.values(S.err).filter(e=>!e.del&&!e.done&&e.due<=today()+DAY-1).sort((a,b)=>a.due-b.due);
function errInfo(e){ const q=e.q?Q[e.q]:null; const t=TYPES[e.type]||TYPES["x-autre"]; return {q,t,r:(q&&q.r)||t.r,v:(q&&q.v)||t.v}; }

/* ================= Routage ================= */
const APP=()=>$("#app");
let RUN=null, REV=null, VIEW={};
/* 5 onglets ; les autres pages ont un parent (bouton retour) et parfois un titre affiché dans la barre */
const MAIN={accueil:"Accueil",jeu:"Jeu",apprendre:"Apprendre",revision:"Exos",blancs:"Tests",score:"Progrès"};
const PAR={calendrier:["accueil","Mon programme"],memo:["apprendre"],calcul:["apprendre","Calcul rapide"],strat:["apprendre","Stratégie"],rappel:["apprendre","Rappel"],guide:["apprendre"],erreurs:["revision"],faibles:["jeu","Mes points faibles"],import:["revision","Mes PDF"],suivi:["score"],seance:["score","Ma carte"]};
const UI={back:'<path d="M15 5l-7 7 7 7"/>',go:'<path d="M9 5l7 7-7 7"/>',card:'<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h13a1 1 0 0 1 1 1v12"/>',sum:'<path d="M17 5H7l6 7-6 7h10"/>',rec:'<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 0 2 2h13"/>',path:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',flag:'<path d="M5 21V4h13l-3 4 3 4H5"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',err:'<path d="M5 3h11l3 3v15H5z"/><path d="M9 10l6 6M15 10l-6 6"/>',mix:'<path d="M3 7h4l10 10h4M3 17h4L17 7h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',pdf:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M12 11v6M9.5 14.5 12 17l2.5-2.5"/>',map:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',cube:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'};
const uic=n=>'<svg class="ui" viewBox="0 0 24 24" aria-hidden="true">'+UI[n]+'</svg>';
/* Ligne de menu : icône, titre, précision, badge, chevron */
/* Barre de progression d’une ligne : [fait, total, mot] */
const lpb=([n,t,w])=>{ const p=t?Math.min(100,100*n/t):0; return '<span class="lp'+(t&&n>=t?' ok':'')+'"><i aria-hidden="true"><u style="width:'+(n?Math.max(3,p):0).toFixed(1)+'%"></u></i><span>'+n+' / '+t+' '+w+'</span></span>'; };
const lr=(ic,t,d,at,bd,pg)=>'<button type="button" class="lr" '+at+'><span class="lr-i">'+uic(ic)+'</span><span class="grow"><b>'+t+'</b><span>'+d+'</span>'+(pg?lpb(pg):'')+'</span>'+(bd?'<span class="badge '+(bd[1]||"ac")+'">'+bd[0]+'</span>':'')+uic("go")+'</button>';
const lrs=(t,L)=>'<section class="lrs">'+(t?'<h2>'+t+'</h2>':'')+'<div>'+L.filter(Boolean).join("")+'</div></section>';
function route(){ return (location.hash||"#accueil").slice(1)||"accueil"; }
function go(h){ if(location.hash==="#"+h) render(); else location.hash=h; window.scrollTo(0,0); }
window.addEventListener("hashchange",()=>{ render(); window.scrollTo(0,0); });
function render(){
  const r=route(), par=PAR[r], main=par?(par[0] in MAIN?par[0]:PAR[par[0]][0]):(r in MAIN?r:"accueil"); $$(".tab").forEach(t=>t.dataset.go===main?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current"));
  $("#nb").innerHTML=par?'<button type="button" class="nb-b" data-go="'+par[0]+'">'+uic("back")+(MAIN[par[0]]||PAR[par[0]][1])+'</button>'+(par[1]?'<h1>'+par[1]+'</h1>':''):"";
  if(window.PROF&&PROF.locked(r)){ PROF.pageLock(); return; }
  ({faibles:()=>window.pageFaibles?pageFaibles():pageHome(),jeu:()=>window.pageJeu?pageJeu():pageHome(),apprendre:pageApprendre,calendrier:pageCal,blancs:pageBlancs,erreurs:pageErreurs,revision:pageRevision,score:pageScore,guide:()=>window.pageGuide?pageGuide():pageHome(),rappel:()=>window.pageRappel?pageRappel():pageHome(),calcul:()=>window.pageCalcul?pageCalcul():pageHome(),strat:()=>window.pageStrat?pageStrat():pageHome(),import:()=>window.pageImport?pageImport():pageHome(),seance:()=>window.pageSeance?pageSeance():pageHome(),suivi:()=>window.pageSuivi?pageSuivi():pageHome(),memo:()=>{ if(window.AUTO) AUTO.page(); else APP().innerHTML='<p class="muted">Chargement du Mémo…</p>'; }}[r]||pageHome)();
}

/* ================= Thème clair / sombre ================= */
const THK="tmtheme", TH_N={light:"Clair",dark:"Sombre",auto:"Auto"};
/* Corrections : "pas" (une étape à la fois) ou "tout" — réglage de l'appareil */
function stepPref(){ try{ return localStorage.getItem("tmstep")==="tout"?"tout":"pas"; }catch(e){ return "pas"; } }
const themePref=()=>{ try{ return localStorage.getItem(THK)||"light"; }catch(e){ return "light"; } };
function applyTheme(){ const p=themePref(), d=p==="dark"||(p==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches); document.documentElement.dataset.theme=d?"dark":"light"; const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content=d?"#0E1016":"#F4F5F8"; }
function setTheme(p){ try{ localStorage.setItem(THK,p); }catch(e){} applyTheme(); render(); }
if(window.matchMedia) try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{ if(themePref()==="auto") applyTheme(); }); }catch(e){}
applyTheme();
const themeBtn=()=>{ const p=themePref(), nx={light:"dark",dark:"auto",auto:"light"}[p]; return '<button type="button" class="tbtn" data-act="theme" data-v="'+nx+'" aria-label="Thème : '+TH_N[p]+'. Passer en '+TH_N[nx].toLowerCase()+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+(p==="dark"?'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>':p==="auto"?'<circle cx="12" cy="12" r="8"/><path d="M12 4v16" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')+"</svg><span>"+TH_N[p]+"</span></button>"; };

/* ================= Accueil ================= */
/* Objectif choisi par la personne : 500, 550 ou 600 */
const GOAL=()=>S.meta.goal||500;
function estCard(E,full){
  if(!E) return '<section class="card stack"><h3>Pas encore de score</h3><p>Il faut un test blanc complet de 2 h. Avant, le chiffre serait inventé.</p><button type="button" class="btn pri" data-go="blancs">Voir les tests</button></section>';
  const need=Math.max(0,GOAL()*.15-E.correct);
  return '<section class="card stack"><h3>Score estimé</h3><div class="estw">'+(window.SPACE?SPACE.orb(E.score,E.lo,E.hi):'<span class="big">'+E.score+"</span>")
   +'<div class="stack" style="gap:8px"><p class="small">Fiabilité <b>'+E.rel+"</b> ("+(E.n?E.n+" test"+(E.n>1?"s":"")+" complet"+(E.n>1?"s":""):"aucun test complet")+')</p>'
   +'<p class="small">Objectif '+GOAL()+' = '+Math.ceil(GOAL()*.15)+' bonnes réponses sur 90 (le trait sur l’anneau). '+(need>0.5?'Il t’en manque environ <b>'+Math.ceil(need)+"</b>.":"<b>Tu es dans la zone.</b>")+(E.trend!==null?" Tendance : "+(E.trend>=0?"+":"−")+fmt(Math.abs(E.trend),0)+" points par test.":"")+"</p></div></div>"
   +(full?'<p class="tiny muted">Calcul : moyenne de tes tests faits pour la première fois (les plus récents comptent plus). L’entraînement ne compte pas. La fourchette couvre environ 90 % des cas si mes tests ressemblent au vrai. Ils ne sont pas calibrés sur le vrai test : compare avec tes tests des livres'+(E.x!==null?" (moyenne récente : "+E.x+")":"")+(E.m!==null?" et les miens (moyenne récente : "+E.m+")":"")+".</p>":"")+"</section>";
}
const testName=sl=>sl.k==="m"?(BL[sl.i]?BL[sl.i].t:"Test blanc n°"+(sl.i+1)):"Un test de tes livres";
/* Semaine en cours : un coup d’œil, un appui ouvre le programme du jour */
function weekStrip(){
  const T=Math.min(Math.max(today(),CAL0),EXAM), mon=addD(T,-((new Date(T).getDay()+6)%7)), D=S.meta.sea||{};
  return '<div class="wk">'+[0,1,2,3,4,5,6].map(i=>{ const t=addD(mon,i), P=dayPlan(t), D0=dayState(t), dn=t===EXAM?0:D0.ok, c=t===EXAM?"jj":dn?"done":P.sl?"test":D[dKey(t)]?"part":"";
    return '<button type="button" class="'+c+(t===today()?" now":"")+'" data-act="calsel" data-t="'+t+'" aria-label="'+esc(dFr(t))+(P.sl?", test blanc":"")+(dn?", fait":"")+'"><span>'+new Date(t).toLocaleDateString("fr-FR",{weekday:"narrow"})+'</span><b>'+new Date(t).getDate()+'</b><i></i></button>'; }).join("")+'</div>'; }
function pageHome(){
  const T=today(), dl=Math.max(0,Math.round((EXAM-T)/DAY)), ns=nextSlot(), st=ns?slotStatus(ns):"", tdy=st==="today";
  const tb=ns?'<section class="card stack"><div class="row"><h3 class="grow">Test blanc du jour</h3><span class="badge wa">aujourd’hui</span></div><p>'+esc(testName(ns))+' · 90 questions · 2 h. Corrige-le ensuite : c’est là que tu progresses.</p>'+(ns.k==="m"&&BL[ns.i]?'<button type="button" class="btn pri" data-act="start" data-id="'+BL[ns.i].id+'">Commencer le test</button>':'<button type="button" class="btn pri" data-act="xstart">Ouvrir la feuille de réponses</button>')+'</section>':"";
  APP().innerHTML='<div class="stack hm"><header class="hm-h"><div class="grow"><p>'+esc(new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}))+'</p><h1>Aujourd’hui</h1></div><button type="button" class="hm-j" data-go="calendrier" aria-label="'+dl+' jours avant le TAGE MAGE. Voir mon programme"><b>'+dl+'</b><span>jours</span></button></header>'
   +(tdy&&T<PROF0?tb:'')+(window.profCard?profCard():'')+(window.roadCard?roadCard():'')+(T<PROF0?(window.pfCard?pfCard():''):'')
   +(S.meta.insc?'':'<section class="card stack"><h3>Inscris-toi au '+EXAM_FR_S+'</h3><p class="small">Clôture le <b>28 février</b> à Paris, le <b>21 février</b> à Lille, Nantes et Toulouse (calendrier FNEGE, mi-décembre 2026). Environ 76 €, à vérifier au paiement.</p><div class="row"><a class="btn" href="https://www.tagemage.fr/session/fnege-france" target="_blank" rel="noopener noreferrer">Calendrier officiel</a><button type="button" class="btn grow" data-act="insc">Je suis inscrit</button></div></section>')
   +'<section class="card stack"><div class="row"><h3 class="grow">Ma semaine</h3><button type="button" class="link" data-go="calendrier">Tout voir</button></div>'+weekStrip()
   +(ns&&!tdy?'<button type="button" class="lr in" data-go="blancs"><span class="lr-i">'+uic("clock")+'</span><span class="grow"><b>'+(st==="late"?"Test en retard":"Prochain test")+' · '+esc(dFr(ns.t))+'</b><span>'+esc(testName(ns))+'</span></span>'+uic("go")+'</button>':'')+'</section></div>';
}
function pageCal(){ APP().innerHTML='<div class="stack">'+(window.urgCard?urgCard():'')+'<section class="card stack" id="calcard">'+calCard()+'</section>'+(window.twoCard?twoCard():'')+'</div>'; }
const calCard=()=>'<h3>Jour par jour jusqu’au '+EXAM_FR_S+'</h3>'+calHtml();
/* ================= Apprendre : un seul endroit pour tout ce qui s’apprend ================= */
function pageApprendre(){
  const A=window.AUTO, t=A?A.totals():{due:0,tot:0,ma:0}, nf=A?A.FICHES.length:0, mf=A?A.FICHES.filter(f=>A.mastered(f.id)).length:0, rd=window.rapDue?rapDue():0, cr=S.meta.cr||{}, nc=window.CR?CR.T.length:0, mc=window.CR?CR.T.filter(x=>cr[x.id]&&cr[x.id].m).length:0;
  const ro=window.RAP?RAP.stats().out:{f:{n:0,ok:0},t:{n:0,ok:0}}, nm=Object.keys(TYPES).filter(k=>TYPES[k].st&&!TYPES[k].mm).length, np=typeof PAT!=="undefined"?PAT.length:0, gd=typeof G_DAY!=="undefined"?G_DAY:[], gk=S.meta.gck||{};
  APP().innerHTML='<div class="stack"><h1>Apprendre</h1>'
   +lrs("Retenir",[lr("card","Cartes","Les automatismes à savoir par cœur",'data-act="a-view" data-v="cartes"',t.due?[t.due+" à revoir"]:null,[t.ma,t.tot,"ancrées"]),lr("sum","Formules","Une fiche par formule, avec schéma et exemple",'data-act="a-view" data-v="formules"',null,[mf,nf,"maîtrisées"]),lr("rec","Rappel","Écris la formule de tête, puis compare",'data-go="rappel"',rd?[rd+" à revoir"]:null,[ro.f.ok+ro.t.ok,ro.f.n+ro.t.n,"ancrés"])])
   +lrs("Comprendre",[lr("path","Méthodes","Pour chaque type : quoi savoir, quoi faire",'data-act="a-view" data-v="meth"',null,[vuN("m"),nm,"ouvertes"]),lr("eye","Questions types","Reconnaître le piège dès l’énoncé",'data-act="a-view" data-v="types"',null,[vuN("t"),np,"ouvertes"]),lr("flag","Stratégie","Le déroulé de chaque sous-test",'data-go="strat"',null,[vuN("s"),6,"ouvertes"])])
   +lrs("Aller vite",[lr("bolt","Calcul rapide","Les techniques de calcul mental, au chrono",'data-go="calcul"',null,[mc,nc,"maîtrisées"])])
   +coursCard()+lrs("Bien réviser",[lr("bulb","Méthode 500","Mémoire, sommeil, stress, jour J",'data-go="guide"',null,[gd.filter(x=>gk[x[0]]).length,gd.length,"étapes du jour J"])])+mtmCard()+'</div>';
}

/* ================= Tests ================= */
function pageBlancs(){
  const done=new Set(firstAtts("m").map(a=>a.bid));
  const hist=Object.values(S.att).filter(a=>!a.del&&a.done).sort((a,b)=>b.d-a.d);
  const nx=BL.find(b=>!done.has(b.id))||BL[0], cur=BL.find(b=>b.id===VIEW.tsel)||nx, sl=SLOTS.find(x=>x.k==="m"&&BL[x.i]===cur), fin=done.has(cur.id), op=VIEW.msub===cur.id;
  const best=id=>{ const a=firstAtts("m").find(a=>a.bid===id); return a?attScore(a).score:null; }, part=new Set(Object.values(S.att).filter(a=>!a.del&&a.k==="m"&&a.bid===cur.id&&a.full===false&&a.st).map(a=>+Object.keys(a.st)[0]));
  APP().innerHTML='<div class="stack"><h1>Tests</h1>'
   +(RUNSAVED()?'<section class="card stack hot"><h3>Test en cours</h3><p class="small">Tu l’as mis de côté. Le chrono reprend où il était.</p><button type="button" class="btn pri" data-act="resume">Reprendre</button></section>':"")
   +'<section class="card stack"><div class="row"><h2 class="grow">'+esc(cur.t)+'</h2>'+(fin?'<span class="badge ok">'+best(cur.id)+' / 600</span>':cur===nx?'<span class="badge ac">le prochain</span>':'')+'</div><p class="muted">90 questions · 2 h sans pause · brouillon, pas de calculatrice'+(sl&&!fin?' · prévu '+esc(dFr(sl.t)):'')+(fin?'. Le refaire ne change pas ton score.':'')+'</p><button type="button" class="btn '+(RUNSAVED()||fin?"":"pri")+'" data-act="start" data-id="'+cur.id+'">'+(fin?"Refaire le test":"Commencer")+'</button>'
   +'<button type="button" class="btn" data-act="msub" data-id="'+cur.id+'" aria-expanded="'+op+'">'+(op?"Fermer":"Un seul sous-test · 20 min")+'</button>'
   +(op?'<p class="small muted">Il compte pour ce sous-test. Si tu fais ensuite le test complet, ce sous-test déjà vu n’y comptera pas.</p><div class="g2">'+[1,2,3,4,5,6].map(k=>'<button type="button" class="btn sm" data-act="msubgo" data-id="'+cur.id+'" data-st="'+k+'">'+esc(ST_SHORT[k])+(part.has(k)||fin?" ✓":"")+"</button>").join("")+'</div>':'')+'</section>'
   +(window.expCard?expCard():'')
   +'<section class="card stack"><div class="row"><h3 class="grow">Mes '+BL.length+' tests</h3><span class="small muted">'+done.size+' fait'+(done.size>1?"s":"")+'</span></div><div class="tgrid">'+BL.map((b,i)=>'<button type="button" class="'+(done.has(b.id)?"ok":"")+'" data-act="tsel" data-id="'+b.id+'" aria-pressed="'+(b===cur)+'" aria-label="'+esc(b.t)+(done.has(b.id)?", fait, "+best(b.id)+" sur 600":"")+'"><b>'+(i+1)+'</b><span>'+(done.has(b.id)?best(b.id):"")+'</span></button>').join("")+'</div></section>'
   +(hist.length?'<section class="card stack"><h3>Historique</h3><div>'+hist.map(a=>{ const s=attScore(a); return '<button type="button" class="lr in" data-act="res" data-id="'+a.id+'"><span class="grow"><b>'+esc(a.name)+'</b><span>'+esc(dFr(a.d))+(a.first?"":" · refait")+'</span></span><b class="mono">'+(a.full===false?s.c*4+"/60":s.score)+'</b>'+uic("go")+'</button>'; }).join("")+'</div></section>':'')
   +'<section class="card stack"><h3>Test d’un livre</h3><p class="small">Fais le test dans ton livre, coche tes réponses ici avec le chrono officiel, puis entre le corrigé : score, temps par question, erreurs rangées.</p>'+bibleChips()+'<input class="inp" id="xname" placeholder="Ex. : Tests blancs 2025-2027, test 3" aria-label="Nom du test" autocomplete="off"><button type="button" class="btn" data-act="xstart">Ouvrir la feuille de réponses</button></section>'
   +resHtml()
   +(window.breathCard?breathCard():'')+'</div>';
}

/* ---------- Passage d'un test ---------- */
const RKEY="tmchrono27run";
const RUNSAVED=()=>{ try{ return !!localStorage.getItem(RKEY); }catch(e){ return false; } };
function saveRun(){ try{ if(RUN) localStorage.setItem(RKEY,JSON.stringify(RUN)); else localStorage.removeItem(RKEY); }catch(e){} }
function newArr(v){ const o={}; for(let st=1;st<=6;st++) o[st]=Array(15).fill(v); return o; }
function startRun(kind,bid,name,ex){
  ex=ex||{};
  RUN={kind,bid,name,res:ex.res||null,only:ex.only||null,id:(kind==="m"?bid:"X")+"-"+Date.now(),st:ex.only||1,phase:"intro",left:1200,cur:0,ans:newArr(null),ms:newArr(0),flag:newArr(false),first:kind==="x"||(!firstAtts("m").some(a=>a.bid===bid)&&!(ex.only&&Object.values(S.att).some(a=>!a.del&&a.k==="m"&&a.bid===bid&&a.full===false&&a.st&&a.st[ex.only]))),t0:Date.now(),conf:0};
  saveRun(); openEx();
}
function openEx(){ $("#ex").hidden=false; document.body.style.overflow="hidden"; exRender(); clearInterval(openEx.iv); openEx.iv=setInterval(tick,250); openEx.last=Date.now(); }
function closeEx(){ clearInterval(openEx.iv); $("#ex").hidden=true; document.body.style.overflow=""; }
function tick(){
  if(!RUN||RUN.phase!=="q") { openEx.last=Date.now(); return; }
  const now=Date.now(), dt=Math.min(2000,now-(openEx.last||now)); openEx.last=now;
  if(document.hidden) return;
  RUN.left-=dt/1000; if(RUN.kind!=="x") RUN.ms[RUN.st][RUN.cur]+=dt;
  if(RUN.kind==="x"){ /* feuille : le temps est mesuré entre deux réponses */ }
  const c=$("#clock"); if(c){ c.textContent=mmss(RUN.left); c.classList.toggle("low",RUN.left<120); }
  updRing();
  if(RUN.left<=60&&RUN.warn!==RUN.st){ RUN.warn=RUN.st; const nb=RUN.ans[RUN.st].filter(a=>a===null).length; if(nb) toast("1 minute : coche les "+nb+" case"+(nb>1?"s":"")+" vide"+(nb>1?"s":"")+", aucune pénalité."); }
  if(RUN.left<=0){ nextSt(true); return; }
  if(!tick.n||now-tick.n>2000){ tick.n=now; saveRun(); }
}
function updRing(){ const r=$("#ring"); if(!r||!RUN) return; const ms=RUN.ms[RUN.st][RUN.cur], lim=80000, f=Math.min(1,ms/lim); const fg=$(".fg",r); fg.setAttribute("stroke-dasharray",(f*113).toFixed(1)+" 113"); r.classList.toggle("over",ms>lim); const t=$("#ringt"); if(t) t.textContent=secs(ms)+" s"; }
function nextSt(auto){
  RUN.conf=0;
  if(RUN.st>=6||RUN.only){ finishRun(); return; }
  RUN.st++; RUN.left=1200; RUN.cur=0; RUN.phase="intro"; saveRun(); exRender(); if(auto) toast("Temps écoulé : sous-test suivant.");
}
function curQ(){ const b=BL.find(x=>x.id===RUN.bid); return b?b.q[RUN.st][RUN.cur]:null; }
function exRender(){
  const ex=$("#ex"); if(!RUN){ closeEx(); return; }
  if(RUN.phase==="intro"){
    const st=RUN.st;
    ex.innerHTML='<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="exquit">Quitter</button><span class="grow"></span><span class="small muted">'+esc(RUN.name)+'</span></div><div class="stack" style="margin:auto 0"><div class="eyebrow">'+(RUN.only?"Sous-test seul":"Sous-test "+st+" sur 6")+'</div><h1>'+esc(ST_NAMES[st])+'</h1><p class="muted">15 questions, 20 minutes. '+(st===1?"3 textes : vise 6 min 30 par texte.":st===4?"Réponses : A = (1) seule, B = (2) seule, C = les deux ensemble, D = chacune, E = insuffisant.":"80 s par question en moyenne. Premier passage : tout ce qui se fait vite (moins de 55 s). Bloqué ? Coche ta meilleure option, marque-la et passe.")+" À 1 min de la fin, coche toutes les cases vides : une erreur ne coûte rien."+'</p><button type="button" class="btn pri" data-act="stgo">Commencer le sous-test</button></div></div>';
    return;
  }
  if(RUN.kind==="x") return exRenderSheet();
  const q=curQ(), st=RUN.st, b=BL.find(x=>x.id===RUN.bid), ans=RUN.ans[st][RUN.cur];
  let text="";
  if(st===1&&q.x){ const T=b.texts[q.x]; text='<details class="txt" open><summary style="cursor:pointer;font-family:var(--f-b);font-weight:600;font-size:14px">'+esc(T.t)+'</summary><div style="margin-top:10px">'+T.p.map(p=>"<p>"+rich(p)+"</p>").join("")+"</div></details>"; }
  ex.innerHTML='<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="exquit" aria-label="Mettre le test de côté">Pause</button><span id="clock" class="clock">'+mmss(RUN.left)+'</span><span class="grow small muted">'+esc(ST_SHORT[st])+" · "+(RUN.cur+1)+'/15</span>'+(st!==1?'<svg id="ring" class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" cx="22" cy="22" r="18" stroke-dasharray="0 113"/></svg><span id="ringt" class="mono small" style="min-width:38px">0 s</span>':"")+'</div>'
   +'<div class="qnav" role="group" aria-label="Questions">'+RUN.ans[st].map((a,i)=>'<button type="button" data-act="qgo" data-i="'+i+'" class="'+(a!==null?"a ":"")+(i===RUN.cur?"cur ":"")+(RUN.flag[st][i]?"f":"")+'" aria-label="Question '+(i+1)+'">'+(i+1)+"</button>").join("")+"</div>"
   +text+'<div class="qtext">'+rich(q.q)+'</div><div class="chs">'+q.c.map((c,i)=>'<button type="button" class="ch" data-act="pick" data-i="'+i+'" aria-pressed="'+(ans===i)+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+"</span></button>").join("")+"</div>"
   +'<div class="row" style="margin-top:auto;padding-top:8px"><button type="button" class="btn sm" data-act="qprev"'+(RUN.cur===0?" disabled":"")+'>←</button><button type="button" class="btn sm" data-act="flag" aria-pressed="'+RUN.flag[st][RUN.cur]+'">'+(RUN.flag[st][RUN.cur]?"Marquée":"Marquer")+'</button><span class="grow"></span><button type="button" class="btn sm" data-act="qnext"'+(RUN.cur===14?" disabled":"")+'>→</button></div>'
   +'<button type="button" class="btn '+(RUN.conf?"red":"")+'" data-act="stend">'+(RUN.conf?(RUN.ans[st].some(a=>a===null)?"Encore "+RUN.ans[st].filter(a=>a===null).length+" vide(s) : confirmer quand même":"Confirmer : terminer ("+mmss(RUN.left)+" restantes)"):st<6?"Terminer ce sous-test":"Terminer le test")+"</button></div>";
  updRing(); ex.scrollTop=0;
}
/* Feuille de réponses (tests des livres) */
function exRenderSheet(){
  const st=RUN.st, ex=$("#ex");
  ex.innerHTML='<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="exquit" aria-label="Mettre le test de côté">Pause</button><span id="clock" class="clock">'+mmss(RUN.left)+'</span><span class="grow small muted">'+esc(ST_SHORT[st])+' · feuille de réponses</span></div><p class="small muted">Coche au fur et à mesure : le temps entre deux réponses est enregistré pour chaque question.</p><div class="sheet">'
   +RUN.ans[st].map((a,i)=>'<div class="srow"><span class="n">'+(i+1)+"</span>"+[0,1,2,3,4].map(j=>'<button type="button" data-act="spick" data-i="'+i+'" data-j="'+j+'" aria-pressed="'+(a===j)+'" aria-label="Question '+(i+1)+" réponse "+LETTERS[j]+'">'+LETTERS[j]+"</button>").join("")+'<button type="button" data-act="sflag" data-i="'+i+'" aria-pressed="'+RUN.flag[st][i]+'" aria-label="Marquer la question '+(i+1)+'" style="'+(RUN.flag[st][i]?"background:var(--warn-soft);border-color:var(--warn)":"")+'">⚑</button></div>').join("")
   +'</div><button type="button" class="btn '+(RUN.conf?"red":"")+'" data-act="stend">'+(RUN.conf?"Confirmer : terminer ("+mmss(RUN.left)+" restantes)":st<6?"Terminer ce sous-test":"Terminer et corriger")+"</button></div>";
}
function finishRun(){
  const r=RUN; r.phase="done";
  if(r.kind==="x"){ r.phase="key"; saveRun(); return keyRender(); }
  const b=BL.find(x=>x.id===r.bid), att={id:r.id,k:"m",bid:r.bid,name:b.t+(r.only?" · "+ST_SHORT[r.only]:""),d:Date.now(),first:r.first,done:true,full:!r.only,st:{},u:Date.now()};
  if(!r.only){ const seen=[...new Set(Object.values(S.att).filter(a=>!a.del&&a.k==="m"&&a.bid===r.bid&&a.full===false&&a.st).map(a=>+Object.keys(a.st)[0]))]; if(seen.length) att.seen=seen; }
  const docs=["a_"+r.id]; let added=0;
  for(const st of (r.only?[r.only]:[1,2,3,4,5,6])){ const qs=b.q[st]; const ok=qs.map((q,i)=>r.ans[st][i]===q.a); att.st[st]={n:15,c:ok.filter(Boolean).length,ans:r.ans[st].slice(),ms:r.ms[st].map(x=>Math.round(x)),ok};
    qs.forEach((q,i)=>{ const a=r.ans[st][i], kind=a===null?"vide":a!==q.a?"faux":(st!==1&&r.ms[st][i]>q.s*1000)?"lent":null;
      if(kind){ docs.push(errAdd({k:q.id,q:q.id,src:b.t,st,type:q.k,kind,ch:a,ms:Math.round(r.ms[st][i])})); added++; } }); }
  S.att[att.id]=att; save(docs); RUN=null; saveRun(); closeEx(); VIEW.res=att.id; VIEW.added=added; showResult(att.id);
}
/* Saisie du corrigé d'un test de livre */
const runSts=()=>RUN&&RUN.only?[RUN.only]:[1,2,3,4,5,6];
function keyRender(){
  const ex=$("#ex"), r=RUN; r.key=r.key||{}; r.types=r.types||newArr("");
  let h='<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="exquit">Plus tard</button><span class="grow small muted">'+esc(r.name)+'</span></div><h2>Entre le corrigé</h2><p class="small muted">Tape les 15 bonnes lettres de chaque sous-test (ex. BCADEABDCEEBACD). Les espaces sont ignorés.</p>';
  for(const st of runSts()){ const k=(r.key[st]||""); let c=0; const n=Math.min(15,k.length); for(let i=0;i<n;i++) if(r.ans[st][i]===LETTERS.indexOf(k[i])) c++;
    h+='<label class="stack" style="gap:4px"><span class="small"><b>'+esc(ST_SHORT[st])+'</b> '+(k.length===15?'<span class="badge ac">'+c+"/15</span>":'<span class="tiny muted">'+k.length+"/15</span>")+'</span><input class="inp mono" data-key="'+st+'" value="'+esc(k)+'" maxlength="30" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Corrigé '+esc(ST_SHORT[st])+'"></label>'; }
  const ready=runSts().every(st=>(r.key[st]||"").length===15);
  h+='<button type="button" class="btn pri" data-act="keyok"'+(ready?"":" disabled")+'>Corriger et classer mes erreurs</button></div>';
  ex.innerHTML=h;
}
function keyClassify(){
  const ex=$("#ex"), r=RUN; r.phase="classify"; saveRun();
  const times=st=>r.ms[st];
  let h='<div class="ex-in"><div class="ex-top"><span class="grow small muted">'+esc(r.name)+'</span></div><h2>Classe tes erreurs</h2><p class="small muted">Choisis le type de chaque question ratée (et des questions justes mais trop lentes). C’est ce qui alimente ton Pareto et ton cahier. Ajoute une note : ce que tu aurais dû voir.</p>';
  for(const st of runSts()){ const opts=Object.keys(TYPES).filter(k=>TYPES[k].st===st&&!TYPES[k].mm);
    const rows=[]; for(let i=0;i<15;i++){ const ok=r.ans[st][i]===LETTERS.indexOf(r.key[st][i]); const slow=ok&&st!==1&&times(st)[i]>55000; if(ok&&!slow) continue;
      rows.push('<div class="stack" style="gap:6px;padding:8px 0;border-top:1px solid var(--line)"><div class="row"><b>Q'+(i+1)+'</b><span class="badge '+(ok?"wa":"ko")+'">'+(ok?"lente ("+secs(times(st)[i])+" s)":r.ans[st][i]===null?"vide":"fausse")+'</span><span class="tiny muted">bonne : '+r.key[st][i]+(r.ans[st][i]!==null?" · toi : "+LETTERS[r.ans[st][i]]:"")+'</span></div><select class="inp" data-ty="'+st+'-'+i+'" aria-label="Type de la question '+(i+1)+'"><option value="">Type…</option>'+opts.map(k=>'<option value="'+k+'"'+(r.types[st][i]===k?" selected":"")+">"+esc(TYPES[k].n)+"</option>").join("")+'<option value="x-autre"'+(r.types[st][i]==="x-autre"?" selected":"")+'>Autre</option></select><input class="inp" data-nt="'+st+'-'+i+'" placeholder="Ce que j’aurais dû voir (facultatif)" value="'+esc((r.notes&&r.notes[st+"-"+i])||"")+'" autocomplete="off"></div>'); }
    if(rows.length) h+='<section class="card"><h3>'+esc(ST_NAMES[st])+"</h3>"+rows.join("")+"</section>"; }
  h+='<button type="button" class="btn pri" data-act="xsave">Enregistrer le test</button></div>';
  ex.innerHTML=h;
}
function xSave(){
  const r=RUN; $$("[data-ty]").forEach(s=>{ const [st,i]=s.dataset.ty.split("-").map(Number); r.types[st][i]=s.value; }); r.notes=r.notes||{}; $$("[data-nt]").forEach(s=>{ r.notes[s.dataset.nt]=s.value.trim(); });
  const att={id:r.id,k:"x",name:r.name,res:r.res,full:!r.only,d:Date.now(),first:true,done:true,st:{},types:r.types,u:Date.now()}, docs=["a_"+r.id]; let added=0;
  for(const st of runSts()){ const key=r.key[st]; const ok=r.ans[st].map((a,i)=>a===LETTERS.indexOf(key[i])); att.st[st]={n:15,c:ok.filter(Boolean).length,ans:r.ans[st].slice(),ms:r.ms[st].map(x=>Math.round(x)),ok,key};
    for(let i=0;i<15;i++){ const a=r.ans[st][i], slow=ok[i]&&st!==1&&r.ms[st][i]>55000, kind=a===null?"vide":!ok[i]?"faux":slow?"lent":null; if(!kind) continue;
      docs.push(errAdd({k:r.id+"-"+st+"-"+(i+1),src:r.name,st,n:i+1,type:r.types[st][i]||"x-autre",kind,ch:a,good:LETTERS.indexOf(key[i]),ms:Math.round(r.ms[st][i]),note:r.notes[st+"-"+i]||""})); added++; } }
  S.att[att.id]=att; save(docs); RUN=null; saveRun(); closeEx(); VIEW.added=added; showResult(att.id);
}

/* ---------- Résultats et débrief ---------- */
function showResult(id){ VIEW.res=id; if(location.hash!=="#score") { location.hash="score"; } else render(); }
/* debrief() est défini dans vis.js */
function resultHtml(att){
  const s=attScore(att); let h='<div class="stack"><button type="button" class="link" data-act="resclose">← Retour</button><div><div class="eyebrow">'+esc(dFr(att.d))+(att.first?"":" · refait, hors estimation")+'</div><h1>'+esc(att.name)+'</h1></div>'
   +'<section class="card stack"><div class="row"><span class="big">'+(att.full===false?s.c*4:s.score)+'</span><span class="muted">'+(att.full===false?"/ 60 · "+s.c+" bonnes réponses sur 15":"/ 600 · "+s.c+" bonnes réponses sur 90")+(VIEW.added?" · "+VIEW.added+" entrées ajoutées au cahier":"")+"</span></div>";
  for(let st=1;st<=6;st++){ const r=att.st[st]; if(!r) continue; const slow=r.ok.filter((o,i)=>o&&st!==1&&r.ms[i]>55000).length; h+='<div class="kv"><span>'+esc(ST_SHORT[st])+'</span><b class="mono">'+r.c*4+'/60</b></div><div class="bar '+(r.c>=12?"g":r.c<8?"r":"")+'"><i style="width:'+Math.round(r.c/15*100)+'%"></i></div>'+(slow?'<div class="tiny muted">'+slow+" juste"+(slow>1?"s":"")+" mais en plus de 55 s</div>":""); }
  { let nb=0; for(let st=1;st<=6;st++){ const r=att.st[st]; if(r&&r.ans) nb+=r.ans.filter(a=>a===null).length; } if(nb) h+='<p class="small" style="margin:0"><span class="badge ko">'+nb+' case'+(nb>1?"s":"")+' vide'+(nb>1?"s":"")+'</span> Au hasard, elles auraient rapporté environ '+fmt(nb/5,1)+' bonne(s) réponse(s) de plus : il n’y a pas de pénalité, coche tout.</p>'; }
  h+="</section>";
  if(att.k==="m"){ const b=BL.find(x=>x.id===att.bid);
    for(let st=1;st<=6;st++){ const r=att.st[st]; if(!r||!b) continue;
      h+='<section class="card stack"><h3>'+esc(ST_NAMES[st])+"</h3>"+b.q[st].map((q,i)=>{ const a=r.ans[i], ms=r.ms[i], ok=a===q.a, slow=ok&&st!==1&&ms>q.s*1000; const tag=ok?(slow?'<span class="badge wa">lente</span>':'<span class="badge ok">juste</span>'):a===null?'<span class="badge">vide</span>':'<span class="badge ko">fausse</span>';
        const id="d-"+q.id, open=VIEW.open===q.id;
        return '<div style="border-top:1px solid var(--line);padding:8px 0"><button type="button" class="row" style="width:100%;background:none;border:0;padding:4px 0;text-align:left" data-act="dopen" data-q="'+q.id+'" aria-expanded="'+open+'"><b class="mono">Q'+(i+1)+'</b>'+tag+(a!==null&&!ok?'<span class="mono tiny swp" aria-label="tu as mis '+LETTERS[a]+', c’était '+LETTERS[q.a]+'"><s>'+LETTERS[a]+'</s> → '+LETTERS[q.a]+"</span>":"")+'<span class="tiny muted">'+(st!==1?secs(ms)+" s · ":"")+esc((TYPES[q.k]||{}).n||"")+'</span><span class="grow"></span><span aria-hidden="true">'+(open?"▴":"▾")+"</span></button>"+(open?'<div id="'+id+'" style="margin-top:8px">'+debrief(q,a,ms)+"</div>":"")+"</div>"; }).join("")+"</section>"; } }
  else { h+='<section class="card stack"><h3>Erreurs classées</h3><p class="small">Elles sont dans ton cahier d’erreurs avec ce qu’il faut revoir pour chaque type.</p><button type="button" class="btn" data-go="erreurs">Ouvrir le cahier</button></section>'; }
  return h+"</div>";
}

/* ================= Cahier d'erreurs ================= */
function pageErreurs(){
  const f=VIEW.ef||0, all=Object.values(S.err).filter(e=>!e.del).sort((a,b)=>b.d-a.d), L=all.filter(e=>!f||e.st===f), due=dueErrs();
  const groups={}; L.forEach(e=>{ (groups[e.type]=groups[e.type]||[]).push(e); });
  const gk=Object.keys(groups).sort((a,b)=>groups[b].filter(e=>!e.done).length-groups[a].filter(e=>!e.done).length);
  APP().innerHTML='<div class="stack"><h1>Mes erreurs</h1>'
   +'<section class="card stack"><div class="k3"><div><b>'+due.length+'</b><span>aujourd’hui</span></div><div><b>'+all.filter(e=>!e.done).length+'</b><span>en cours</span></div><div><b>'+all.filter(e=>e.done).length+'</b><span>maîtrisées</span></div></div>'+(due.length?'<button type="button" class="btn pri" data-act="review">Revoir maintenant</button>':all.length?'<p class="small muted">Rien à revoir aujourd’hui. Une erreur revient après 1, 7 puis 21 jours. Réussie 3 fois, elle sort du cahier.</p>':'')+"</section>"
   +(()=>{ const c={}; all.forEach(e=>{ if(e.cause&&!e.done) c[e.cause]=(c[e.cause]||0)+1; }); const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]); return ks.length?'<section class="card stack"><h3>Pourquoi tu te trompes</h3>'+ks.map(k=>'<div class="kv"><span>'+CAUSES[k][0]+'</span><b class="mono">'+c[k]+'</b></div>').join("")+'<p class="small" style="margin:0"><b>Priorité :</b> '+CAUSES[ks[0]][2]+'</p></section>':''; })()
   +'<div class="chips" role="group" aria-label="Filtrer par sous-test"><button type="button" class="chip" data-act="ef" data-v="0" aria-pressed="'+(!f)+'">Tout</button>'+[1,2,3,4,5,6].map(st=>'<button type="button" class="chip" data-act="ef" data-v="'+st+'" aria-pressed="'+(f===st)+'">'+esc(ST_SHORT[st])+"</button>").join("")+"</div>"
   +(gk.length?gk.map(k=>{ const t=TYPES[k]||TYPES["x-autre"], es=groups[k]; const op=VIEW.eg===k; return '<section class="card eg'+(op?" open":"")+'"><button type="button" class="lr in" data-act="eg" data-k="'+k+'" aria-expanded="'+op+'"><span class="grow"><b>'+esc(t.n)+'</b><span>'+esc(ST_SHORT[t.st]||"")+' · '+es.filter(e=>e.due<=today()+DAY-1&&!e.done).length+' à revoir aujourd’hui</span></span><span class="badge ko">'+es.filter(e=>!e.done).length+'</span>'+uic("go")+'</button>'+(!op?'':'<div class="stack"><div class="small"><b>À revoir :</b> '+esc(t.r)+'</div><div class="small"><b>La prochaine fois :</b> '+esc(t.v)+"</div>"
     +es.map(e=>{ const q=e.q?Q[e.q]:null; return '<div class="lrow"><div class="grow"><div class="small"><b>'+esc(e.src)+'</b>'+(q?" · Q"+q.n:e.n!=null?" · Q"+e.n:"")+' <span class="badge '+(e.done?"ok":e.kind==="lent"?"wa":"ko")+'">'+(e.done?"maîtrisée":e.kind)+'</span></div><div class="tiny muted">'+(e.done?"":"Prochaine révision : "+esc(dFr(e.due)))+(e.hits>1?" · ratée "+e.hits+" fois":"")+"</div>"+(e.note?'<div class="tiny">'+esc(e.note)+"</div>":"")+(e.g?'<div class="tiny">'+rich(e.g.q)+"</div>":"")+(q&&q.v?'<div class="tiny"><b>Réflexe :</b> '+esc(q.v)+"</div>":"")+'</div>'+(q?'<button type="button" class="btn sm" data-act="eopen" data-q="'+q.id+'">Débrief</button>':"")+"</div>"+(q&&VIEW.eopen===q.id?debrief(q,e.ch==null?null:e.ch,e.ms||0):""); }).join("")+"</div>")+"</section>"; }).join(""):'<section class="card stack"><h3>Rien ici pour l’instant</h3><p class="muted">Chaque question ratée arrive ici toute seule, avec sa correction.</p></section>')+"</div>";
}
/* Juste d’abord, vite ensuite : 80 s par question jusqu’à la phase 2 (18 janvier), puis 55 s. Avant, 55 s dès le début poussait à répondre trop vite. */
const LIMQ=()=>today()<PH2?80000:55000;
/* Séance de révision du cahier : les erreurs répétées passent en premier */
function startReview(n){ const L=dueErrs(); if(!L.length){ toast("Rien à revoir aujourd’hui."); return; } REV={L:shuffle(L).sort((a,b)=>(b.hits||1)-(a.hits||1)).slice(0,n||20).map(e=>e.k),i:0,ms:0,ans:null,ok:0}; openRev(); }
function openRev(){ $("#ex").hidden=false; document.body.style.overflow="hidden"; revRender(); clearInterval(openRev.iv); openRev.last=Date.now(); openRev.iv=setInterval(()=>{ if(!REV||REV.ans!==null||document.hidden){ openRev.last=Date.now(); return; } const now=Date.now(); REV.ms+=Math.min(2000,now-openRev.last); openRev.last=now; const r=$("#ring"); if(r){ const f=Math.min(1,REV.ms/LIMQ()); $(".fg",r).setAttribute("stroke-dasharray",(f*113).toFixed(1)+" 113"); r.classList.toggle("over",REV.ms>LIMQ()); $("#ringt").textContent=secs(REV.ms)+" s"; } },250); }
function closeRev(){ clearInterval(openRev.iv); clearInterval(pauseRun.iv); REV=null; CRS=null; $("#ex").hidden=true; document.body.style.overflow=""; render(); }
const CAUSES={sav:["Je ne savais pas","une règle ou une formule manquait","Va dans le Mémo : la fiche ou la carte de ce type revient en révision espacée."],met:["Mauvaise méthode","je n’ai pas reconnu le type de question","Fais des séries entrelacées (Exos → Mini-test mélangé) et relis « Questions types »."],tps:["Temps ou stress","je savais, mais trop lent ou paniqué","Entraîne la règle des deux passages et la routine du jour J (Méthode 500)."]};
function causeHtml(e){ return '<div class="card stack" style="gap:8px;padding:12px"><b class="small">Pourquoi tu t’es trompé ? (ça oriente ta révision)</b><div class="chips">'+Object.keys(CAUSES).map(k=>'<button type="button" class="chip" data-act="rcause" data-v="'+k+'" aria-pressed="'+(e.cause===k)+'">'+CAUSES[k][0]+'</button>').join("")+'</div>'+(e.cause?'<p class="tiny muted" style="margin:0">'+CAUSES[e.cause][2]+'</p>':'')+'</div>'; }
function revRender(){
  const ex=$("#ex"); if(REV.i>=REV.L.length){ if(window.PROF&&(new Date(today()).getDay()!==0||!dueErrs().length)) PROF.mark("err"); ex.innerHTML='<div class="ex-in"><div class="stack" style="margin:auto 0"><div class="eyebrow">Révision terminée</div><h1>'+REV.ok+" / "+REV.L.length+'</h1><p class="muted">Les réussites s’espacent, les échecs reviennent demain.</p><button type="button" class="btn pri" data-act="revclose">Terminer</button></div></div>'; return; }
  if(REV.pause&&REV.ans!==null){ ex.innerHTML=pauseView(); ex.scrollTop=0; pauseRun(); return; }
  const e=S.err[REV.L[REV.i]], q=e.q?Q[e.q]:null, g=!q&&e.g?e.g:null, info=errInfo(e);
  let h='<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="revclose">Quitter</button><span class="grow small muted">'+(REV.i+1)+" / "+REV.L.length+" · "+esc(info.t.n)+"</span>"+((q||g)&&REV.ans===null?'<svg id="ring" class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" cx="22" cy="22" r="18" stroke-dasharray="0 113"/></svg><span id="ringt" class="mono small" style="min-width:38px">0 s</span>':"")+"</div>";
  if(q){
    if(REV.ans===null){ if(q.st===1&&q.x){ const T=BL.find(b=>b.id===q.bid).texts[q.x]; h+='<details class="txt"><summary style="cursor:pointer;font-family:var(--f-b);font-weight:600;font-size:14px">Texte : '+esc(T.t)+'</summary><div style="margin-top:10px">'+T.p.map(p=>"<p>"+rich(p)+"</p>").join("")+"</div></details>"; }
      h+='<div class="qtext">'+rich(q.q)+'</div><div class="chs">'+q.c.map((c,i)=>'<button type="button" class="ch" data-act="rpick" data-i="'+i+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+"</span></button>").join("")+"</div>"; }
    else { const ok=REV.ans===q.a&&(q.st===1||REV.ms<=Math.max(LIMQ(),q.s*1000)); h+='<p class="'+(ok?"badge ok":"badge ko")+'" style="align-self:flex-start;font-size:14px">'+(ok?"Réussie dans le temps":REV.ans===q.a?"Juste mais lente ("+secs(REV.ms)+" s)":"Encore ratée")+"</p>"+debrief(q,REV.ans,REV.ms,REV.ctx)+(ok?'':causeHtml(e))+'<button type="button" class="btn pri" data-act="rnext" data-ok="'+(ok?1:0)+'">Suivante</button>'; }
  } else if(g){
    if(REV.ans===null) h+='<div class="qtext" style="font-size:20px">'+rich(g.q)+'</div><div class="chs">'+g.c.map((c,i)=>'<button type="button" class="ch" data-act="rpick" data-i="'+i+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+"</span></button>").join("")+"</div>";
    else { const ok=REV.ans===g.a&&REV.ms<=LIMQ(); h+='<p class="'+(ok?"badge ok":"badge ko")+'" style="align-self:flex-start;font-size:14px">'+(ok?"Réussie dans le temps":REV.ans===g.a?"Juste mais lente ("+secs(REV.ms)+" s)":"Encore ratée")+"</p>"+debrief(genQ(g),REV.ans,REV.ms,REV.ctx)+(ok?'':causeHtml(e))+'<button type="button" class="btn pri" data-act="rnext" data-ok="'+(ok?1:0)+'">Suivante</button>'; }
  } else {
    h+='<div class="card stack"><h2>'+esc(e.src)+" · Q"+e.n+'</h2><p class="small">'+esc(ST_NAMES[e.st])+' · <span class="badge ko">'+esc(e.kind)+"</span>"+(e.good!=null&&e.good>=0?" · bonne réponse : "+LETTERS[e.good]:"")+"</p>"+(e.note?'<p class="small"><b>Ta note :</b> '+esc(e.note)+"</p>":"")+'<div class="deb"><div class="blk b4"><b class="t">À revoir</b>'+esc(info.r)+'</div><div class="blk b2"><b class="t">La prochaine fois</b>'+esc(info.v)+'</div></div><p class="small muted">Refais la question dans ton livre, chrono en main, puis dis honnêtement comment ça s’est passé.</p></div><div class="row"><button type="button" class="btn grow" data-act="rnext" data-ok="0">Pas encore</button><button type="button" class="btn pri grow" data-act="rnext" data-ok="1">Réussie en moins de '+LIMQ()/1000+' s</button></div>';
  }
  ex.innerHTML=h+"</div>"; if(REV.ans===null) ex.scrollTop=0;
}
function revGrade(ok){
  const e=S.err[REV.L[REV.i]];
  if(ok){ e.step=(e.step||0)+1; if(e.step>=STEPS.length){ e.done=true; } else e.due=addD(today(),STEPS[e.step]); REV.ok++; }
  else { e.step=0; e.due=addD(today(),1); e.hits=(e.hits||1)+1; if(REV.ans!=null){ e.chs=(e.chs||(e.ch!=null?[e.ch]:[])).concat([REV.ans]).slice(-6); e.ch=REV.ans; e.ms=Math.round(REV.ms); } }
  e.u=Date.now(); if(e.q&&Q[e.q]){ const q=Q[e.q]; trAdd(q.k,REV.ans===q.a,REV.ans===q.a&&REV.ms<=Math.max(LIMQ(),q.s*1000),REV.ms); } else if(e.g){ trAdd(e.g.k,REV.ans===e.g.a,REV.ans===e.g.a&&REV.ms<=LIMQ(),REV.ms); }
  save(["e_"+e.k]); REV.i++; REV.ans=null; REV.ms=0; openRev.last=Date.now(); revRender();
}
function trAdd(k,ok,okT,ms){ const tr=S.meta.tr||(S.meta.tr={}); const t=tr[k]||(tr[k]={n:0,ok:0,okT:0,ms:0}); t.n++; if(ok)t.ok++; if(okT)t.okT++; t.ms+=Math.round(ms); t.last=Date.now(); touchMeta(); }

/* ================= Révision rapide (questions générées) ================= */
const R=()=>Math.random();
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function opts(correct,dist){ const set=[String(correct)]; dist.forEach(d=>{ d=String(d); if(set.indexOf(d)<0&&set.length<5) set.push(d); }); let k=1; while(set.length<5){ const v=String(correct).replace(/\d+/,m=>String(+m+k*(k%2?1:-1)*Math.max(1,Math.round(+m*0.07)))); if(set.indexOf(v)<0) set.push(v); k++; if(k>20) set.push(set.length+"?"); } const c=shuffle(set); return {c,a:c.indexOf(String(correct))}; }
const GEN={
 pct:{n:"Pourcentages",k:"pct",f(){ const t=Math.random();
   if(t<0.5){ const a=pick([10,20,25,30,40,50]), b=pick([-10,-20,-25,-50,10,20,25]); const g=Math.round(((1+a/100)*(1+b/100)-1)*1000)/10; const s=x=>(x>0?"+":x<0?"−":"")+fmt(Math.abs(x))+" %"; const o=opts(s(g),[s(a+b),s(g+(g>0?2:-2)),s(-g),s(a)]); return {q:"Une valeur augmente de "+a+" %, puis évolue de "+(b>0?"+":"−")+Math.abs(b)+" %. Évolution globale ?",c:o.c,a:o.a,m:"CM global = "+fmt(1+a/100,2)+" × "+fmt(1+b/100,2)+" = "+fmt((1+a/100)*(1+b/100),4)+" → "+s(g)+". On multiplie les CM, on n’additionne jamais les %."}; }
   const t2=pick([10,20,25,50]), V=pick([40,80,120,200,400]); const f=V*(1+t2/100); const o=opts(V,[Math.round(f*(1-t2/100)),f-t2,Math.round(V*1.1),V-10]); return {q:"Après une hausse de "+t2+" %, un prix vaut "+fmt(f,2)+" €. Prix initial (en €) ?",c:o.c,a:o.a,m:"Valeur initiale = valeur finale ÷ CM = "+fmt(f,2)+" ÷ "+fmt(1+t2/100,2)+" = "+V+". Retirer "+t2+" % du prix final est le piège."}; }},
 calc:{n:"Calcul mental",k:"pow",f(){ const t=Math.random();
   if(t<0.35){ const n=ri(11,29); const o=opts(n*n,[n*n+n,n*n-10,(n+1)*(n+1),n*n+20]); return {q:"$"+n+"^2$ = ?",c:o.c,a:o.a,m:n+"² = "+n*n+". Astuce : ("+(n-n%10)+" + "+n%10+")² = "+(n-n%10)*(n-n%10)+" + "+2*(n-n%10)*(n%10)+" + "+(n%10)*(n%10)+"."}; }
   if(t<0.7){ const a=ri(12,89), b=pick([11,25,15,9,99,5,125]); const o=opts(a*b,[a*b+b,a*b-a,a*(b+1),a*b+10]); return {q:a+" × "+b+" = ?",c:o.c,a:o.a,m:({11:"× 11 : écarte les chiffres et place leur somme au milieu.",25:"× 25 = × 100 ÷ 4.",15:"× 15 = × 10 + la moitié.",9:"× 9 = × 10 − le nombre.",99:"× 99 = × 100 − le nombre.",5:"× 5 = × 10 ÷ 2.",125:"× 125 = × 1000 ÷ 8."})[b]+" → "+a*b+"."}; }
   const m=pick([20,30,40,50,60]), k=ri(1,4); const o=opts((m-k)*(m+k),[m*m,m*m+k*k,(m-k)*(m+k)+10,m*m-k]); return {q:(m-k)+" × "+(m+k)+" = ?",c:o.c,a:o.a,m:"(m − k)(m + k) = m² − k² = "+m*m+" − "+k*k+" = "+(m-k)*(m+k)+"."}; }},
 frac:{n:"Fractions et %",k:"prop",f(){ const L=[[1,8,"12,5 %"],[3,8,"37,5 %"],[5,8,"62,5 %"],[1,6,"16,67 %"],[1,3,"33,33 %"],[2,3,"66,67 %"],[1,12,"8,33 %"],[1,16,"6,25 %"],[3,16,"18,75 %"],[1,40,"2,5 %"],[1,7,"14,29 %"],[3,5,"60 %"],[5,6,"83,33 %"],[7,8,"87,5 %"]]; const [n,d,p]=pick(L); const o=opts(p,L.filter(x=>x[2]!==p).map(x=>x[2]).slice(0,8).sort(()=>Math.random()-0.5)); return {q:"${"+n+"~"+d+"}$ = ? (en %)",c:o.c,a:o.a,m:n+"/"+d+" = "+p+". À connaître par cœur : 1/8 = 12,5 %, 1/6 ≈ 16,67 %, 1/7 ≈ 14,29 %, 1/12 ≈ 8,33 %."}; }},
 num:{n:"Suites de nombres",k:"l-num",f(){ const t=ri(0,4); let s,ans,m;
   if(t===0){ const a=ri(2,20), r=ri(3,12); s=[0,1,2,3,4].map(i=>a+i*r); ans=a+5*r; m="Écart constant de "+r+"."; }
   else if(t===1){ const a=ri(1,5), r=pick([2,3]); s=[0,1,2,3,4].map(i=>a*Math.pow(r,i)); ans=a*Math.pow(r,5); m="Chaque terme × "+r+"."; }
   else if(t===2){ const a=ri(1,10), d=ri(1,4); s=[a]; for(let i=1;i<5;i++) s.push(s[i-1]+d+i-1); ans=s[4]+d+4; m="Les écarts augmentent de 1 : "+d+", "+(d+1)+", "+(d+2)+"…"; }
   else if(t===3){ const k=ri(0,3); s=[2,3,4,5,6].map(i=>i*i+k); ans=49+k; m="Carrés + "+k+" : 2², 3², 4²…"; }
   else { const a=ri(1,9), b=ri(20,40), r=ri(2,5), r2=ri(2,4); s=[a,b,a+r,b-r2,a+2*r,b-2*r2]; ans=a+3*r; m="Deux suites imbriquées : rangs impairs +"+r+", rangs pairs −"+r2+"."; }
   const o=opts(ans,[ans+1,ans-1,ans+2,ans*2]); return {q:"Terme suivant : "+s.join(" · ")+" · ?",c:o.c,a:o.a,m}; }},
 let:{n:"Suites de lettres",k:"l-let",f(){ const A="ABCDEFGHIJKLMNOPQRSTUVWXYZ", L=n=>A[((n-1)%26+26)%26]; const t=ri(0,2); let s,ans,m;
   if(t===0){ const a=ri(1,10), r=ri(2,5); s=[0,1,2,3].map(i=>L(a+i*r)); ans=L(a+4*r); m="Rangs +"+r+" : "+[0,1,2,3,4].map(i=>a+i*r).join(", ")+"."; }
   else if(t===1){ const a=ri(1,5); s=[a]; for(let i=1;i<5;i++) s.push(s[i-1]+i); ans=L(s[4]+5); m="Écarts 1, 2, 3, 4 → +5. Rangs : "+s.join(", ")+"."; s=s.map(L); }
   else { const x=ri(1,9); s=[0,1,2,3].map(i=>L(x+2*i)+L(27-(x+2*i))); ans=L(x+8)+L(27-(x+8)); m="1re lettre +2, 2e lettre = miroir (rangs qui font 27)."; }
   const wrong=[ans.length===1?L(A.indexOf(ans)+2):ans[0]+L(A.indexOf(ans[1])+2),ans.length===1?L(A.indexOf(ans)):L(A.indexOf(ans[0])+2)+ans[1],ans.length===1?L(A.indexOf(ans)+3):ans.split("").reverse().join(""),ans.length===1?L(A.indexOf(ans)-1):L(A.indexOf(ans[0]))+L(A.indexOf(ans[1]))];
   const o=opts(ans,wrong); return {q:"Suite : "+s.join(" · ")+" · ?",c:o.c,a:o.a,m:m+" Repères : E5, J10, O15, T20, Z26."}; }},
 vit:{n:"Vitesses et débits",k:"vit",f(){ const t=Math.random();
   if(t<0.4){ const [a,b,v]=pick([[20,30,24],[40,60,48],[30,60,40],[60,90,72],[60,120,80],[45,90,60],[80,120,96]]); const o=opts(v+" km/h",[(a+b)/2+" km/h",(v+2)+" km/h",(v-4)+" km/h",b-a+" km/h"]); return {q:"Aller à "+a+" km/h, retour par la même route à "+b+" km/h. Vitesse moyenne ?",c:o.c,a:o.a,m:"2ab/(a+b) = "+2*a*b+"/"+(a+b)+" = "+v+". Jamais (a+b)/2."}; }
   if(t<0.7){ const [a,b,v]=pick([[6,3,2],[12,6,4],[10,15,6],[20,30,12],[4,12,3],[8,24,6],[3,6,2],[30,60,20]]); const o=opts(v+" h",[(a+b)/2+" h",a+b+" h",(v+1)+" h",Math.abs(a-b)+" h"]); return {q:"Un robinet remplit une cuve en "+a+" h, un autre en "+b+" h. Ensemble ?",c:o.c,a:o.a,m:"ab/(a+b) = "+a*b+"/"+(a+b)+" = "+v+" h."}; }
   const d=pick([180,240,300,360,420,480]), v1=pick([40,50,60,70,80]), v2=d/ (pick([2,3]))-v1; if(v2<=20) return GEN.vit.f(); const T=d/(v1+v2); const o=opts(fmt(T)+" h",[fmt(d/Math.abs(v1-v2||1))+" h",fmt(T+0.5)+" h",fmt(d/v1)+" h",fmt(T*2)+" h"]); return {q:"Deux véhicules distants de "+d+" km roulent l’un vers l’autre à "+v1+" et "+v2+" km/h. Ils se croisent après ?",c:o.c,a:o.a,m:"Croisement : vitesses additionnées → "+d+" ÷ "+(v1+v2)+" = "+fmt(T)+" h."}; }}
};
/* ===== Entraînement : un hub par sous-test (comprendre → s’entraîner → se tester) ===== */
const genOf=st=>Object.keys(GEN).filter(k=>TYPES[GEN[k].k]&&TYPES[GEN[k].k].st===st);
function genRow(k){ const t=(S.meta.tr||{})[GEN[k].k]; return '<div class="lrow"><div class="grow"><b>'+esc(GEN[k].n)+'</b><div class="tiny muted">'+(t?Math.round(100*t.okT/t.n)+" % juste et rapide sur "+t.n:"jamais fait")+'</div></div><button type="button" class="btn sm" data-act="gen" data-k="'+k+'">10 questions</button></div>'; }
function pageRevision(){
  const seen=new Set(firstAtts("m").map(a=>a.bid)), st=VIEW.rst||0, due=dueErrs().length;
  const ne=Object.values(S.err).filter(e=>!e.del&&!e.done).length;
  let h='<div class="stack"><h1>Exos</h1>'+(window.seaCard?seaCard():'')+''+(!st?'':'<div class="chips rseg" role="tablist" aria-label="Sous-test"><button type="button" class="chip" data-act="rst" data-st="0" aria-pressed="'+(!st)+'">Tout</button>'+[1,2,3,4,5,6].map(k=>'<button type="button" class="chip" data-act="rst" data-st="'+k+'" aria-pressed="'+(st===k)+'">'+esc(ST_SHORT[k])+'</button>').join("")+'</div>');
  if(!st){
    h+=lrs("",[lr("flag","Mes points faibles","Coche ce que tu rates : ça passe en premier dans le jeu",'data-go="faibles"'),lr("err","Mes erreurs",ne?ne+" en cours":"Elles arrivent ici toutes seules",'data-go="erreurs"',due?[due+" à revoir","ko"]:null),lr("clock","Test express","6 sous-tests en 24 min, questions neuves",'data-act="e-go" data-n="3"'),lr("mix","Mini-test mélangé","15 questions nouvelles, 5 sous-tests",'data-act="mini" data-st="23456"'),seen.size?lr("bolt","Série entrelacée","12 questions de tes tests, types mélangés",'data-act="mix" data-st="246"'):"",lr("pdf","Mes PDF","Importe tes propres tests pour les réviser",'data-go="import"')])
      +lrs("Choisir un sous-test",[1,2,3,4,5,6].map(k=>{ const T=Object.keys(S.meta.tr||{}).filter(x=>TYPES[x]&&TYPES[x].st===k&&!TYPES[x].mm), n=T.reduce((a,x)=>a+S.meta.tr[x].n,0), ok=T.reduce((a,x)=>a+S.meta.tr[x].ok,0), p=n?Math.round(100*ok/n):0; return '<button type="button" class="lr" data-act="rst" data-st="'+k+'"><span class="lr-i n">'+k+'</span><span class="grow"><b>'+esc(ST_NAMES[k])+'</b><span>'+(n?p+" % juste sur "+n+" question"+(n>1?"s":""):"pas encore travaillé")+'</span></span>'+uic("go")+'</button>'; }))
      +coverHtml();
  } else {
    const G=genOf(st), M=Object.keys(MM).filter(id=>MM[id].st===st);
    h+='<section class="card stack"><h3>1 · Comprendre</h3><p class="small muted" style="margin:0">La règle et la méthode d’abord : on retient mieux ce qu’on a compris.</p><div class="qgrid">'
      +'<button type="button" class="qbtn" data-act="s-go" data-st="'+st+'"><b>Stratégie</b><span>déroulé, réflexes, pièges</span></button>'
      +'<button type="button" class="qbtn" data-act="copen" data-st="'+st+'"><b>Cours</b><span>'+(COURS[st]?COURS[st].s.length+' sections':'')+'</span></button>'
      +'<button type="button" class="qbtn" data-act="mopen2" data-st="'+st+'"><b>Méthodes par type</b><span>formules, techniques, réflexes</span></button>'
      +'<button type="button" class="qbtn" data-act="pst2" data-st="'+st+'"><b>Questions types</b><span>reconnaître le piège à l’énoncé</span></button>'
      +(st===2?'<button type="button" class="qbtn" data-act="a-view" data-v="formules"><b>Fiches formules</b><span>à savoir par cœur</span></button>':'')+'</div></section>';
    h+='<section class="card stack"><h3>2 · S’entraîner</h3><p class="small muted" style="margin:0">Des séries courtes avec correction immédiate : se tester fait plus retenir que relire.</p>';
    if(G.length) h+='<h4 class="mmh">Exercices générés (nouveaux à chaque fois)</h4><div class="stack" style="gap:8px">'+G.map(genRow).join("")+'</div>';
    if(M.length) h+='<h4 class="mmh">Séries express</h4><div class="mmsec">'+M.map(mmRow).join("")+'</div>';
    if(st===6) h+='<div class="lrow"><div class="grow"><b>Atelier 3D</b><div class="tiny muted">'+A3.length+' questions de cubes et patrons, pliage animé</div></div><button type="button" class="btn sm" data-act="a3d">Lancer</button></div>';
    if(st===2) h+='<div class="mmrow"><div class="row"><div class="grow"><b>Calcul rapide</b><div class="tiny muted">30 techniques : raccourcis de problèmes, triangles pythagoriciens, carrés, duplex, multiplication croisée, divisions à virgule, × 11…</div></div><button type="button" class="btn sm" data-go="calcul">Ouvrir</button></div></div>';
    if(st===2) h+='<div class="mmrow'+(VIEW.formu?" open":"")+'"><div class="row"><div class="grow"><b>Formulaire de calcul</b><div class="tiny muted">'+FORMULAIRE.length+' rubriques, à relire la veille</div></div><button type="button" class="btn sm" data-act="formu" aria-expanded="'+!!VIEW.formu+'">'+(VIEW.formu?"Masquer":"Ouvrir")+'</button></div>'+(VIEW.formu?'<div class="formu">'+FORMULAIRE.map(g=>"<h4>"+esc(g[0])+"</h4><ul>"+g[1].map(l=>"<li>"+esc(l)+"</li>").join("")+"</ul>").join("")+"</div>":"")+'</div>';
    if(!G.length&&!M.length&&st!==6) h+='<p class="small muted" style="margin:0">Pas de générateur pour ce sous-test : entraîne-toi sur tes questions déjà vues et sur les sous-tests des tests blancs.</p>';
    h+='</section><section class="card stack"><h3>3 · Se tester</h3><div class="qgrid">'
      +(G.length?'<button type="button" class="qbtn" data-act="mini" data-st="'+st+'"><b>Mini-test de 15</b><span>questions générées, types mélangés</span></button>':'')
      +(st!==1?'<button type="button" class="qbtn" data-act="mix" data-st="'+st+'"'+(seen.size?'':' disabled')+'><b>Mes questions vues</b><span>'+(seen.size?'12 questions de tes tests':'après ton 1er test')+'</span></button>':'')
      +'<button type="button" class="qbtn" data-go="blancs"><b>Sous-test chronométré</b><span>15 questions, 20 min, d’un test blanc</span></button></div></section>';
  }
  APP().innerHTML=h+'</div>';
}
function startDrill(items,title){ REV={drill:true,title,items,i:0,ms:0,ans:null,ok:0}; $("#ex").hidden=false; document.body.style.overflow="hidden"; drillRender(); clearInterval(openRev.iv); openRev.last=Date.now(); openRev.iv=setInterval(()=>{ if(!REV||REV.ans!==null||document.hidden){ openRev.last=Date.now(); return; } const now=Date.now(); REV.ms+=Math.min(2000,now-openRev.last); openRev.last=now; const r=$("#ring"); if(r){ const f=Math.min(1,REV.ms/LIMQ()); $(".fg",r).setAttribute("stroke-dasharray",(f*113).toFixed(1)+" 113"); r.classList.toggle("over",REV.ms>LIMQ()); $("#ringt").textContent=secs(REV.ms)+" s"; } },250); }
function drillRender(){
  if(REV.i>=REV.items.length&&/^Mini-test/.test(REV.title)&&REV.items.length>=15&&window.PROF) PROF.mark("vit");
  const ex=$("#ex"); if(REV.i>=REV.items.length){ ex.innerHTML='<div class="ex-in"><div class="stack" style="margin:auto 0"><div class="eyebrow">'+esc(REV.title)+'</div><h1>'+REV.ok+" / "+REV.items.length+'</h1><p class="muted">Justes en moins de '+LIMQ()/1000+' secondes.'+(REV.added?" "+REV.added+" question"+(REV.added>1?"s":"")+" ajoutée"+(REV.added>1?"s":"")+" au cahier d’erreurs : elle"+(REV.added>1?"s":"")+" reviendr"+(REV.added>1?"ont":"a")+" demain.":"")+'</p><button type="button" class="btn pri" data-act="revclose">Terminer</button></div></div>'; return; }
  const it=REV.items[REV.i]; let h='<div class="ex-in"><div class="ex-top"><button type="button" class="btn sm" data-act="revclose">Quitter</button><span class="grow small muted">'+esc(REV.title)+" · "+(REV.i+1)+"/"+REV.items.length+"</span>"+(REV.ans===null?'<svg id="ring" class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" cx="22" cy="22" r="18" stroke-dasharray="0 113"/></svg><span id="ringt" class="mono small" style="min-width:38px">0 s</span>':"")+"</div>";
  if(REV.pause&&REV.ans!==null){ ex.innerHTML=pauseView(); ex.scrollTop=0; pauseRun(); return; }
  if(it.q&&it.q.id){ const q=it.q; if(REV.ans===null) h+='<div class="qtext">'+rich(q.q)+'</div><div class="chs">'+q.c.map((c,i)=>'<button type="button" class="ch" data-act="dpick" data-i="'+i+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+"</span></button>").join("")+"</div>"; else h+=debrief(q,REV.ans,REV.ms,REV.ctx)+'<button type="button" class="btn pri" data-act="dnext">Suivante</button>'; }
  else { const g=it; if(REV.ans===null) h+='<div class="qtext" style="font-size:20px">'+rich(g.q)+'</div><div class="chs">'+g.c.map((c,i)=>'<button type="button" class="ch" data-act="dpick" data-i="'+i+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+"</span></button>").join("")+"</div>";
    else h+=debrief(genQ(g),REV.ans,REV.ms,REV.ctx)+'<button type="button" class="btn pri" data-act="dnext">Suivante</button>'; }
  ex.innerHTML=h+"</div>"; ex.scrollTop=0;
}

/* ================= Score : estimateur, Pareto, résultats ================= */
function pageScore(){
  if(VIEW.res&&S.att[VIEW.res]){ APP().innerHTML=resultHtml(S.att[VIEW.res]); return; }
  const E=estimate(), P=pareto();
  let h='<div class="stack"><h1>Progrès</h1>'+estCard(E,true)+(window.roadCard?roadCard(true):'')+(window.twoCard?twoCard():'')+lrs("",[lr("map","Ma carte","Tes types de questions, niveau par niveau",'data-go="seance"'),lr("chart","Suivi","Points faibles, vitesse, habitudes",'data-go="suivi"')]);
  if(E){
    h+='<section class="card stack"><div class="row"><h3 class="grow">Par sous-test</h3><span class="small muted">sur 15</span></div><div class="pst6">'+[1,2,3,4,5,6].map(k=>{ const p=E.per[k]; return '<div><span>'+esc(ST_SHORT[k])+'</span><b class="mono">'+fmt(15*p,1)+'</b><i><u class="'+(p>=GOAL()/600?"g":p<0.55?"r":"")+'" style="width:'+Math.round(100*p)+'%"></u><s style="left:'+(GOAL()/6).toFixed(1)+'%"></s></i></div>'; }).join("")+'</div><p class="small muted">Le trait marque l’objectif '+GOAL()+' : environ '+fmt(GOAL()/40,1)+' sur 15 partout.</p></section>';
    const full=Object.values(S.att).filter(a=>!a.del&&a.done&&a.full!==false).sort((a,b)=>a.d-b.d).slice(-8);
    if(full.length&&window.SPACE) h+='<section class="card stack"><h3>Progression · tes '+full.length+' derniers tests complets</h3>'+SPACE.bars3d(full.map((a,i)=>{ const sc=attScore(a).score; return {v:sc/600,lab:"T"+(i+1),n:a.name+" · "+dFr(a.d),val:sc+" / 600",c:sc>=500?"#14996A":a.k==="x"?"#B8740B":"#3B5BFD"}; }),{t:500/600,tl:"500",leg:true,gap:40,w:26,aria:"Barres en 3D de tes scores sur 600, du plus ancien au plus récent"})+'<p class="tiny muted">Bleu : mes tests · orange : tests des livres · vert : 500 ou plus.</p></section>'; }
  if(P.L.length){ h+='<section class="card stack"><h3>Où tu perds tes points</h3>'; h+='<p class="small">'+(P.top<P.L.length?"<b>"+P.top+" type"+(P.top>1?"s":"")+"</b> sur "+P.L.length+" représentent 80 % de tes points perdus. Commence par eux.":"Tes points perdus sont encore dispersés : continue les tests pour faire apparaître les priorités.")+'</p>';
    h+=P.L.slice(0,12).map((t,i)=>{ const ty=TYPES[t.k]||TYPES["x-autre"]; return '<div class="par"><span><b>'+esc(ty.n)+'</b> <span class="tiny muted">'+esc(ST_SHORT[ty.st]||"")+(i<P.top?' · <span class="badge ko">prioritaire</span>':"")+'</span></span><span class="mono small">'+t.lost+" ratée"+(t.lost>1?"s":"")+(t.slow?" · "+t.slow+" lente"+(t.slow>1?"s":""):"")+'</span><div class="bar r"><i style="width:'+Math.round(100*(t.lost+0.5*t.slow)/(P.L[0].lost+0.5*P.L[0].slow))+'%"></i></div>'+(i<P.top?'<span class="tiny" style="grid-column:1/-1"><b>À revoir :</b> '+esc(ty.r)+' · <button type="button" class="lnk" data-act="mopen" data-k="'+t.k+'">méthode du type</button>'+(MTM.st[ty.st]?" · "+mtmA(MTM.st[ty.st],"cours "+(ST_SHORT[ty.st]||""),"lnk"):"")+"</span>":"")+"</div>"; }).join("");
    h+='<p class="tiny muted">Une question juste mais en plus de 55 s compte pour une demi-perte : elle te coûte du temps ailleurs.</p></section>'; }
  const tr=S.meta.tr||{}, tk=Object.keys(tr).filter(k=>TYPES[k]&&tr[k].n>=3).sort((a,b)=>tr[a].okT/tr[a].n-tr[b].okT/tr[b].n);
  if(tk.length) h+='<section class="card stack"><h3>Réussite en moins de 55 s</h3><table class="tbl"><tbody>'+tk.map(k=>'<tr><td>'+esc(TYPES[k].n)+'</td><td class="mono">'+Math.round(100*tr[k].okT/tr[k].n)+' %</td><td class="mono muted">'+fmt(tr[k].ms/tr[k].n/1000,0)+" s moy.</td></tr>").join("")+"</tbody></table></section>";
  h+='<h2 class="sec">Réglages</h2><section class="card stack"><h3>Mon objectif</h3><div class="chips" role="group" aria-label="Objectif">'+[500,550,600].map(g=>'<button type="button" class="chip" data-act="goal" data-v="'+g+'" aria-pressed="'+(GOAL()===g)+'">'+g+'</button>').join("")+'</div><p class="tiny muted">500 = 75 bonnes réponses sur 90, 550 = 83, 600 = 90 (aucune erreur). 600 est presque hors d’atteinte pour tout le monde : sers-t’en comme direction, pas comme seuil de réussite.</p></section>'
  +'<section class="card stack"><h3>Apparence</h3><div class="chips" role="group" aria-label="Thème">'+["light","dark","auto"].map(t=>'<button type="button" class="chip" data-act="theme" data-v="'+t+'" aria-pressed="'+(themePref()===t)+'">'+TH_N[t]+"</button>").join("")+'</div><p class="tiny muted">Auto suit le réglage clair ou sombre de ton téléphone.</p><h3 style="margin-top:10px">Corrections</h3><div class="chips" role="group" aria-label="Affichage des corrections">'+[["pas","Pas à pas"],["tout","Tout d’un coup"]].map(x=>'<button type="button" class="chip" data-act="stepm" data-v="'+x[0]+'" aria-pressed="'+(stepPref()===x[0])+'">'+x[1]+"</button>").join("")+'</div><p class="tiny muted">Après 2 erreurs d’affilée ou une question déjà ratée, la correction passe toujours en pas à pas.</p></section>';
  h+='<div class="row"><button type="button" class="link danger" data-act="wipe">'+(VIEW.wipe?"Appuie encore pour tout effacer":"Effacer toutes mes données")+"</button></div></div>";
  APP().innerHTML=h;
}

/* ================= Événements ================= */
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]"); if(g){ VIEW.res=null; go(g.dataset.go); return; }
  const b=e.target.closest("[data-act]"); if(!b) return; const a=b.dataset.act;
  if(a!=="wipe") VIEW.wipe=false;
  switch(a){
  case "start": { const bl=BL.find(x=>x.id===b.dataset.id); if(RUNSAVED()&&!confirmInline(b)) return; startRun("m",bl.id,bl.t); return; }
  case "xstart": { const nm=($("#xname")&&$("#xname").value.trim())||("Test de livre du "+new Date().toLocaleDateString("fr-FR")); if(RUNSAVED()&&!confirmInline(b)) return; startRun("x",null,nm); return; }
  case "xres": { const r=RES.find(x=>x.id===b.dataset.id); if(RUNSAVED()&&!confirmInline(b)) return; startRun("x",null,r.n,{res:r.id}); return; }
  case "theme": setTheme(b.dataset.v); return;
  case "tsel": VIEW.tsel=b.dataset.id; VIEW.msub=null; pageBlancs(); window.scrollTo({top:0,behavior:"smooth"}); return;
  case "msub": VIEW.msub=VIEW.msub===b.dataset.id?null:b.dataset.id; pageBlancs(); return;
  case "msubgo": { const bl=BL.find(x=>x.id===b.dataset.id), st=+b.dataset.st; if(RUNSAVED()&&!confirmInline(b)) return; startRun("m",bl.id,bl.t+" · "+ST_SHORT[st],{only:st}); return; }
  case "xsub": VIEW.xsub=VIEW.xsub===b.dataset.id?null:b.dataset.id; pageBlancs(); return;
  case "xsubgo": { const r=RES.find(x=>x.id===b.dataset.id), st=+b.dataset.st; if(RUNSAVED()&&!confirmInline(b)) return; startRun("x",null,r.n+" · "+ST_SHORT[st],{res:r.id,only:st}); return; }
  case "resume": { try{ RUN=JSON.parse(localStorage.getItem(RKEY)); }catch(_){ RUN=null; } if(!RUN) return; if(RUN.phase==="key") { openEx(); keyRender(); } else if(RUN.phase==="classify"){ openEx(); keyClassify(); } else openEx(); return; }
  case "exquit": { saveRun(); RUN=null; closeEx(); toast("Test mis de côté : reprends-le depuis l’onglet Tests."); render(); return; }
  case "stgo": RUN.phase="q"; RUN.cur=0; saveRun(); openEx.last=Date.now(); exRender(); return;
  case "qgo": RUN.cur=+b.dataset.i; RUN.conf=0; exRender(); return;
  case "qprev": if(RUN.cur>0){ RUN.cur--; RUN.conf=0; exRender(); } return;
  case "qnext": if(RUN.cur<14){ RUN.cur++; RUN.conf=0; exRender(); } return;
  case "pick": { const i=+b.dataset.i, st=RUN.st; RUN.ans[st][RUN.cur]=RUN.ans[st][RUN.cur]===i?null:i; saveRun();
    if(RUN.ans[st][RUN.cur]!==null){ const nx=RUN.ans[st].findIndex((x,j)=>j>RUN.cur&&x===null); if(st!==1&&nx>=0){ RUN.cur=nx; } } exRender(); return; }
  case "flag": RUN.flag[RUN.st][RUN.cur]=!RUN.flag[RUN.st][RUN.cur]; saveRun(); exRender(); return;
  case "stend": if(!RUN.conf&&RUN.left>5){ RUN.conf=1; RUN.kind==="x"?exRenderSheet():exRender(); return; } nextSt(false); return;
  case "spick": { const i=+b.dataset.i, j=+b.dataset.j, st=RUN.st; const now=Date.now(); RUN.sheetT=RUN.sheetT||{}; const key=st; const last=RUN.sheetT[key]||RUN.stStart||now;
    if(RUN.ans[st][i]===null){ RUN.ms[st][i]=Math.max(0,(1200-RUN.left)*1000-(RUN.sheetT["e"+st]||0)); RUN.sheetT["e"+st]=(1200-RUN.left)*1000; }
    RUN.ans[st][i]=RUN.ans[st][i]===j?null:j; saveRun(); exRenderSheet(); return; }
  case "sflag": RUN.flag[RUN.st][+b.dataset.i]=!RUN.flag[RUN.st][+b.dataset.i]; saveRun(); exRenderSheet(); return;
  case "keyok": RUN.phase="classify"; keyClassify(); return;
  case "xsave": xSave(); return;
  case "res": VIEW.res=b.dataset.id; VIEW.added=0; VIEW.open=null; if(location.hash!=="#score") location.hash="score"; else render(); return;
  case "resclose": VIEW.res=null; render(); return;
  case "dopen": VIEW.open=VIEW.open===b.dataset.q?null:b.dataset.q; render(); return;
  case "review": startReview(+b.dataset.n||0); return;
  case "revclose": closeRev(); return;
  case "rpick": { REV.ans=+b.dataset.i; const e=S.err[REV.L[REV.i]], q=e&&e.q?Q[e.q]:null, gq=q||(e&&e.g?e.g:null);
    if(gq){ const ok=REV.ans===gq.a; streakUpd(ok); REV.ctx={streak:REV.streak,broke:REV.broke,rec:ok?null:recCtx(e,REV.ans,gq.a)}; }
    revRender(); return; }
  case "unpause": REV.pause=false; clearInterval(pauseRun.iv); if(REV.drill) drillRender(); else revRender(); return;
  case "dstep": case "dall": case "dre": stepDo(b,a); return;
  case "tech": { const blk=b.closest(".bx"), slot=blk&&blk.querySelector(".tslot"); if(!slot) return; const id=b.dataset.t, same=slot.dataset.t===id; blk.querySelectorAll(".tchip").forEach(x=>x.setAttribute("aria-expanded","false")); if(same){ slot.innerHTML=""; slot.dataset.t=""; } else { slot.innerHTML=techCard(id); slot.dataset.t=id; b.setAttribute("aria-expanded","true"); } return; }
  case "mmgo": clearInterval(pauseRun.iv); startMM(b.dataset.t); return;
  case "formu": VIEW.formu=!VIEW.formu; pageRevision(); return;
  case "rst": VIEW.rst=+b.dataset.st; pageRevision(); window.scrollTo(0,0); return;
  case "mopen2": METH.st=+b.dataset.st; METH.open=null; if(window.AUTO) AUTO.go("meth"); return;
  case "pst2": if(typeof PATST!=="undefined"){ PATST=+b.dataset.st; PATOPEN=null; } if(window.AUTO) AUTO.go("types"); return;
  case "mini": { const sts=String(b.dataset.st).split("").map(Number), keys=[].concat(...sts.map(genOf)); if(!keys.length) return; const items=[]; let guard=0;
    while(items.length<15&&guard<400){ guard++; const gs=sts.map(genOf).filter(g=>g.length), gk=gs[items.length%gs.length], k=gk[Math.floor(Math.random()*gk.length)]; try{ items.push(Object.assign({k:GEN[k].k,gk:k},GEN[k].f())); }catch(_){} }
    startDrill(shuffle(items),"Mini-test · "+(sts.length>1?"mélangé":ST_SHORT[sts[0]])); return; }
  case "copen": { openCours(+b.dataset.st); const sc=b.dataset.sec; if(sc!=null){ CRS.open=+sc; crMark(CRS.st,CRS.open); coursRender(); crGo(+sc); } return; }
  case "mst": METH.st=+b.dataset.st; METH.open=null; methRender(); return;
  case "mtype": { const k=b.dataset.k; METH.open=METH.open===k?null:k; methRender(); if(METH.open){ const el=$("#mt-"+k); if(el) el.scrollIntoView({block:"start",behavior:(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)?"auto":"smooth"}); } return; }
  case "mopen": methOpen(b.dataset.k); return;
  case "mtrain": { const L=shuffle(mSeen(b.dataset.k)).slice(0,12); if(!L.length){ toast("Pas encore de questions vues de ce type."); return; } startDrill(L.map(q=>({q,k:q.k})),TYPES[b.dataset.k].n); return; }
  case "cst": CRS={st:+b.dataset.st,open:0}; crMark(CRS.st,0); coursRender(); $("#ex").scrollTop=0; return;
  case "csec": { const i=+b.dataset.i; CRS.open=CRS.open===i?-1:i; crMark(CRS.st,CRS.open); coursRender(); if(CRS.open>=0) crGo(i); return; }
  case "cnext": CRS.open++; crMark(CRS.st,CRS.open); coursRender(); crGo(CRS.open); return;
  case "cover": VIEW.cover=!VIEW.cover; pageRevision(); return;
  case "xpre": { const el=$("#xname"); if(el){ el.value="Bible TAGE MAGE 2025 · Test blanc "+b.dataset.n; } b.parentNode.querySelectorAll(".chip").forEach(x=>{ x.classList.toggle("sel",x===b); x.setAttribute("aria-pressed",x===b?"true":"false"); }); return; }
  case "tdemo": VIEW.tdemo=VIEW.tdemo===b.dataset.t?null:b.dataset.t; pageRevision(); { const r=$('[data-act="tdemo"][data-t="'+b.dataset.t+'"]'); if(r) r.focus({preventScroll:true}); } return;
  case "goal": S.meta.goal=+b.dataset.v; touchMeta(); pageScore(); return;
  case "stepm": try{ localStorage.setItem("tmstep",b.dataset.v); }catch(_){} pageScore(); toast(b.dataset.v==="pas"?"Corrections en pas à pas.":"Corrections affichées d’un coup."); return;
  case "rnext": revGrade(b.dataset.ok==="1"); return;
  case "rcause": { const e=S.err[REV.L[REV.i]]; if(e){ e.cause=b.dataset.v; e.u=Date.now(); save(["e_"+e.k]); } revRender(); return; }
  case "eg": { VIEW.eg=VIEW.eg===b.dataset.k?null:b.dataset.k; const y=window.scrollY; pageErreurs(); window.scrollTo(0,y); return; }
  case "ef": VIEW.ef=+b.dataset.v; pageErreurs(); return;
  case "eopen": VIEW.eopen=VIEW.eopen===b.dataset.q?null:b.dataset.q; pageErreurs(); return;
  case "gen": { const G=GEN[b.dataset.k]; const items=[]; for(let i=0;i<10;i++){ try{ items.push(Object.assign({k:G.k,gk:b.dataset.k},G.f())); }catch(_){ i--; } } startDrill(items,G.n); return; }
  case "a3d": startDrill(A3.map(q=>({q,k:q.k})),"Atelier 3D"); return;
  case "insc": S.meta.insc=Date.now(); touchMeta(); render(); toast("Noté. Bonne préparation !"); return;
  case "gck": { const k=b.dataset.k; S.meta.gck=S.meta.gck||{}; S.meta.gck[k]=!S.meta.gck[k]; touchMeta(); b.setAttribute("aria-pressed",String(!!S.meta.gck[k])); b.closest(".gitem").classList.toggle("done",!!S.meta.gck[k]); return; }
  case "calfull": { VIEW.calfull=!VIEW.calfull; const c=$("#calcard"); if(c) c.innerHTML=calCard(); return; }
  case "calsel": { CALSEL=+b.dataset.t; const c=$("#calcard"); if(c) c.innerHTML=calCard(); else go("calendrier"); return; }
  case "calck": { const t=+b.dataset.t, k=b.dataset.k, key=dKey(t); S.meta.cal=S.meta.cal||{}; const c=S.meta.cal[key]=S.meta.cal[key]||{}; c[k]=!c[k]; if(!c[k]) delete c[k]; touchMeta(); CALSEL=t; const cc=$("#calcard"); if(cc) cc.innerHTML=calCard(); return; }
  case "mix": { const sts=String(b.dataset.st||"0").split("").map(Number).filter(Boolean), st=sts.length===1?sts[0]:0, seen=new Set(firstAtts("m").map(x=>x.bid)); let L=Object.values(Q).filter(q=>seen.has(q.bid)&&q.st!==1&&(!sts.length||sts.includes(q.st))); L=shuffle(L).slice(0,12); if(!L.length){ toast("Pas encore de questions vues ici."); return; } startDrill(L.map(q=>({q,k:q.k})),st?ST_SHORT[st]:sts.length?"Série entrelacée":"Tout mélangé"); return; }
  case "dpick": { if(REV.ans!==null) return; REV.ans=+b.dataset.i; const it=REV.items[REV.i]; const q=it.q&&it.q.id?it.q:it; const ok=REV.ans===q.a, okT=ok&&REV.ms<=LIMQ(); if(okT) REV.ok++; if(!it.rx) trAdd(it.k,ok,okT,REV.ms);
    const ekey=it.q&&it.q.id?q.id:"g-"+hashStr(q.q+"|"+q.c.join("|")).toString(36); streakUpd(ok); REV.ctx={streak:REV.streak,broke:REV.broke,rec:ok?null:recCtx(S.err[ekey],REV.ans,q.a)};
    if(!okT&&!it.rx){ const kind=ok?"lent":"faux", ms=Math.round(REV.ms); /* le Réflexe ne remplit pas le cahier d’erreurs */
      if(it.q&&it.q.id){ const src=q.bid==="A3D"?"Atelier 3D":((BL.find(x=>x.id===q.bid)||{}).t||REV.title); save([errAdd({k:q.id,q:q.id,src,st:q.st,type:q.k,kind,ch:REV.ans,ms})]); }
      else { const key="g-"+hashStr(q.q+"|"+q.c.join("|")).toString(36), t=TYPES[it.k]||{st:0}; save([errAdd({k:key,g:{q:q.q,c:q.c,a:q.a,m:q.m,k:it.k,sc:q.sc||null,cube:q.cube||null,stack:q.stack||null,gk:it.gk||null},src:REV.title,st:t.st,type:it.k,kind,ch:REV.ans,ms})]); }
      REV.added=(REV.added||0)+1; }
    drillRender(); return; }
  case "dnext": REV.i++; REV.ans=null; REV.ms=0; openRev.last=Date.now(); drillRender(); return;
  case "wipe": if(!VIEW.wipe){ VIEW.wipe=true; pageScore(); return; } { const docs=[]; Object.keys(S.att).forEach(k=>{ S.att[k]={del:true,u:Date.now()}; docs.push("a_"+k); }); Object.keys(S.err).forEach(k=>{ S.err[k]={del:true,u:Date.now()}; docs.push("e_"+k); }); S.meta={tr:{},u:Date.now()}; docs.push("meta"); save(docs); VIEW.wipe=false; toast("Données effacées."); render(); } return;
  }
});
function confirmInline(btn){ if(btn.dataset.c==="1") return true; btn.dataset.c="1"; btn.textContent="Un test est en cours : appuie encore pour l’abandonner"; return false; }
document.addEventListener("input",e=>{
  const k=e.target.dataset&&e.target.dataset.key; if(k&&RUN){ RUN.key[k]=e.target.value.toUpperCase().replace(/[^A-E]/g,"").slice(0,15); saveRun(); const pos=e.target.selectionStart; keyRender(); const ni=$('[data-key="'+k+'"]'); if(ni){ ni.focus(); try{ ni.setSelectionRange(ni.value.length,ni.value.length); }catch(_){} } }
});
document.addEventListener("keydown",e=>{
  if(REV&&REV.ans!==null&&!$("#ex").hidden&&!(e.target.matches&&e.target.matches("input,select,textarea"))&&(e.key==="ArrowRight"||e.key===" ")){ const nb=$('#ex .deb.pas [data-act="dstep"]'); if(nb){ e.preventDefault(); nb.click(); return; } }
  if(!RUN||RUN.phase!=="q"||RUN.kind!=="m"||$("#ex").hidden) return;
  if(e.target.matches&&e.target.matches("input,select,textarea")) return;
  const i="abcde".indexOf(e.key.toLowerCase()); if(i>=0){ const btn=$('.ch[data-i="'+i+'"]'); if(btn) btn.click(); }
  if(e.key==="ArrowRight"&&RUN.cur<14){ RUN.cur++; exRender(); } if(e.key==="ArrowLeft"&&RUN.cur>0){ RUN.cur--; exRender(); }
});
if(RUNSAVED()) setTimeout(()=>toast("Un test est en cours : reprends-le depuis l’onglet Tests."),600);
render();
window.TMC={S,Q,BL,estimate,pareto,startRun,SLOTS,get RUN(){ return RUN; }};
