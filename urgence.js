/* ================= Mode urgence : compte à rebours, retard, série, écart au 500 ================= */
(function(){
const EXAM_T=()=>EXAM+13.25*3600e3; /* jeudi 4 mars, 13 h 15 */
function cdParts(){ let ms=Math.max(0,EXAM_T()-Date.now()); const d=Math.floor(ms/DAY); ms-=d*DAY; const h=Math.floor(ms/36e5); ms-=h*36e5; const m=Math.floor(ms/6e4); ms-=m*6e4; return [d,h,m,Math.floor(ms/1e3)]; }
function cdHtml(){ const p=cdParts(), L=["jours","h","min","s"]; return p.map((v,i)=>'<div><b>'+(i?String(v).padStart(2,"0"):v)+'</b><span>'+L[i]+'</span></div>').join(""); }
const dayDone=t=>dayState(t).ok; /* le minimum suffit pour garder la série */
function stats(){
  const T=today(); let debt=0, debtMin=0;
  for(let t=Math.max(PROF0,addD(T,-7)); t<T; t=addD(t,1)) { const D=dayState(t); if(D.n&&!D.ok){ debt++; debtMin+=D.L.filter(it=>!itemDone(it,t)).slice(0,D.min-D.d).reduce((a,i)=>a+i.min,0); } }
  let streak=0, t=addD(T,-1); if(dayDone(T)) streak=1;
  while(t>=CAL0&&dayDone(t)){ streak++; t=addD(t,-1); }
  const rec=Math.max(streak,(S.meta.urgRec||0)); if(rec>(S.meta.urgRec||0)){ S.meta.urgRec=rec; try{ touchMeta(); }catch(e){} }
  let left=0, days=0, tests=0; for(let u=Math.max(T,CAL0); u<EXAM; u=addD(u,1)){ const P=dayPlan(u); if(P.items.length) days++; P.items.forEach(it=>{ left+=it.min; if(it.k==="test"&&!itemDone(it,u)) tests++; }); }
  const P=dayPlan(Math.max(T,CAL0)), nd=P.items.filter(it=>itemDone(it,Math.max(T,CAL0))).length;
  return {debt,debtMin,streak,rec,left,days,tests,P,nd,started:T>=CAL0};
}
function lvl(x){ if(!x.started) return ["go","Départ demain"]; if(x.debt===0) return ["ok","À jour"]; if(x.debt<=3) return ["wa","Tu glisses"]; return ["ko","Zone rouge"]; }
function punch(x,E){
  if(!x.started) return "Demain, c’est le jour 1. Le programme est prêt : il n’y a plus qu’à suivre la case du jour.";
  if(x.debt>3) return x.debt+" jours sous le minimum cette semaine. On ne rattrape rien : fais le premier bloc du jour, maintenant. Dix minutes suffisent pour repartir.";
  if(x.debt>0) return x.debt+" jour"+(x.debt>1?"s":"")+" sous le minimum cette semaine. Pas besoin de rattraper : finis le minimum d’aujourd’hui et ta série repart.";
  if(x.nd<x.P.items.length) return x.streak?"Série de "+x.streak+" jour"+(x.streak>1?"s":"")+". Il te reste "+(x.P.items.length-x.nd)+" tâche"+(x.P.items.length-x.nd>1?"s":"")+" aujourd’hui pour la prolonger.":"Le minimum aujourd’hui, et ta série démarre.";
  return "Journée faite. Va dormir à l’heure : c’est pendant le sommeil que ta mémoire range ce que tu as travaillé.";
}
window.urgLine=function(){
  const x=stats(), L=lvl(x), n=x.P.items.length;
  const m=x.debt>3?x.debt+" jours sous le minimum. Un bloc de 10 min et tu repars.":x.debt?x.debt+" jour"+(x.debt>1?"s":"")+" sous le minimum : un bloc et tu repars.":x.nd>=n&&n?"Journée faite. Dors à l’heure : ta mémoire range la nuit.":x.streak?"Série de "+x.streak+" jour"+(x.streak>1?"s":"")+". Une séance la prolonge.":"Une séance aujourd’hui et ta série démarre.";
  return '<button type="button" class="uln u-'+L[0]+'" data-go="calendrier"><b>'+L[1]+'</b><span>'+m+'</span>'+uic("go")+'</button>'; };
window.urgCard=function(){
  const x=stats(), L=lvl(x), E=estimate();
  const wk=Math.max(1,(EXAM-today())/(7*DAY));
  const gap=E?Math.max(0,GOAL()-E.score):null;
  let h='<section class="card stack urg u-'+L[0]+'"><div class="row" style="justify-content:space-between;align-items:center"><h3>Compte à rebours</h3><span class="ulvl">'+L[1]+'</span></div>'
   +'<div class="ucd" id="ucd" aria-label="Temps restant avant le TAGE MAGE">'+cdHtml()+'</div>'
   +'<p class="tiny muted" style="margin:-4px 0 0;text-align:center">avant le TAGE MAGE du '+EXAM_FR+', 13 h 15</p>'
   +'<p class="upunch">'+esc(punch(x,E))+'</p>';
  h+='<div class="ugrid">'
   +'<div><b>'+x.streak+'<small> j</small></b><span>série en cours · record '+x.rec+'</span></div>'
   +'<div><b>'+x.debt+'</b><span>jour'+(x.debt>1?"s":"")+' sous le minimum (7 j)</span></div>'
   +'<div><b>'+Math.round(x.left/60)+'<small> h</small></b><span>de travail prévu sur '+x.days+' jours</span></div>'
   +'<div><b>'+(gap===null?"–":gap?"+"+gap:"✓")+'</b><span>'+(gap===null?"fais un test pour mesurer ton écart à "+GOAL():gap?"points pour "+GOAL()+" · ≈ +"+Math.ceil(gap/wk)+" par semaine":"tu es à ton objectif, garde-le")+'</span></div></div>'
   +'<p class="tiny muted" style="margin:0">Le score estimé est une approximation tirée de tes tests. Le retard ne se rattrape pas en nuit blanche : mieux vaut une séance courte chaque jour.</p></section>';
  return h;
};
setInterval(()=>{ const el=document.getElementById("ucd"); if(el) el.innerHTML=cdHtml(); },1000);
})();
