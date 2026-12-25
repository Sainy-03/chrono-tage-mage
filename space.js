/* ================= Espace 3D : cubes, patrons, empilements, score en relief ================= */
/* Le noyau (géométrie) fonctionne aussi sous Node pour vérifier les questions ; le reste ne tourne que dans le navigateur. */
(function(G){
"use strict";
const SYM={o:"disque",r:"anneau",p:"plus",x:"cible",s:"carré",d:"quatre points"};
function symSVG(c){
  const P='<path d="M43 24h14v19h19v14H57v19H43V57H24V43h19z" fill="currentColor"';
  switch(c){
    case "o": return '<circle cx="50" cy="50" r="22" fill="currentColor"/>';
    case "r": return '<circle cx="50" cy="50" r="19" fill="none" stroke="currentColor" stroke-width="9"/>';
    case "p": return P+"/>";
    case "x": return '<circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="50" cy="50" r="9" fill="currentColor"/>';
    case "s": return '<rect x="32" y="32" width="36" height="36" rx="2" fill="currentColor"/>';
    case "d": return [[33,33],[67,33],[33,67],[67,67]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="currentColor"/>').join("");
  }
  return "";
}
/* Patrons : la 1re case est la face tournée vers toi une fois le cube plié. */
const NETS={
  croix:{c:[[1,1],[1,0],[0,1],[2,1],[3,1],[1,2]]},
  t:{c:[[1,1],[0,0],[1,0],[2,0],[1,2],[1,3]]},
  esc:{c:[[1,1],[0,0],[1,0],[2,1],[2,2],[3,2]]},
  l132:{c:[[1,1],[0,0],[0,1],[2,1],[2,2],[3,2]]},
  dec:{c:[[1,1],[1,0],[0,1],[2,1],[3,1],[3,2]]}
};
const neg=a=>a.map(v=>-v), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function fold(key){
  const C=NETS[key].c, F=C.map(()=>null);
  F[0]={n:[0,0,1],r:[1,0,0],d:[0,-1,0],p:-1,dir:"",dep:0};
  const L=[0];
  while(L.length){ const i=L.shift(), f=F[i];
    C.forEach((c,j)=>{ if(F[j]) return; const dx=c[0]-C[i][0], dy=c[1]-C[i][1]; if(Math.abs(dx)+Math.abs(dy)!==1) return;
      let g;
      if(dx===1) g={n:f.r,r:neg(f.n),d:f.d,dir:"R"};
      else if(dx===-1) g={n:neg(f.r),r:f.n,d:f.d,dir:"L"};
      else if(dy===1) g={n:f.d,r:f.r,d:neg(f.n),dir:"D"};
      else g={n:neg(f.d),r:f.r,d:f.n,dir:"U"};
      g.p=i; g.dep=f.dep+1; F[j]=g; L.push(j); }); }
  return F;
}
function cubeOf(key,syms){ const F=fold(key), m={}; F.forEach((f,i)=>{ m[syms[i]]=f.n; }); return m; }
const validNet=key=>{ const F=fold(key); if(F.some(f=>!f)) return false; const s=new Set(F.map(f=>f.n.join())); return s.size===6; };
const okView=(cube,t,f,r)=>!!(cube[t]&&cube[f]&&cube[r])&&eq(cross(cube[r],cube[t]),cube[f]);
const oppOf=(cube,s)=>Object.keys(cube).find(k=>eq(cube[k],neg(cube[s])));
/* Empilements : lignes du fond vers l'avant, colonnes de gauche à droite */
function parseStack(s){ return s.split("/").map(r=>r.split(",").map(Number)); }
function stackInfo(s){ const H=parseStack(s); let tot=0, hidden=0; const lay=[];
  const has=(x,y,z)=>z>=0&&z<H.length&&x>=0&&x<H[z].length&&y<H[z][x];
  H.forEach((row,z)=>row.forEach((h,x)=>{ tot+=h; for(let y=0;y<h;y++){ lay[y]=(lay[y]||0)+1; if(has(x,y+1,z)&&has(x+1,y,z)&&has(x,y,z+1)) hidden++; } }));
  return {tot,hidden,lay,cols:H.reduce((a,r)=>a+r.filter(h=>h>0).length,0)}; }

/* ---------- Dessins SVG (questions) ---------- */
const P3=(x,y,z,S,ox,oy)=>[ox+(x-z)*0.866*S, oy+(x+z)*0.5*S-y*S];
const pt=p=>p[0].toFixed(1)+","+p[1].toFixed(1);
function faceSVG(O,U,V,fill,sym,cls){
  const A=O,B=[O[0]+U[0],O[1]+U[1]],C=[B[0]+V[0],B[1]+V[1]],D=[O[0]+V[0],O[1]+V[1]];
  return '<polygon class="'+(cls||"")+'" points="'+[A,B,C,D].map(pt).join(" ")+'" fill="'+fill+'" stroke="var(--c3-line)" stroke-width="1.4" stroke-linejoin="round"/>'
   +(sym?'<g transform="matrix('+[U[0]/100,U[1]/100,V[0]/100,V[1]/100,O[0],O[1]].map(v=>(+v).toFixed(3)).join(",")+')" style="color:var(--c3-sym)">'+symSVG(sym)+"</g>":"");
}
function cubeSVG(t,f,r){
  const S=40, ox=37.6, oy=43, p=(x,y,z)=>P3(x,y,z,S,ox,oy), sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  const top=faceSVG(p(0,1,0),sub(p(1,1,0),p(0,1,0)),sub(p(0,1,1),p(0,1,0)),"var(--c3-top)",t);
  const fr=faceSVG(p(0,1,1),sub(p(1,1,1),p(0,1,1)),sub(p(0,0,1),p(0,1,1)),"var(--c3-front)",f);
  const ri=faceSVG(p(1,1,1),sub(p(1,1,0),p(1,1,1)),sub(p(1,0,1),p(1,1,1)),"var(--c3-right)",r);
  return '<svg class="dm c3" width="70" height="80" viewBox="0 0 76 86" role="img" aria-label="Cube : dessus '+SYM[t]+", devant "+SYM[f]+", côté droit "+SYM[r]+'">'+top+fr+ri+"</svg>";
}
function netSVG(key,syms,cell){
  const C=NETS[key].c, s=cell||30, w=Math.max(...C.map(c=>c[0]))+1, h=Math.max(...C.map(c=>c[1]))+1;
  return '<svg class="dm n3" width="'+(w*s+4)+'" height="'+(h*s+4)+'" viewBox="-2 -2 '+(w*s+4)+" "+(h*s+4)+'" role="img" aria-label="Patron de cube">'+C.map((c,i)=>'<rect x="'+c[0]*s+'" y="'+c[1]*s+'" width="'+s+'" height="'+s+'" fill="var(--c3-top)" stroke="var(--c3-line)" stroke-width="1.4"/><g transform="translate('+c[0]*s+","+c[1]*s+") scale("+(s/100)+')" style="color:var(--c3-sym)">'+symSVG(syms[i])+"</g>").join("")+"</svg>";
}
function stackSVG(s,anim){
  const H=parseStack(s), S=20, X=Math.max(...H.map(r=>r.length)), Z=H.length, Y=Math.max(...H.flat());
  const ox=Z*0.866*S+4, oy=Y*S+4, W=(X+Z)*0.866*S+8, Hh=(X+Z)*0.5*S+Y*S+8;
  const cubes=[]; H.forEach((row,z)=>row.forEach((h,x)=>{ for(let y=0;y<h;y++) cubes.push([x,y,z]); }));
  cubes.sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2])||a[1]-b[1]);
  const p=(x,y,z)=>P3(x,y,z,S,ox,oy), sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  const body=cubes.map(([x,y,z])=>{ const q=(a,b,c)=>p(x+a,y+b,z+c);
    return '<g class="'+(anim?"sk":"")+'" style="--y:'+y+";--o:"+(x+z)+'">'+faceSVG(q(0,1,0),sub(q(1,1,0),q(0,1,0)),sub(q(0,1,1),q(0,1,0)),"var(--c3-top)")
      +faceSVG(q(0,1,1),sub(q(1,1,1),q(0,1,1)),sub(q(0,0,1),q(0,1,1)),"var(--c3-front)")
      +faceSVG(q(1,1,1),sub(q(1,1,0),q(1,1,1)),sub(q(1,0,1),q(1,1,1)),"var(--c3-right)")+"</g>"; }).join("");
  return '<svg class="dm s3" width="'+W.toFixed(0)+'" height="'+Hh.toFixed(0)+'" viewBox="0 0 '+W.toFixed(0)+" "+Hh.toFixed(0)+'" role="img" aria-label="Empilement de cubes">'+body+"</svg>";
}
function tok(h){
  return h.replace(/\[K:([orpxsd])([orpxsd])([orpxsd])\]/g,(m,t,f,r)=>cubeSVG(t,f,r))
          .replace(/\[N:([a-z0-9]+):([orpxsd]{6})\]/g,(m,k,s)=>NETS[k]?netSVG(k,s):m)
          .replace(/\[S:([\d,\/]+)\]/g,(m,s)=>stackSVG(s,false))
          .replace(/\[Y:([orpxsd])\]/g,(m,c)=>'<svg class="dm y3" width="22" height="22" viewBox="0 0 100 100" role="img" aria-label="'+SYM[c]+'" style="color:var(--c3-sym)">'+symSVG(c)+"</svg>");
}

