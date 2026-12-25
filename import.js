/* ================= Mes PDF : la personne importe ses propres PDF de tests, vérifie les questions, puis les révise =================
   Le PDF est lu dans le navigateur (pdf.js, fichiers lib/). Les questions vont dans S.pdf (données privées de la personne), jamais dans les fichiers de l'appli. */
(function(){
const NM=["?","Compréhension","Calcul","Raisonnement","Conditions minimales","Expression","Logique"], L5="ABCDE";
for(let s=1;s<=6;s++) TYPES["pdf"+s]={st:s,n:"Question importée (PDF)",mm:true}; /* mm : hors des listes de types et du suivi */

/* ---------- 1. Lire le PDF en lignes de texte ---------- */
let LIB=null;
function lib(){ return LIB||(LIB=new Promise((ok,ko)=>{ if(window.pdfjsLib) return ok(window.pdfjsLib); const s=document.createElement("script"); s.src="lib/pdf.min.js";
  s.onload=()=>{ pdfjsLib.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js"; ok(pdfjsLib); }; s.onerror=()=>{ LIB=null; ko(new Error("lecteur PDF introuvable")); }; document.head.appendChild(s); })); }
async function readLines(buf,onPage){
  const P=await lib(), doc=await P.getDocument({data:buf}).promise, out=[];
  for(let p=1;p<=doc.numPages;p++){ onPage&&onPage(p,doc.numPages);
    const tc=await (await doc.getPage(p)).getTextContent(), rows=[];
    tc.items.forEach(it=>{ if(!it.str||!it.str.trim()) return; const y=it.transform[5], x=it.transform[4]; let r=rows.find(r=>Math.abs(r.y-y)<3); if(!r) rows.push(r={y,it:[]}); r.it.push({x,s:it.str}); });
    rows.sort((a,b)=>b.y-a.y).forEach(r=>out.push(r.it.sort((a,b)=>a.x-b.x).map(i=>i.s).join(" ").replace(/\s+/g," ").trim()));
  }
  return out;
}

/* ---------- 2. Découper en questions (heuristique : on vérifie ensuite à l'écran) ---------- */
const HEAD=/^(?:sous[- ]?test\s*(?:n°\s*)?\d*\s*[:.–-]?\s*)?(?:\d\s*[.)–-]\s*)?(compr[ée]hension(?: de textes?)?|calcul|raisonnement(?:\s*(?:et|&)\s*argumentation)?|conditions?\s+minimales?|expression|logique)\b/i;
const KEY=/^(corrig[ée]s?|correction|r[ée]ponses|grille (?:de |des )?r[ée]ponses|solutions?|bonnes r[ée]ponses)(?=$|[\s:.,;–-])/i; /* pas de \b : il ne marche pas après « é » */
const NOISE=/^(page\s*)?\d+\s*(\/\s*\d+)?$|www\.|©|https?:/i;
const stOf=h=>/compr/i.test(h)?1:/calcul/i.test(h)?2:/raison/i.test(h)?3:/condition/i.test(h)?4:/expression/i.test(h)?5:6;
function parse(lines){
  const Qs=[], tx=[], keys={}, expl={}, kv={}, ev={}; let st=0, mode="q", cur=null, last=0, opt=-1, txt=null, sawHead=false, ek=null, kn=0, vst=1, nk=0;
  const push=()=>{ if(cur) Qs.push(cur); cur=null; opt=-1; };
  for(const raw of lines){ const l=raw.trim(); if(!l||NOISE.test(l)) continue;
    if(l.length<60&&KEY.test(l)&&(Qs.length||cur)){ push(); mode="key"; /* avant toute question : c’est une feuille de réponses vide, pas le corrigé */ ek=null; st=0; kn=0; vst=1; nk=0; continue; }
    const h=l.length<60&&l.match(HEAD); if(h&&!/^\(?[A-E][).]/.test(l)){ push(); st=stOf(h[1]); if(mode==="q") sawHead=true; last=0; ek=null; txt=null; continue; }
    if(mode==="key"){ if(/\bA\s+B\s+C\s+D\s+E\b/.test(l)) continue; /* ligne de grille vide */ const pairs=[...l.matchAll(/(?:^|\s)(\d{1,2})\s*[.):–-]?\s*\(?([A-E])\)?(?=$|[\s,;.])/g)];
      if(pairs.length){ pairs.forEach(m=>{ const n=+m[1]; if(!st&&n<=kn&&n<=15) vst++; kn=n; nk++; (keys[st]||(keys[st]={}))[n]=L5.indexOf(m[2]); if(!st) (kv[vst]||(kv[vst]={}))[n]=L5.indexOf(m[2]); ek={st,n,v:vst}; });
        const rest=pairs.length===1?l.slice(pairs[0].index+pairs[0][0].length).trim():""; if(rest.length>3&&ek){ (expl[ek.st]||(expl[ek.st]={}))[ek.n]=rest; if(!ek.st) (ev[ek.v]||(ev[ek.v]={}))[ek.n]=rest; } else if(pairs.length>1) ek=null; continue; }
      if(ek){ const e=expl[ek.st]||(expl[ek.st]={}); e[ek.n]=((e[ek.n]||"")+" "+l).trim(); if(!ek.st){ const f=ev[ek.v]||(ev[ek.v]={}); f[ek.n]=e[ek.n]; } } continue; }
    if(/^texte\s*\d*\b/i.test(l)&&(st===1||!sawHead)){ push(); txt=tx.length; tx.push(l); continue; }
    const qm=l.match(/^(?:Q(?:uestion)?\s*)?(\d{1,2})\s*[.)–:-]\s*(.*)$/)||l.match(/^(?:Q(?:uestion)?\s*)?(\d{1,2})$/);
    if(qm&&(+qm[1]===last+1||(+qm[1]===1&&last>1))){ push(); last=+qm[1]; cur={st,n:last,q:(qm[2]||"").trim(),c:["","","","",""],a:-1,m:"",ti:st===1||!sawHead?txt:null}; continue; }
    if(cur){ const multi=[...l.matchAll(/(?:^|\s)\(?([A-E])\s*[).:]\s+/g)];
      if(multi.length>=2&&L5.indexOf(multi[0][1])===opt+1){ multi.forEach((m,i)=>{ const j=L5.indexOf(m[1]), end=i+1<multi.length?multi[i+1].index:l.length; cur.c[j]=l.slice(m.index+m[0].length,end).trim(); opt=j; }); continue; }
      const om=l.match(/^\(?([A-E])\s*[).:–-]\s*(.*)$/); if(om&&L5.indexOf(om[1])===opt+1){ opt=L5.indexOf(om[1]); cur.c[opt]=om[2].trim(); continue; }
      if(opt<0) cur.q=(cur.q+" "+l).trim(); else cur.c[opt]=(cur.c[opt]+" "+l).trim(); continue; }
    if(txt!==null) tx[txt]+="\n"+l; }
  push();
  /* Pas de titres de sous-tests mais une numérotation de 1 à 90 : 15 questions par sous-test, dans l'ordre officiel. */
  let n=0; Qs.forEach(q=>{ if(!sawHead||!q.st){ n++; if(!q.st){ q.st=Math.min(6,Math.ceil(n/15)); } } });
  if(!sawHead) Qs.forEach((q,i)=>{ const g=Qs.slice(0,i+1).filter(x=>x.st===q.st).length; q.n=g; });
  const glob=keys[0]&&Object.keys(keys[0]).some(n=>+n>15); /* corrigé numéroté de 1 à 90 */
  const kOf=(o,v,q)=>o[q.st]&&o[q.st][q.n]!=null?o[q.st][q.n]:glob?(o[0]||{})[(q.st-1)*15+q.n]:(v[q.st]||{})[q.n];
  Qs.forEach(q=>{ const a=kOf(keys,kv,q); if(a!==undefined&&a>=0) q.a=a; const m=kOf(expl,ev,q); if(m) q.m=m;
    if(q.st===4&&q.c.every(x=>!x)) q.c=CM_CH.slice(); q.keep=true; });
  return {tx,q:Qs};
}
const ok=q=>q.q.length>=5&&q.c.every(x=>x&&x.trim())&&q.a>=0;

/* ---------- 3. Page ---------- */
let DR=null, MSG="", DEL=null, OPENST=0; /* DR : brouillon en cours de vérification */
try{ const d=localStorage.getItem("tmpdfdraft"); if(d) DR=JSON.parse(d); }catch(e){}
const keepDraft=()=>{ try{ DR?localStorage.setItem("tmpdfdraft",JSON.stringify(DR)):localStorage.removeItem("tmpdfdraft"); }catch(e){} };
const sets=()=>Object.keys(S.pdf).filter(k=>!S.pdf[k].del).map(k=>Object.assign({id:k},S.pdf[k])).sort((a,b)=>(b.d||0)-(a.d||0));
window.pageImport=function(){
  let h='<section class="card stack"><h3 style="margin:0">Mes PDF</h3><p class="small" style="margin:0">Charge un test en PDF que tu as téléchargé (Happr, Ecricome, IPESUP…). L’appli lit les questions, tu les vérifies, puis tu les révises ici avec le chrono et le cahier d’erreurs.</p>'
   +'<p class="tiny muted" style="margin:0">Le PDF est lu sur ton appareil. Les questions sont enregistrées dans tes données privées : personne d’autre ne les voit. Les questions avec des dessins (dominos, cartes, figures) sortent mal : vérifie-les ou décoche-les.</p>'
   +'<label class="small" for="pdfin"><b>Choisir un PDF</b></label><input id="pdfin" type="file" accept="application/pdf" class="inp">'
   +(MSG?'<p class="small" role="status" style="margin:0">'+esc(MSG)+'</p>':'')+'</section>';
  if(DR) h+=reviewHtml();
  const L=sets();
  if(L.length) h+='<section class="card stack"><h3 style="margin:0">Tes tests importés</h3>'+L.map(s=>{ const by=[1,2,3,4,5,6].map(t=>({t,n:s.q.filter(q=>q.st===t&&q.keep&&ok(q)).length})).filter(x=>x.n);
    return '<div class="stack" style="gap:8px;border-top:1px solid var(--line);padding-top:10px"><div class="row" style="justify-content:space-between;align-items:baseline"><b>'+esc(s.t)+'</b><span class="tiny muted">'+by.reduce((a,x)=>a+x.n,0)+' questions</span></div>'
     +'<div class="row" style="flex-wrap:wrap;gap:6px"><button type="button" class="btn sm pri" data-act="p-go" data-id="'+esc(s.id)+'" data-st="0">Mélangé · 15</button>'+by.map(x=>'<button type="button" class="btn sm" data-act="p-go" data-id="'+esc(s.id)+'" data-st="'+x.t+'">'+NM[x.t]+' · '+x.n+'</button>').join("")+'</div>'
     +'<div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="p-edit" data-id="'+esc(s.id)+'">Modifier</button><button type="button" class="btn sm" data-act="p-del" data-id="'+esc(s.id)+'">'+(DEL===s.id?"Confirmer la suppression":"Supprimer")+'</button></div></div>'; }).join("")+'</section>';
  APP().innerHTML='<div class="stack">'+h+'</div>';
};
function reviewHtml(){
  const n=DR.q.length, good=DR.q.filter(q=>q.keep&&ok(q)).length;
  let h='<section class="card stack"><h3 style="margin:0">Vérifie les questions</h3><label class="small" for="ptitle"><b>Nom du test</b></label><input id="ptitle" class="inp" data-pf="t" value="'+esc(DR.t)+'">'
   +'<p class="small" style="margin:0">'+n+' questions trouvées · <b>'+good+'</b> prêtes. Une question est prête quand elle a un énoncé, 5 réponses et la bonne réponse.</p>'
   +(n?'':'<p class="small" style="margin:0">Aucune question reconnue. Ce PDF est peut-être une image scannée : l’appli ne peut lire que du texte.</p>')
   +'<div class="row" style="flex-wrap:wrap;gap:6px">'+[1,2,3,4,5,6].map(t=>{ const L=DR.q.filter(q=>q.st===t); return L.length?'<button type="button" class="btn sm'+(OPENST===t?" pri":"")+'" data-act="p-st" data-st="'+t+'">'+NM[t]+' · '+L.filter(q=>q.keep&&ok(q)).length+'/'+L.length+'</button>':""; }).join("")+'</div>';
  if(OPENST){ const L=DR.q.map((q,i)=>[q,i]).filter(([q])=>q.st===OPENST);
    h+='<div class="stack" style="gap:6px"><label class="small" for="pkey"><b>Corrigé rapide</b> : colle les lettres dans l’ordre (ex. BDACE…)</label><div class="row"><input id="pkey" class="inp grow" autocomplete="off" placeholder="'+L.length+' lettres"><button type="button" class="btn sm" data-act="p-key">Appliquer</button></div></div>';
    h+=L.map(([q,i])=>'<article class="card stack" style="gap:8px;'+(q.keep&&ok(q)?'':'border-color:var(--warn)')+'"><div class="row" style="justify-content:space-between;align-items:center"><b>Question '+q.n+'</b><label class="small"><input type="checkbox" data-pf="keep" data-i="'+i+'"'+(q.keep?" checked":"")+'> garder</label></div>'
      +(q.ti!=null&&DR.tx[q.ti]?'<details><summary class="small">Texte lié</summary><p class="small" style="white-space:pre-wrap;margin:6px 0 0">'+esc(DR.tx[q.ti])+'</p></details>':'')
      +'<textarea class="rtxt" rows="3" data-pf="q" data-i="'+i+'" aria-label="Énoncé de la question '+q.n+'">'+esc(q.q)+'</textarea>'
      +q.c.map((c,j)=>'<div class="row" style="gap:6px;align-items:center"><button type="button" class="btn sm'+(q.a===j?" pri":"")+'" data-act="p-a" data-i="'+i+'" data-j="'+j+'" aria-label="Bonne réponse : '+L5[j]+'" aria-pressed="'+(q.a===j)+'">'+L5[j]+'</button><input class="inp grow" data-pf="c" data-i="'+i+'" data-j="'+j+'" value="'+esc(c)+'" aria-label="Réponse '+L5[j]+'"></div>').join("")
      +'<textarea class="rtxt" rows="2" data-pf="m" data-i="'+i+'" placeholder="Explication (facultatif)" aria-label="Explication">'+esc(q.m)+'</textarea>'
      +(ok(q)?'':'<p class="tiny" style="margin:0;color:var(--warn)">À compléter : '+[q.q.length<5?"énoncé":"",q.c.some(x=>!x||!x.trim())?"réponses":"",q.a<0?"bonne réponse (touche une lettre)":""].filter(Boolean).join(", ")+'.</p>')+'</article>').join(""); }
  h+='<div class="row"><button type="button" class="btn grow pri" data-act="p-save"'+(good?"":" disabled")+'>Enregistrer '+good+' question'+(good>1?"s":"")+'</button><button type="button" class="btn grow" data-act="p-cancel">Annuler</button></div></section>';
  return h;
}

/* ---------- 4. Événements ---------- */
document.addEventListener("change",async e=>{ if(e.target.id!=="pdfin") return; const f=e.target.files&&e.target.files[0]; if(!f) return;
  if(f.size>40e6){ MSG="Fichier trop lourd (plus de 40 Mo)."; pageImport(); return; }
  MSG="Lecture du PDF…"; pageImport();
  try{ const lines=await readLines(await f.arrayBuffer(),(p,n)=>{ const s=document.querySelector('[role="status"]'); if(s) s.textContent="Lecture de la page "+p+" sur "+n+"…"; });
    const r=parse(lines); DR={id:null,t:f.name.replace(/\.pdf$/i,""),tx:r.tx,q:r.q}; OPENST=(r.q[0]&&r.q[0].st)||0; MSG="Lecture terminée : "+r.q.length+" questions trouvées. Vérifie-les ci-dessous."; }
  catch(err){ console.error(err); MSG="Impossible de lire ce PDF ("+(err&&err.message||"erreur")+")."; }
  keepDraft(); pageImport(); });
document.addEventListener("input",e=>{ const el=e.target.closest("[data-pf]"); if(!el||!DR) return; const k=el.dataset.pf, i=+el.dataset.i;
  if(k==="t") DR.t=el.value; else if(k==="keep") DR.q[i].keep=el.checked; else if(k==="c") DR.q[i].c[+el.dataset.j]=el.value; else DR.q[i][k]=el.value; keepDraft(); });
document.addEventListener("change",e=>{ const el=e.target.closest('[data-pf="keep"]'); if(el&&DR){ DR.q[+el.dataset.i].keep=el.checked; keepDraft(); pageImport(); } });
document.addEventListener("click",e=>{ const b=e.target.closest("[data-act^='p-']"); if(!b) return; const a=b.dataset.act;
  if(a==="p-st"){ OPENST=+b.dataset.st; pageImport(); return; }
  if(a==="p-a"){ DR.q[+b.dataset.i].a=+b.dataset.j; keepDraft(); pageImport(); return; }
  if(a==="p-key"){ const s=(document.getElementById("pkey").value||"").toUpperCase().replace(/[^A-E]/g,""), L=DR.q.filter(q=>q.st===OPENST); L.forEach((q,i)=>{ if(s[i]) q.a=L5.indexOf(s[i]); }); MSG=s.length+" lettres appliquées à "+NM[OPENST]+"."; keepDraft(); pageImport(); return; }
  if(a==="p-cancel"){ DR=null; MSG=""; keepDraft(); pageImport(); return; }
  if(a==="p-save"){ const id=DR.id||("u"+Date.now().toString(36)); S.pdf[id]={t:DR.t||"Test importé",d:Date.now(),u:Date.now(),tx:DR.tx,q:DR.q.filter(q=>q.keep&&ok(q)).map(q=>({st:q.st,n:q.n,q:q.q,c:q.c,a:q.a,m:q.m,ti:q.ti,keep:true}))};
    save(["p_"+id]); MSG="« "+S.pdf[id].t+" » enregistré : "+S.pdf[id].q.length+" questions."; DR=null; keepDraft(); pageImport(); return; }
  if(a==="p-edit"){ const s=S.pdf[b.dataset.id]; DR={id:b.dataset.id,t:s.t,tx:s.tx||[],q:s.q.map(q=>Object.assign({},q,{c:q.c.slice()}))}; OPENST=(DR.q[0]&&DR.q[0].st)||0; keepDraft(); pageImport(); return; }
  if(a==="p-del"){ const id=b.dataset.id; if(DEL!==id){ DEL=id; pageImport(); return; } S.pdf[id]={del:true,u:Date.now()}; save(["p_"+id]); DEL=null; MSG="Test supprimé."; pageImport(); return; }
  if(a==="p-go"){ const s=S.pdf[b.dataset.id], st=+b.dataset.st, L=s.q.filter(q=>q.keep&&ok(q)&&(!st||q.st===st));
    const it=shuffle(L).slice(0,15).map(q=>({k:"pdf"+q.st,q:(q.ti!=null&&s.tx&&s.tx[q.ti]?s.tx[q.ti]+"\n\n":"")+q.q,c:q.c,a:q.a,m:q.m||"Pas d’explication dans le PDF. Revois la question dans ton document."}));
    if(!it.length){ toast("Aucune question prête."); return; } startDrill(it,s.t+(st?" · "+NM[st]:"")); } });
window.PDFI={parse,ok,readLines}; /* exposé pour les tests */
})();
