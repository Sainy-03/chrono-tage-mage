/* ================= Corrections plein écran : une étape = un écran, un dessin et une phrase =================
   COR.slides(q,a) fabrique les écrans à partir de la vraie question. Les dessins de calcul sont recalculés : si le calcul écrit ne tombe pas juste, pas de dessin.
   COR.compact remplace debrief() quand le réglage « pas à pas » est actif (c’est le cas par défaut). */
(function(){
const fr=(n,d)=>{ const s=String(Math.round(n*1e4)/1e4).replace(".",","), i=s.indexOf(","), a=i<0?s:s.slice(0,i); return a.replace(/\B(?=(\d{3})+(?!\d))/g," ")+(i<0?"":s.slice(i)); };
const N="(?:\\d{1,3}(?:[ \\u00a0\\u202f]\\d{3})+(?!\\d)|\\d+)(?:,\\d+)?", U="(?:\\s?(?:€|%|km\\/h|km|cm²|cm|min|h|L|m|points|pas|ans|parts|jours|notes))?(?![a-zé])";
const val=s=>+String(s).replace(/[\s\u00a0\u202f]/g,"").replace(",","."), eq=(a,b)=>Math.abs(a-b)<=1e-3*Math.max(1,Math.abs(b)), int=Number.isInteger;
const seg=(v,w,c,l)=>'<i class="'+c+'" style="flex-grow:'+Math.max(w,.001)+'"><b>'+(l===undefined?fr(v):l)+'</b></i>', bar=(L,cap)=>'<div class="vz-r">'+(cap?'<span>'+cap+'</span>':'')+'<div class="vz-b">'+L.join("")+'</div></div>', wrap=h=>'<div class="vz">'+h+'</div>';
const big=h=>'<div class="vz-big">'+h+'</div>', res=v=>'<div class="vz-res">= '+fr(v)+'</div>';

/* ---------- Dessiner un calcul ---------- */
function add(a,b,c){ return wrap(bar([seg(a,a,"a"),seg(b,b,"h")],fr(a)+" + "+fr(b))+bar([seg(c,c,"g")],"en tout")); }
function sub(a,b,c){ return wrap(bar([seg(a,a,"a")],"au départ")+bar([seg(c,c,"g"),seg(b,b,"x","− "+fr(b))],"on enlève "+fr(b))); }
function pctV(p,n,c){ return wrap(bar([seg(n,100,"a",fr(n))],"100 %")+(p<=100?bar([seg(c,p,"g"),seg(0,100-p,"o","")],fr(p)+" %"):bar([seg(c,p,"g")],fr(p)+" %"))); }
function mul(a,b,c){
  if((a>0&&a<3&&!int(a))||(b>0&&b<3&&!int(b))){ const n=a<3&&!int(a)?b:a, d=n===b?a:b, p=d*100; return p<=100?pctV(p,n,c):wrap(bar([seg(n,n,"a"),seg(0,c-n,"o","")],"avant")+bar([seg(n,n,"a"),seg(c-n,c-n,"h","+ "+fr(c-n))],"× "+fr(d)+" = + "+fr(p-100)+" %")+bar([seg(c,c,"g")],"après")); }
  const k=int(a)&&a<=12&&a>1?a:int(b)&&b<=12&&b>1?b:0, o=k===a?b:a;
  if(k&&int(o)&&o<=12&&o>1) return wrap('<div class="vz-d" style="grid-template-columns:repeat('+Math.max(k,o)+',1fr)">'+'<i></i>'.repeat(k*o)+'</div><p>'+Math.min(k,o)+' lignes de '+Math.max(k,o)+'</p>'+res(c));
  if(k) return wrap(bar(Array.from({length:k},(_,i)=>seg(o,1,i%2?"h":"a",k>7?"":fr(o))),k+" fois "+fr(o))+bar([seg(c,c,"g")],"en tout"));
  if(int(a)&&int(b)&&a>12&&b>12&&a<1000&&b<1000){ const D=n=>{ const t=n>99?Math.floor(n/100)*100:Math.floor(n/10)*10; return n-t?[t,n-t]:[t]; }, A=D(a), B=D(b); return wrap('<div class="vz-a" style="grid-template-columns:auto '+A.map((_,i)=>i?"1fr":"1.7fr").join(" ")+'"><span></span>'+A.map(x=>'<span>'+x+'</span>').join("")+B.map((y,j)=>'<span>'+y+'</span>'+A.map((x,i)=>'<i class="'+((i+j)%2?"h":"a")+'">'+fr(x*y)+'</i>').join("")).join("")+'</div><p>On découpe, puis on additionne les cases.</p>'+res(c)); }
  return big('<span>'+fr(a)+'</span> × <span>'+fr(b)+'</span>')+res(c); }
function div(a,b,c){ if(int(b)&&b>1&&b<=12) return wrap(bar([seg(a,a,"a")],"le tout")+bar(Array.from({length:b},(_,i)=>seg(c,1,i?"o":"g",b>7&&i?"":fr(c))),"en "+b+" parts égales")); return wrap('<div class="vz-f"><span>'+fr(a)+'</span><span>'+fr(b)+'</span></div>'+res(c)); }
function fracs(L){ return wrap(L.map(([a,b])=>bar(Array.from({length:b},(_,i)=>seg(0,1,i<a?"g":"o","")),a+"/"+b)).join("")); }
const HID=/\$[^$]*\$/g;
function calc(x){
  const t=String(x||"").replace(HID," ").replace(/\*\*/g,""); let m;
  if(m=new RegExp("("+N+")\\s?%\\s(?:de|du|des)\\s("+N+")"+U+"\\s*=\\s*("+N+")").exec(t)){ const [p,n,c]=[m[1],m[2],m[3]].map(val); if(eq(p*n/100,c)) return pctV(p,n,c); }
  if(m=new RegExp("("+N+")"+U+"(\\s*[×÷+−]\\s*"+N+U+"){2,5}\\s*=\\s*("+N+")").exec(t)){ /* plusieurs opérations : on avance pas à pas */
    const s=m[0], ns=(s.match(new RegExp(N,"g"))||[]).map(val), ops=s.match(/[×÷+−]/g), c=ns.pop(); if(ops.length===ns.length-1){
      const same=o=>ops.every(p=>o.includes(p)); if(same("×÷")||same("+−")){ let v=ns[0], h='<span>'+fr(v)+'</span>'; ops.forEach((o,i)=>{ const n=ns[i+1]; v=o==="×"?v*n:o==="÷"?v/n:o==="+"?v+n:v-n; h+='<em>'+o+" "+fr(n)+'</em><span'+(i===ops.length-1?' class="g"':'')+'>'+fr(v)+'</span>'; }); if(eq(v,c)) return '<div class="vz-c">'+h+'</div>'; } return ""; } }
  if(m=new RegExp("(?<![\\d×÷+−\\/(,=]\\s?)("+N+")"+U+"\\s*([×÷+−])\\s*("+N+")"+U+"\\s*=\\s*("+N+")").exec(t)){ const [a,b,c]=[m[1],m[3],m[4]].map(val), o=m[2]; if(eq(o==="×"?a*b:o==="÷"?a/b:o==="+"?a+b:a-b,c)&&a>0&&b>0&&c>0) return {"×":mul,"÷":div,"+":add,"−":sub}[o](a,b,c); }
  if((m=/(\d+)²\s*=\s*(\d+)/.exec(t))&&m[1]*m[1]===+m[2]) return wrap('<div class="vz-q"><i>'+m[2]+'</i><span>'+m[1]+'</span><em>'+m[1]+'</em></div>');
  if(m=new RegExp(N+U+"(?:\\s*→\\s*(?:[×÷+−]\\s?"+N+"\\s*→\\s*)?"+N+U+")+").exec(t)){ const L=m[0].split("→").map(s=>s.trim()); if(L.length>1&&L.every(s=>new RegExp("^"+N+U+"$").test(s))){ const V=L.map(s=>val(new RegExp(N).exec(s)[0])), M=Math.max(...V); if(M>0&&V.length<6) return '<div class="vz-h">'+V.map((v,i)=>'<div><b>'+esc(L[i])+'</b><i class="'+(i===V.length-1?"g":"a")+'" style="height:'+Math.max(6,Math.round(120*v/M))+'px"></i></div>').join("")+'</div>'; } }
  const F=[...t.matchAll(/(?<![\d,])(\d{1,2})\/(\d{1,2})(?![\d,])/g)].map(m=>[+m[1],+m[2]]).filter(([a,b])=>b>1&&b<=24&&a<=b).filter((x,i,A)=>A.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i); if(F.length) return fracs(F.slice(0,4));
  return ""; }
/* Des mots reliés par des flèches : une case par idée */
function flow(x){ const m=/([^.;:]+(?:→[^.;:]+)+)/.exec(String(x||"").replace(HID," ")); if(!m) return ""; const L=m[1].split("→").map(s=>s.trim()); return L.length<5&&L.every(s=>s&&s.length<46)?'<div class="vz-w">'+L.map((s,i)=>'<span'+(i===L.length-1?' class="g"':'')+'>'+esc(s)+'</span>').join("<em>↓</em>")+'</div>':""; }
/* Un passage cité : on le surligne dans la question */
const nrm=s=>s.replace(/…$|\.$/,"").trim();
function mark(x,q){
  const body=String(q.q||"").replace(/\*\*[\s\S]*?\*\*/g,"").trim(), Q=[...String(x).matchAll(/«\s*([^»]+?)\s*»/g)].map(m=>nrm(m[1].replace(/…/g,""))).filter(s=>s.length>2);
  for(const s of Q){ const i=body.toLowerCase().indexOf(s.toLowerCase()); if(i<0) continue; const cut=(j,d)=>{ let k=j; if(d<0){ k=Math.max(body.lastIndexOf(". ",j-2),body.lastIndexOf("\n",j-1)); return k<0?0:k+1; } const p=body.indexOf(". ",j), n=body.indexOf("\n",j), e=[p<0?1e9:p+1,n<0?1e9:n]; k=Math.min(...e); return k>1e8?body.length:k; };
    let a=cut(i,-1), b=cut(i+s.length-1,1); if(b-a<90&&a>1) a=cut(a-1,-1); return '<div class="vz-t">'+(a>0?"… ":"")+esc(body.slice(a,i).trimStart())+'<mark>'+esc(body.slice(i,i+s.length))+'</mark>'+esc(body.slice(i+s.length,b))+(b<body.length?" …":"")+'</div>'; }
  return ""; }
const stat=x=>/✓/.test(x)?'<div class="vz-ok">✓<span>suffit</span></div>':/✗/.test(x)?'<div class="vz-ko">✗<span>ne suffit pas</span></div>':"";
const draw=(x,q)=>calc(x)||mark(x,q)||flow(x);

/* ---------- Une étape écrite → un ou plusieurs écrans ---------- */
function fromText(x,q){
  const cm=q.k&&q.k.startsWith("cm-"), out=[]; let m=/^([^:$\[«*(]{3,42}) : ([\s\S]+)$/.exec(x), t=m?m[1]:"", b=m?m[2]:x;
  if(cm&&(m=/^(\((?:1|2)\)|Ensemble) : ([\s\S]+)$/.exec(x))){ t=m[1]==="Ensemble"?"(1) et (2) ensemble":m[1]+" toute seule"; b=m[2]; }
  out.push({t,v:cm&&stat(x)?stat(x)+calc(x):draw(x,q),x:METHV.txt(/^[a-z] /.test(b)&&!/^[ày] /.test(b)?b:b.charAt(0).toUpperCase()+b.slice(1))});
  METHV.tete(x,true).forEach(([e,L])=>{ const z=Math.ceil(L.length/Math.ceil(L.length/4)); for(let i=0;i<L.length;i+=z) out.push({k:"Dans ta tête",t:e+(i?" (suite)":""),v:'<ol class="vz-s">'+L.slice(i,i+z).map((s,j)=>'<li style="--k:'+j+'"><i>'+(i+j+1)+'</i><span>'+s[0]+'</span><b>'+s[1]+'</b></li>').join("")+'</ol>',x:""}); });
  return out; }

/* ---------- Dessins par type de question ---------- */
const dot='<b class="ven-p">●</b>';
const SOL={
 "r-syllo"(q){ const S=q.q.split("\n")[0].match(/^Tous les (.+?)\. (\S+) (.+)\.$/), g=q.c.map(c=>/fait partie des (.+?)\.?$/.exec(c)).find(Boolean); if(!S||!g) return null; const A=g[1]; if(!S[1].startsWith(A)) return null;
  const B=S[1].slice(A.length).trim(), who=S[2], f=S[3], no=/^On ne peut rien/.test(q.c[q.a]), k=f.includes("ne fait pas partie des")?"nA":f.includes("fait partie des")?"A":no?"B":"nB"; if((k==="A"||k==="nB")===no) return null;
  const ven=p=>'<div class="ven"><span class="ven-b">Ceux qui '+esc(B)+(p==="B"?dot+'<em>?</em>':"")+(p==="nA"?dot+'<em>?</em>':"")+'<span class="ven-a">'+esc(A)+(p==="A"?dot:"")+(p==="B"?'<b class="ven-p q">●</b><em>?</em>':"")+'</span></span>'+(p==="nB"?dot:p==="nA"?'<b class="ven-p q">●</b><em>?</em>':"")+'</div>';
  const T={A:["Il est dans le petit cercle, donc aussi dans le grand.","C’est obligé."],nB:["Il est hors du grand cercle, donc aussi hors du petit.","C’est obligé."],B:["Il est dans le grand cercle. Il peut être dans le petit, ou à côté.","Deux places possibles : rien n’est sûr."],nA:["Il est hors du petit cercle. Il peut être dans le grand, ou dehors.","Deux places possibles : rien n’est sûr."]}[k];
  return [{t:"Dessine deux cercles",v:ven(""),x:"« Tous les "+esc(A)+" » : le petit cercle est entièrement DANS le grand."},{t:"Place "+esc(who),v:ven(k),x:esc(who)+" "+esc(f)+". "+T[0]},{t:"Conclus",v:big('<span class="g">'+rich(q.c[q.a])+'</span>'),x:T[1]}]; },
 "r-deduc"(q){ const S=/^Si (.+?), alors (.+?)\. Or (.+?)\.\n/.exec(q.q); if(!S) return null; const [,P,Q,F]=S, no=/^On ne peut rien/.test(q.c[q.a]), n=s=>s.toLowerCase(), k=n(F)===n(P)?"P":no?(n(F)===n(Q)||!/ (?:ne|n’)/.test(" "+F)&&!/ n[e’]/.test(F)?"Q":"nP"):"nQ"; if((k==="P"||k==="nQ")===no) return null;
  const bx=(p,r)=>'<div class="vz-w"><span class="'+(p||"")+'">'+esc(P)+(p==="g"?" ✓":p==="r"?" ✗":p==="q"?" ?":"")+'</span><em>↓ oblige</em><span class="'+(r||"")+'">'+esc(Q)+(r==="g"?" ✓":r==="r"?" ✗":r==="q"?" ?":"")+'</span></div>';
  const T={P:["La case du haut est vraie.","g","","La flèche descend : la case du bas est vraie aussi.","g","g"],nQ:["La case du bas est fausse.","","r","Si le haut était vrai, le bas serait vrai. Or le bas est faux. Donc le haut est faux.","r","r"],Q:["La case du bas est vraie.","","g","La flèche ne remonte pas ! Le bas peut arriver pour une autre raison. On ne sait rien sur le haut.","q","g"],nP:["La case du haut est fausse.","r","","La règle ne dit rien quand le haut est faux. Le bas peut être vrai ou faux.","r","q"]}[k];
  return [{t:"Écris la règle avec une flèche",v:bx(),x:"« Si… alors… » : la case du haut oblige la case du bas."},{t:"Place ce que tu sais",v:bx(T[1],T[2]),x:"On te dit : "+esc(F)+". "+T[0]},{t:"Suis la flèche",v:bx(T[4],T[5]),x:T[3]},{t:"Conclus",v:big('<span class="g">'+rich(q.c[q.a])+'</span>'),x:no?"Aucune réponse n’est obligée.":"C’est la seule réponse obligée."}]; },
 "r-menteur"(q){ const L=[...q.q.matchAll(/^(\S+) : « (.+?) »$/gm)].map(m=>[m[1],m[2]]), P=L.map(x=>x[0]), n=/Une seule[^.]*dit la vérité/.test(q.q.replace(/^[^.]*\. /,""))||/Une seule dit la vérité/.test(q.q)?1:/deux disent la vérité/i.test(q.q)?2:0; if(L.length<3||!n) return null;
  const f=(i,s,c)=>{ let m; if(/^Ce n’est pas moi\.$/.test(s)) return c!==P[i]; if(/^C’est moi\.$/.test(s)) return c===P[i]; if(m=/^C’est (\S+?)\.$/.exec(s)) return P.includes(m[1])?c===m[1]:null; if(m=/^Ce n’est pas (\S+?)\.$/.exec(s)) return P.includes(m[1])?c!==m[1]:null; return null; };
  const R=P.map(c=>L.map((x,i)=>f(i,x[1],c))); if(R.flat().some(x=>x===null)) return null; const cnt=R.map(r=>r.filter(Boolean).length), ok=cnt.map((x,i)=>x===n?i:-1).filter(i=>i>=0); if(ok.length!==1||P[ok[0]]!==q.c[q.a]) return null;
  const tb=r=>'<div class="vz-m">'+L.map((x,i)=>'<div'+(r?' class="'+(r[i]?"g":"r")+'"':'')+'><b>'+esc(x[0])+'</b><span>« '+esc(x[1])+' »</span><i>'+(r?(r[i]?"vrai":"faux"):"?")+'</i></div>').join("")+'</div>', vr=k=>k+" vraie"+(k>1?"s":"");
  return [{t:"Combien disent vrai ?",v:tb(),x:"Ici : <b>"+(n===1?"une seule phrase vraie":"deux phrases vraies")+"</b>. On va tester chaque coupable, un par un."}].concat(P.map((c,i)=>({t:"Et si c’était "+esc(c)+" ?",v:tb(R[i]),x:"Ça fait <b>"+(cnt[i]?vr(cnt[i]):"aucune vraie")+"</b>. Il en faut "+n+". "+(cnt[i]===n?"C’est le bon ✓":"On barre "+esc(c)+" ✗")})),[{t:"Conclus",v:big('<span class="g">'+esc(P[ok[0]])+'</span>'),x:"C’est la seule personne qui donne le bon compte."}]); },
 "r-ordre"(q){ const m=/ : ([^:.]+(?: > [^:.>]+)+)\./.exec(q.m||""); if(!m) return null; const O=m[1].split(" > ").map(s=>s.trim()), an=q.c[q.a], C=q.q.split("\n")[0].split(/(?<=\.)\s/).filter(Boolean), rel=C.map(s=>{ const t=O.filter(o=>s.includes(o)).sort((a,b)=>s.indexOf(a)-s.indexOf(b)); return t.length===2?t:null; }); if(rel.some(r=>!r||O.indexOf(r[0])>O.indexOf(r[1]))) return null;
  const col=(hi)=>'<div class="vz-o">'+O.map((o,i)=>'<span class="'+(o===hi?"g":"")+'"><i>'+(i+1)+'</i>'+esc(o)+'</span>').join("")+'</div>';
  return [{t:"Écris chaque phrase en court",v:'<div class="vz-l">'+rel.map(r=>'<span>'+esc(r[0])+' <b>&gt;</b> '+esc(r[1])+'</span>').join("")+'</div>',x:"Le signe &gt; veut dire « a plus que »."},{t:"Colle les morceaux",v:col(),x:"Le même nom sert de lien entre deux phrases. On obtient une seule file."},{t:"Relis la question",v:col(an),x:rich(q.q.split("\n").pop())+(O.includes(an)?" C’est <b>"+esc(an)+"</b>.":"")}]; },
 "l-grille"(q){ const r=/^Règle : (.+?) → /.exec(q.m||""), L=q.q.split("\n").filter(l=>/ · /.test(l)).map(l=>l.split(" · ").map(s=>s.trim())); if(!r||L.length<3) return null; const e=r[1].replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/²/g,"**2").replace(/(\d)\s*([ab(])/g,"$1*$2"); if(!/^[\dab\s+\-*/().]+$/.test(e)) return null; const f=new Function("a","b","return "+e); const V=L.map(l=>f(val(l[0]),val(l[1]))); if(!eq(V[0],val(L[0][2]))||!eq(V[1],val(L[1][2]))||!eq(V[2],val(q.c[q.a]))) return null;
  const sh=(l,v,g)=>'<div class="vz-g"><span>'+l[0]+'</span><span>'+l[1]+'</span><em>→</em><span class="g">'+v+'</span></div>', put=l=>esc(r[1]).replace(/(\d)([ab])/g,"$1 × $2").replace(/a/g,l[0]).replace(/b/g,l[1]);
  return [{t:"Cherche une règle sur la 1re ligne",v:sh(L[0],L[0][2]),x:"a est le 1er nombre, b le 2e. Règle : <b>"+esc(r[1])+"</b>. Ici : "+put(L[0])+" = "+L[0][2]+" ✓"},{t:"Teste-la sur la 2e ligne",v:sh(L[1],L[1][2]),x:put(L[1])+" = "+L[1][2]+" ✓ La règle marche deux fois : on la garde."},{t:"Applique à la dernière ligne",v:sh(L[2],esc(q.c[q.a])),x:put(L[2])+" = <b>"+esc(q.c[q.a])+"</b>"}]; },
 "l-let"(q){ const l=q.q.split("\n").find(x=>/ · /.test(x)); if(!l) return null; const W=l.replace(/^[^:]*: /,"").split(" · ").map(s=>s.trim()), K=W.filter(w=>w!=="?"), an=q.c[q.a]; if(W[W.length-1]!=="?"||!K.every(w=>/^[A-Z]{1,3}$/.test(w)&&w.length===an.length)) return null; const rk=c=>c.charCodeAt(0)-64, A=K.concat([an]), out=[];
  for(let p=0;p<an.length;p++){ const R=A.map(w=>rk(w[p])), d=R.slice(1).map((x,i)=>x-R[i]); out.push({t:an.length>1?"La "+(p+1)+(p?"e":"re")+" lettre":"Change les lettres en nombres",v:'<div class="vz-n">'+A.map((w,i)=>'<div class="'+(i===A.length-1?"g":"")+'"><b>'+w[p]+'</b><span>'+R[i]+'</span></div>'+(i<d.length?'<em>'+(d[i]>0?"+":"−")+Math.abs(d[i])+'</em>':"")).join("")+'</div>',x:"A = 1, B = 2, C = 3… Regarde les écarts : "+d.map(x=>(x>0?"+":"−")+Math.abs(x)).join(", ")+". On arrive à "+R[R.length-1]+" = <b>"+an[p]+"</b>."}); }
  if(an.length>1) out.push({t:"Colle les lettres",v:big('<span class="g">'+esc(an)+'</span>'),x:"Chaque place a sa propre règle. On les traite une par une."}); return out; }
};
/* Arguments : la preuve, le trou, la conclusion */
function arg(q){ if(!/^r-(affaiblir|renforcer|hyp)$/.test(q.k||"")) return null; const S=q.q.split("\n\n")[0].split(/(?<=\.)\s+/).filter(Boolean), i=S.findIndex(s=>/\bdonc\b/i.test(s)), two=i<1&&S.length<3?/^([^:]{12,}?) : ([\s\S]{12,})$/.exec(S.join(" ")):null; if(i<1&&!two) return null; const pr=two?two[2].charAt(0).toUpperCase()+two[2].slice(1):S.slice(0,i).join(" "), cl=two?two[1]+".":S[i], g=q.c[q.a], ic={"r-affaiblir":["Casse le lien","r","Cette phrase donne une autre explication, ou montre que la preuve ne prouve rien."],"r-renforcer":["Rends le lien solide","g","Cette phrase enlève un doute entre la preuve et la conclusion."],"r-hyp":["Trouve le lien caché","g","L’auteur suppose cela sans le dire. Si c’est faux, tout tombe."]}[q.k];
  const b=(mid,c)=>'<div class="vz-w l"><small>Preuve</small><span>'+esc(pr)+'</span><em class="'+(c||"")+'">'+(mid||"↓ ?")+'</em><small>Conclusion</small><span>'+esc(cl)+'</span></div>', std=/^(Pour affaiblir, on casse|Pour renforcer, on écarte|L’hypothèse est le chaînon)/.test(q.m||""), M=std?[]:splitSteps(q.m).filter(x=>!/^Ici : «|^Les autres propositions vont/.test(x));
  return [{t:"Sépare la preuve et la conclusion",v:b(),x:(two?"Les deux points annoncent la preuve.":"« Donc » annonce la conclusion.")+" Entre les deux, il y a un trou."},{t:ic[0],v:b(rich(g),ic[1]),x:ic[2]}].concat(std?[{t:{"r-affaiblir":"Vérifie l’effet","r-renforcer":"Vérifie l’effet","r-hyp":"Fais le test du contraire"}[q.k],v:"",x:{"r-affaiblir":"Relis la conclusion après cette phrase : elle devient moins sûre. Les autres phrases vont dans l’autre sens, ou parlent d’autre chose.","r-renforcer":"Relis la conclusion après cette phrase : elle devient plus sûre. Les autres phrases vont dans l’autre sens, ou parlent d’autre chose.","r-hyp":"Imagine que cette phrase est fausse. La conclusion ne tient plus. C’est donc bien l’idée cachée."}[q.k]}]:[]).concat(glue(M).flatMap(x=>fromText(x,q))); }

/* Deux phrases presque pareilles : on montre le mot qui change */
function diff(a,b){ const A=a.split(" "), B=b.split(" "); if(A.length<3||B.length<3||Math.abs(A.length-B.length)>2) return null; const inB=new Set(B), inA=new Set(A), f=(L,s,c)=>L.map(w=>s.has(w)?esc(w):'<mark class="'+c+'">'+esc(w)+'</mark>').join(" "), n=A.filter(w=>!inB.has(w)).length; return n&&n<=3?[f(A,inB,"r"),f(B,inA,"g")]:null; }
const TOK=/\[[A-Z]:|\*\*|\$/;
function answers(q,a){ const g=q.c[q.a], s=a===null||a===undefined?null:q.c[a]; let d=null; if(s!==null&&a!==q.a&&!TOK.test(g+s)) d=diff(s,g);
  return '<div class="vz-an">'+(a===q.a?"":'<div class="r"><small>'+(s===null?"Pas de réponse":"Tu as mis")+'</small>'+(s===null?"—":d?d[0]:rich(s))+'</div>')+'<div class="g"><small>'+(a===q.a?"Bonne réponse":"Il fallait")+'</small>'+(d?d[1]:rich(g))+'</div></div>'; }
const ask=q=>{ const m=/\*\*([\s\S]+?)\*\*/.exec(q.q); if(m) return rich(m[1]); const P=q.q.split("\n\n"); return rich(P.length>1?P[P.length-1]:q.q); };

/* Une question suivie de sa réponse, ou un « donc » très court, restent sur le même écran */
const glue=L=>{ const o=[]; L.forEach(x=>{ const p=o[o.length-1]; if(p&&(/\?$/.test(p)||(/^(Donc|Soit|C’est) /.test(x)&&x.length<26&&p.length<120))) o[o.length-1]=p+" "+x; else o.push(x); }); return o; };
/* Chaque écran porte un titre : ce que l’on FAIT à cette étape */
const plain=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/&[a-z]+;/g," ").replace(/\s+/g," ").trim();
function title(s,i,n,q){ const x=plain(s.x), g=plain(rich(q.c[q.a])).replace(/\.$/,""), end=i===n-1, e=/^e-/.test(q.k||"");
  if(/^(le |un |autre )?pièges?\b/i.test(x)||/ est (le|un) piège/.test(x)) return "Évite le piège"; if(/^(vérifie|contrôle)/i.test(x)) return "Vérifie";
  if(/vz-t/.test(s.v||"")) return "Retourne au texte"; if(/les autres|trop fort|trop étroit|trop tranché/i.test(x)) return "Barre les autres réponses";
  if(end&&(x.includes(g)||/^donc/i.test(x))) return "Conclus"; if(/=/.test(x)) return "Calcule"; if(e&&/\?/.test(x)) return "Pose la question";
  if(e) return /peut dire|marche|remplace/i.test(x)?"Fais le test":"Applique la règle"; if(/\d/.test(x)&&q.st===2) return "Traduis en nombres"; return /^cm-/.test(q.k||"")?"Compare les deux informations":i===0?"Ce qu’il faut voir":end?"Conclus":"Ensuite"; }
/* Deux petites phrases sans titre tiennent sur le même écran : moins de clics, une idée complète */
const pack=S=>{ const o=[]; S.forEach(s=>{ const p=o[o.length-1]; if(p&&!s.t&&!s.v&&!s.k&&!p.k&&plain(p.x+s.x).length<(p.v?120:190)) p.x+=" "+s.x; else o.push(s); }); return o; };
/* La démarche entière, une ligne par étape, juste avant la règle à retenir */
function recap(S,q){ const R=S.filter(s=>!/^Dans ta tête/.test(s.k||"")).map(s=>{ const x=plain(s.x), e=/[^.:;]*\s=\s[^.;]*/.exec(x); return [s.t,e&&e[0].trim().length<60?e[0].trim():x.length>118?x.slice(0,112).replace(/\s\S*$/,"")+"…":x]; }); if(R.length<2||R.length>7||R.some(l=>!l[0])) return null;
  return {k:"En un coup d’œil",t:"Toute la démarche",v:'<ol class="dem">'+R.map((l,i)=>'<li><i>'+(i+1)+'</i><div><b>'+rich(plain(l[0]))+'</b>'+(l[1]&&l[1]!==l[0]?'<span>'+esc(l[1])+'</span>':'')+'</div></li>').join("")+'<li class="g"><i>✓</i><div><b>'+rich(q.c[q.a])+'</b></div></li></ol>',x:""}; }
/* Questions de Raisonnement où l’on compare au lieu de prouver : leur propre méthode */
const ALT=q=>/proverbe illustre/.test(q.q||"")?["Proverbe et situation",["Résume la situation en 5 mots.","Lis la consigne : « le mieux » ou « le moins bien » ?","Dis le sens de chaque proverbe avec tes mots.","« Le moins bien » = même sujet, mais idée contraire."]]:/convient le mieux \?$/.test(q.q||"")?["Le meilleur choix",["Dis le vrai problème en une phrase.","Barre ce qui est trop fort ou trop tôt.","Barre ce qui ne règle rien.","Entre deux : garde la plus simple, celle qui vérifie d’abord."]]:null;

/* Conditions minimales : tout ce qui parle d’une même information tient sur un seul écran */
const joinCm=(L,q)=>{ if(!/^cm-/.test(q.k||"")) return L; const o=[]; L.forEach(x=>{ if(o.length&&!/^\((?:1|2)\) : |^Ensemble : /.test(x)&&!/[✓✗]\.?$/.test(o[o.length-1])) o[o.length-1]+=" "+x; else o.push(x); }); return o; };
/* ---------- La correction entière ---------- */
function slides(q,a,ms,rec){
  const out=[], first={t:a===q.a?"C’est juste":a===null||a===undefined?"Tu n’as pas répondu":"Regarde la différence",v:'<div class="vz-ask">'+ask(q)+'</div>'+answers(q,a),x:""}; out.push(first);
  /* Même erreur deux fois, ou réponse fausse donnée trop vite : on le dit une fois, sur le premier écran */
  if(a!==q.a&&a!=null){ if(rec&&rec.same){ first.k="Même erreur, déjà faite"; first.x="Tu avais déjà choisi cette réponse. Lis chaque étape, puis refais une question pareille."; } else if(ms>0&&ms<60000&&q.st!==1) first.x="Tu as répondu en "+Math.round(ms/1000)+" s. Au test, tu as environ 80 s : garde 10 s pour vérifier."; }
  let S=null; try{ S=SOL[q.k]&&SOL[q.k](q)||arg(q); }catch(e){ S=null; }
  if(!S){ const mv=METHV.vis(q); if(mv){ S=mv.map(h=>({t:"",v:'<div class="vz-mv">'+h+'</div>',x:""})); const f=cubeVis(q); if(q.cube&&f) S.push({t:"Regarde-le se plier",v:f,x:""}); } }
  if(!S){ S=[]; const au=q.st===6?cubeVis(q)||figVis(q)||seriesVis(q):""; if(au) S.push({t:"Regarde la suite",v:'<div class="vz-au">'+au+'</div>',x:""}); joinCm(glue(splitSteps(q.m).filter(x=>!/^Réponse [A-E]\.?$/.test(x.trim()))),q).forEach(x=>fromText(x,q).forEach(s=>S.push(s))); S=pack(S); }
  { const m=/«([^»]*…[^»]*)»/.exec(q.q), P=m&&m[1].split("…"), G=String(q.c[q.a]).split(/\s*(?:…|;)\s*/); /* phrase à trou : on la relit complète */
    if(/^e-/.test(q.k||"")&&m&&P.length===G.length+1) S.push({t:"Relis la phrase complète",v:'<div class="vz-t">'+P.map((s,i)=>esc(s.trim())+(i<G.length?' <mark class="g">'+rich(G[i])+'</mark> ':"")).join("")+'</div>',x:""}); }
  if(q.k&&q.k.startsWith("cm-")) S.push({t:"Réponse "+LETTERS[q.a],v:'<div class="vz-cm">'+cmPath(q.a,a)+'</div>',x:""});
  { const c=S.find(s=>/\bCM\b/.test(plain(s.x))); if(c) c.x=c.x.replace(/\bCM\b(?! \()/,"CM (le nombre qui multiplie)"); }
  S.forEach((s,i)=>{ if(!s.t&&!/vz-mv/.test(s.v||"")) s.t=title(s,i,S.length,q); });
  const RE=/^cm-/.test(q.k||"")||S.some(s=>/vz-mv/.test(s.v||""))?null:recap(S,q);
  S.forEach((s,i)=>{ s.k=(s.k?s.k+" · ":"")+(S.length===1?"L’explication":"Étape "+(i+1)+" sur "+S.length); }); out.push(...S);
  if(a!==null&&a!==undefined&&a!==q.a&&(q.w&&q.w[a]||q.p)) out.push({k:"Le piège",t:"Pourquoi on se trompe",v:'<div class="vz-an"><div class="r"><small>Tu as mis</small>'+rich(q.c[a])+'</div></div>',x:rich(q.w&&q.w[a]||q.p)});
  if(RE) out.push(RE); out.q=q; out.must=!!(rec&&rec.same&&a!==q.a);
  const T=TYPES[q.k], al=ALT(q); if(al) out.push({k:"À retenir",t:al[0],v:'<ol class="vz-s s">'+al[1].map((s,i)=>'<li style="--k:'+i+'"><i>'+(i+1)+'</i><b>'+esc(s)+'</b></li>').join("")+'</ol>',x:"",last:1}); else if(T&&window.RC&&RC[q.k]) out.push({k:"À retenir",t:T.n,v:'<ol class="vz-s s">'+RC[q.k].s.map((s,i)=>'<li style="--k:'+i+'"><i>'+(i+1)+'</i><b>'+rich(s[0])+'</b></li>').join("")+'</ol>',x:"",last:1,rc:true}); else if(T&&T.r) out.push({k:"À retenir",t:T.n,v:"",x:rich(T.r),last:1});
  return out; }
/* La méthode du type : un geste par écran, sur un exemple */
const method=k=>{ const r=RC[k]; return [{k:"L’exemple",t:TYPES[k].n,v:'<div class="vz-ask l">'+rich(r.q)+'</div>',x:""}].concat(r.s.map((x,i)=>({k:"Geste "+(i+1)+" sur "+r.s.length,t:rich(x[0]),html:1,v:draw(x[1],{q:r.q}),x:METHV.txt(x[1])})),[{k:"Réponse",t:"",v:big('<span class="g">'+rich(r.a)+'</span>'),x:""}]); };
/* Étapes toutes prêtes (calcul mental) */
const fromSteps=(q,a,s)=>[{t:"La réponse",v:big(esc(q)+' = <span class="g">'+esc(a)+'</span>'),x:""}].concat(s.map((x,i)=>Object.assign(fromText(x,{q:""})[0],{k:"Étape "+(i+1)+" sur "+s.length})));

/* ---------- Affichage ---------- */
const view=s=>'<div class="cor-v'+(s.v?"":" solo")+'">'+(s.k?'<span class="cor-k">'+s.k+'</span>':'')+(s.t?'<h2>'+(s.html?s.t:rich(s.t))+'</h2>':'')+(s.v||"")+(s.x?'<div class="cor-x">'+s.x+'</div>':'')+'</div>';
let L=null, I=0, CUR=null, AUTOK="", BACK=null;
const NX='[data-act="z-next"],[data-act="dnext"],[data-act="w-next"],[data-act="c-next"],[data-act="rnext"]', nextBtn=()=>{ const B=[...document.querySelectorAll(NX)].filter(b=>b.offsetParent!==null&&b.closest('#ex,#crs')); return B.length===1?B[0]:null; };
/* « À toi » : la même mécanique avec d’autres nombres, tout de suite après l’explication */
const canTw=()=>L&&L.q&&window.SEA&&TYPES[L.q.k]&&!TYPES[L.q.k].mm&&SEA.gensOf(L.q.k,true).length>0;
let TQ=null, OPEN=false;
function twin(){ const o=L.q; let t=null; for(let i=0;i<12&&!t;i++){ const x=(o.gk&&i<6?SEA.twin(o):null)||SEA.makeQ(o.k,2); if(x&&!x.id&&(x.q!==o.q||x.c[x.a]!==o.c[o.a])) t=x; } if(!t){ toast("Pas d’autre question de ce type pour l’instant."); return; }
  TQ=genQ(t); L=[{tw:1,k:"À toi",t:"",v:'<div class="vz-ask l">'+rich(TQ.q)+'</div><div class="chs">'+TQ.c.map((c,i)=>'<button type="button" class="ch" data-act="cor-t" data-i="'+i+'"><span class="L">'+LETTERS[i]+'</span><span class="grow">'+rich(c)+'</span></button>').join("")+'</div>',x:""}]; I=0; show(); }
function pickT(i){ const q=TQ; TQ=null; if(i===q.a) L=[{k:"Juste",t:"Tu sais la refaire",v:answers(q,i),x:"C’est mieux que relire : tu viens de retrouver la démarche sans aide."}]; else L=slides(q,i); I=0; show(); }
function show(){ OPEN=false; let b=$("#cor"); if(!b){ b=document.createElement("div"); b.id="cor"; b.setAttribute("role","dialog"); b.setAttribute("aria-modal","true"); b.setAttribute("aria-label","Explication"); document.body.appendChild(b); }
  const s=L[I], end=I===L.length-1; b.innerHTML='<div class="cor-in"><div class="cor-top"><div class="cor-p" role="progressbar" aria-valuemin="1" aria-valuemax="'+L.length+'" aria-valuenow="'+(I+1)+'">'+L.map((_,i)=>'<i class="'+(i<=I?"on":"")+'"></i>').join("")+'</div><button type="button" class="cor-c" data-act="cor-x" aria-label="Fermer l’explication">✕</button></div>'+(L.q&&I>0&&!end?'<button type="button" class="cor-q" data-act="cor-e" aria-expanded="false"><span>'+ask(L.q)+'</span><b>Énoncé</b></button>':'')+'<div class="cor-m">'+view(s)+'</div><div class="cor-b">'+(end&&canTw()?(L.must?'<button type="button" class="btn pri" data-act="cor-w">À toi : une question pareille</button>':'<button type="button" class="btn cor-tw" data-act="cor-w">À toi : une question pareille</button>'):'')+(end&&s.rc?'<button type="button" class="btn cor-rc" data-act="cor-rc">Voir la méthode sur un exemple</button>':'')+'<div><button type="button" class="btn" data-act="cor-p"'+(I?'':' disabled')+' aria-label="Étape d’avant">←</button><button type="button" class="btn'+(end&&L.must&&canTw()?'':' pri')+'" data-act="cor-n">'+(s.tw?"Passer":end?(nextBtn()?esc(nextBtn().textContent):"Fermer"):"Suite")+'</button></div></div></div>';
  if(window.AUTO) AUTO.mountVisIn(b); b.querySelector('[data-act="cor-n"]').focus({preventScroll:true}); b.scrollTop=0; }
function open(S){ if(!S||!S.length) return; L=S; I=0; BACK=document.activeElement; show(); }
function close(){ const b=$("#cor"); if(b) b.remove(); L=null; if(BACK&&BACK.isConnected) BACK.focus({preventScroll:true}); }
function step(d){ if(!L) return; if(d>0&&I===L.length-1){ const n=nextBtn(); close(); if(n&&n.dataset.act!=="rnext") n.click(); return; } I=Math.max(0,I+d); show(); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-act^='cor-']"); if(!b) return; const a=b.dataset.act.slice(4); if(a==="n") step(1); else if(a==="p") step(-1); else if(a==="x") close(); else if(a==="w") twin(); else if(a==="t"){ if(TQ) pickT(+b.dataset.i); } else if(a==="e"){ OPEN=!OPEN; b.setAttribute("aria-expanded",OPEN); b.innerHTML="<span>"+(OPEN?rich(L.q.q):ask(L.q))+"</span><b>"+(OPEN?"Fermer":"Énoncé")+"</b>"; } else if(a==="rc"){ const k=CUR.q.k; L=method(k); I=0; show(); } else if(a==="o"&&CUR) open(CUR.S||slides(CUR.q,CUR.a,CUR.ms,CUR.rec)); });
document.addEventListener("keydown",e=>{ if(!L) return; if(e.key==="Escape"){ e.stopPropagation(); close(); } else if(e.key==="ArrowRight") step(1); else if(e.key==="ArrowLeft") step(-1); },true);
/* Écran de résultat : le verdict et un bouton. L’explication s’ouvre toute seule après une erreur, une seule fois. */
function put(c,key,auto){ CUR=c; if(auto&&key!==AUTOK){ AUTOK=key; setTimeout(()=>{ if(CUR===c&&!L) open(c.S||slides(c.q,c.a,c.ms,c.rec)); },0); } }
const btn=t=>'<button type="button" class="btn cor-o" data-act="cor-o">'+t+'</button>';
function compact(q,a,ms,ctx){ const ok=a===q.a, slow=ok&&q.st!==1&&ms>(REV?Math.max(LIMQ(),(q.s||55)*1000):(q.s||55)*1000), r=ctx&&ctx.rec; put({q,a,ms,rec:r},q.q+"|"+a+"|"+ms,!ok);
  return '<div class="deb cor-d"><div class="row"><span class="badge '+(ok?slow?"wa":"ok":a===null||a===undefined?"":"ko")+'">'+(ok?slow?"Juste, mais lente":"Juste":a===null||a===undefined?"Laissée vide":"Faux")+'</span><span class="tiny muted">'+esc((TYPES[q.k]||{}).n||"")+(r?" · déjà ratée "+r.n+" fois":"")+'</span></div>'+answers(q,a)+btn(ok?"Voir l’explication":"Revoir l’explication")+'</div>'; }
function stepsBox(q,a,s,ok,key){ put({S:fromSteps(q,a,s),q:{k:""}},key,!ok); return btn(ok?"Voir l’explication":"Revoir l’explication"); }
window.COR={slides,method,view,open,close,compact,answers,put,btn,stepsBox,draw,calc,get L(){return L;},get I(){return I;}};
})();