/* ---------- Pliage animé en CSS 3D (débrief) ---------- */
function m3(M){ /* M : lignes en repère maths (y vers le haut) → matrix3d CSS (y vers le bas) */
  const P=[1,-1,1], m=[0,1,2].map(i=>[0,1,2].map(j=>P[i]*M[i][j]*P[j]));
  return "matrix3d("+[m[0][0],m[1][0],m[2][0],0,m[0][1],m[1][1],m[2][1],0,m[0][2],m[1][2],m[2][2],0,0,0,0,1].map(v=>Math.round(v)).join(",")+")";
}
function foldBlock(key,syms,view){
  const F=fold(key), C=NETS[key].c, S=64, cube=cubeOf(key,syms);
  const pos={R:[S,0],L:[-S,0],D:[0,S],U:[0,-S]}, org={R:"0 50%",L:"100% 50%",D:"50% 0",U:"50% 100%"}, rot={R:"rotateY(90deg)",L:"rotateY(-90deg)",D:"rotateX(-90deg)",U:"rotateX(90deg)"};
  const v=view||[syms[1],syms[0],syms[3]];
  let M=null; if(okView(cube,v[0],v[1],v[2])) M=[cube[v[2]],cube[v[0]],cube[v[1]]];
  const sh=s=>s===v[0]?0:s===v[1]?0.05:s===v[2]?0.13:0.09;
  const kids=i=>F.map((f,j)=>f.p===i?j:-1).filter(j=>j>=0);
  const face=i=>{ const f=F[i], st=i===0?"":"left:"+pos[f.dir][0]+"px;top:"+pos[f.dir][1]+"px;transform-origin:"+org[f.dir]+";--fold:"+rot[f.dir]+";--dl:"+(f.dep*0.32).toFixed(2)+"s";
    return '<div class="f3'+(i?"":" root")+'" style="'+st+'"><svg viewBox="0 0 100 100" aria-hidden="true" style="color:var(--c3-sym)">'+symSVG(syms[i])+'</svg><i style="--sh:'+sh(syms[i])+'"></i>'+kids(i).map(face).join("")+"</div>"; };
  const xs=C.map(c=>c[0]-C[0][0]), ys=C.map(c=>c[1]-C[0][1]);
  const ox=-((Math.min(...xs)+Math.max(...xs))/2)*S, oy=-((Math.min(...ys)+Math.max(...ys))/2)*S;
  const depth=Math.max(...F.map(f=>f.dep));
  const pairs=[]; const seen=new Set(); Object.keys(cube).forEach(s=>{ if(seen.has(s)) return; const o=oppOf(cube,s); seen.add(s); seen.add(o); pairs.push([s,o]); });
  const ic=c=>'<svg class="y3" width="20" height="20" viewBox="0 0 100 100" aria-label="'+SYM[c]+'" role="img" style="color:var(--c3-sym)">'+symSVG(c)+"</svg>";
  return '<div class="fold3" data-3d="fold" data-ox="'+ox+'" data-oy="'+oy+'" data-dep="'+depth+'" data-m="'+(M?m3(M):"")+'">'
    +'<div class="f3-stage" aria-label="Le patron se plie en cube, puis le cube se tourne comme la bonne réponse. Fais-le tourner avec le doigt." role="img"><div class="f3-rig" style="transform:translate('+ox+"px,"+oy+'px)">'+face(0)+"</div></div>"
    +'<div class="f3-bar"><span class="f3-cap tiny muted">Le patron se plie…</span><button type="button" class="btn sm" data-a3="replay">Rejouer</button></div>'
    +'<div class="opp">'+pairs.map(([a,b],i)=>'<span class="oppi" style="--k:'+i+'">'+ic(a)+'<b>↔</b>'+ic(b)+"</span>").join("")+'<span class="tiny muted">faces opposées : jamais visibles ensemble</span></div></div>';
}
function stackBlock(s){
  const I=stackInfo(s);
  const H=parseStack(s), grid='<table class="mt hm"><caption>Vue de dessus</caption>'+H.map(r=>"<tr>"+r.map(h=>"<td>"+(h||"·")+"</td>").join("")+"</tr>").join("")+"</table>";
  return '<div class="stk3" data-3d="stack"><div class="stk3-in">'+stackSVG(s,true)+grid+'</div><div class="lays">'+I.lay.map((n,y)=>'<span style="--y:'+y+'">Étage '+(y+1)+" : <b>"+n+"</b></span>").join("")+'<span class="tot" style="--y:'+I.lay.length+'">Total : <b>'+I.tot+"</b></span></div></div>";
}

/* ---------- Score en relief ---------- */
function orb(score,lo,hi){
  const has=score!=null, p=has?Math.max(0,Math.min(1,score/600)):0;
  return '<div class="orb" data-3d="orb" style="--pv:'+p.toFixed(3)+';--tg:'+(GOAL()/600).toFixed(4)+'"><div class="orb-box"><div class="orb-stage" aria-hidden="true"><div class="orb-rig">'
    +[6,5,4,3,2,1].map(i=>'<i class="orb-l" style="--z:'+(-i*2)+'px"></i>').join("")+'<i class="orb-top"></i><i class="orb-tgt"></i></div></div>'
    +'<div class="orb-val" role="img" aria-label="'+(has?"Score estimé "+score+" sur 600":"Pas encore de score")+'"><b>'+(has?score:"—")+'</b><span>sur 600</span></div></div>'
    +(has?'<span class="orb-sub">fourchette '+lo+" – "+hi+"</span>":'<span class="orb-sub">objectif '+GOAL()+'</span>')+"</div>";
}
function bars3d(items,o){
  o=o||{}; const n=items.length, gap=o.gap||46, W=o.w||30, Hm=o.h||120, x0=-(n-1)*gap/2;
  const bar=(it,i)=>{ const H=Math.max(2,it.v*Hm), X=x0+i*gap;
    const f=(cls,w,h,tf)=>'<i class="'+cls+'" style="width:'+w+"px;height:"+h+"px;transform:"+tf+'"></i>';
    return '<div class="b3" style="--c:'+it.c+";--k:"+i+'">'
      +f("bt",W,W,"translate3d("+(X-W/2)+"px,"+(-H-W/2)+"px,0) rotateX(90deg)")
      +f("bb",W,H,"translate3d("+(X-W/2)+"px,"+(-H)+"px,"+(-W/2)+"px) rotateY(180deg)")
      +f("bl",W,H,"translate3d("+(X-W)+"px,"+(-H)+"px,0) rotateY(-90deg)")
      +f("br",W,H,"translate3d("+X+"px,"+(-H)+"px,0) rotateY(90deg)")
      +'<i class="bf" style="width:'+W+"px;height:"+H+"px;transform:translate3d("+(X-W/2)+"px,"+(-H)+"px,"+(W/2)+'px)"><b>'+esc3(it.lab)+"</b></i></div>"; };
  const fw=n*gap+20, fd=W+40;
  return '<div class="b3d" data-3d="bars"><div class="b3-stage" role="img" aria-label="'+esc3(o.aria||"Graphique en barres 3D")+'"><div class="b3-rig">'
    +'<i class="b3-floor" style="width:'+fw+"px;height:"+fd+"px;transform:translate3d("+(-fw/2)+"px,"+(-fd/2)+'px,0) rotateX(90deg)"></i>'
    +(o.t!=null?'<i class="b3-plane" style="width:'+fw+"px;height:"+fd+"px;transform:translate3d("+(-fw/2)+"px,"+(-o.t*Hm-fd/2)+'px,0) rotateX(90deg)"><b>'+esc3(o.tl||"")+"</b></i>":"")
    +items.map(bar).join("")+"</div></div>"
    +(o.leg?'<div class="b3-leg">'+items.map((it,i)=>'<span><b class="mono">'+esc3(it.lab)+"</b> "+esc3(it.n)+' <span class="muted">'+esc3(it.val)+"</span></span>").join("")+"</div>":"")+"</div>";
}
function esc3(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

const CORE={SYM,NETS,fold,cubeOf,validNet,okView,oppOf,stackInfo,parseStack,symSVG,cubeSVG,netSVG,stackSVG,tok,foldBlock,stackBlock,orb,bars3d,m3};
if(typeof module!=="undefined"&&module.exports){ module.exports=CORE; return; }
G.SPACE=CORE;

/* ---------- Comportements (navigateur) ---------- */
const RM=()=>window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function drag(stage,apply){ let on=false,x0=0,y0=0,ax=0,ay=0;
  stage.addEventListener("pointerdown",e=>{ on=true; x0=e.clientX; y0=e.clientY; stage.setPointerCapture&&stage.setPointerCapture(e.pointerId); stage.classList.add("grab"); });
  stage.addEventListener("pointermove",e=>{ if(!on) return; ax+=(e.clientX-x0)*0.5; ay=Math.max(-60,Math.min(60,ay-(e.clientY-y0)*0.5)); x0=e.clientX; y0=e.clientY; apply(ax,ay,true); });
  const up=()=>{ on=false; stage.classList.remove("grab"); }; stage.addEventListener("pointerup",up); stage.addEventListener("pointercancel",up);
  return ()=>{ ax=0; ay=0; }; }
const whenSeen=(el,fn)=>{ if(!("IntersectionObserver" in window)){ fn(); return; } const io=new IntersectionObserver(es=>{ if(es.some(x=>x.isIntersecting)){ io.disconnect(); fn(); } },{threshold:.35}); io.observe(el); };
const INIT={
  fold(el){
    const rig=el.querySelector(".f3-rig"), stage=el.querySelector(".f3-stage"), cap=el.querySelector(".f3-cap"), S=64, M=el.dataset.m, ox=+el.dataset.ox, oy=+el.dataset.oy, dep=+el.dataset.dep;
    const flat="translate("+ox+"px,"+oy+"px)", tilt="translate("+ox*0.6+"px,"+oy*0.6+"px) rotateX(-30deg) rotateY(-28deg)";
    const view=(ax,ay)=>"translate3d(0,0,"+S/2+"px) rotateX("+(-22+ay)+"deg) rotateY("+(-32+ax)+"deg) "+M;
    let T=[], ready=false;
    const reset=drag(stage,(ax,ay)=>{ if(!ready) return; rig.style.transition="none"; rig.style.transform=view(ax,ay); });
    const run=()=>{ T.forEach(clearTimeout); T=[]; ready=false; reset(); rig.classList.add("nt"); rig.style.transition="none"; rig.classList.remove("folded"); rig.style.transform=flat; void rig.offsetWidth; rig.classList.remove("nt"); rig.style.transition=""; cap.textContent="Le patron à plat…";
      if(RM()){ rig.classList.add("folded"); rig.style.transform=view(0,0); ready=true; cap.textContent="Cube plié, vu comme la bonne réponse. Fais-le tourner."; return; }
      T.push(setTimeout(()=>{ rig.style.transform=tilt; cap.textContent="On le plie autour de la face centrale…"; },700));
      T.push(setTimeout(()=>{ rig.classList.add("folded"); },1300));
      T.push(setTimeout(()=>{ rig.style.transform=view(0,0); cap.textContent="On le tourne comme la bonne réponse."; },1300+dep*320+800));
      T.push(setTimeout(()=>{ ready=true; cap.textContent="Fais-le tourner avec le doigt pour vérifier."; },1300+dep*320+1900)); };
    el.querySelector('[data-a3="replay"]').addEventListener("click",run);
    whenSeen(el,()=>setTimeout(run,250));
  },
  stack(el){ whenSeen(el,()=>el.classList.add("go")); },
  orb(el){ whenSeen(el,()=>el.classList.add("go")); },
  bars(el){
    const rig=el.querySelector(".b3-rig"), stage=el.querySelector(".b3-stage");
    const set=(ax,ay)=>{ rig.style.transform="rotateX("+(-24+ay*0.6)+"deg) rotateY("+(-30+ax)+"deg)"; };
    set(-24,0); drag(stage,(ax,ay)=>{ rig.style.transition="none"; set(ax,ay); });
    whenSeen(el,()=>{ el.classList.add("go"); if(!RM()){ rig.style.transition="transform 1.4s cubic-bezier(.2,.7,.2,1)"; set(0,0); } else set(0,0); });
  }
};
function scan(){ document.querySelectorAll("[data-3d]:not([data-on])").forEach(el=>{ el.dataset.on="1"; const f=INIT[el.dataset["3d"]]; if(f) try{ f(el); }catch(e){} }); }
let st=0; new MutationObserver(()=>{ clearTimeout(st); st=setTimeout(scan,20); }).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",scan); setTimeout(scan,50);
})(typeof window!=="undefined"?window:globalThis);
