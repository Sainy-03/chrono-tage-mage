/* Générateurs d’exercices supplémentaires : chaque appel crée une question nouvelle, avec sa correction.
   Format : {q, c, a, m}. Les réponses sont calculées, jamais écrites à la main. */
(function(){
const R=ri, P=pick;
const fr=x=>String(Math.round(x*100)/100).replace(".",",");
const D=(a,b)=>"[D:"+((a%7+7)%7)+"|"+((b%7+7)%7)+"]";
const isPrime=n=>{ if(n<2) return false; for(let i=2;i*i<=n;i++) if(n%i===0) return false; return true; };
const fact=n=>n<=1?1:n*fact(n-1);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const strOpts=(ans,wrong,pool)=>{ const set=[ans]; wrong.concat(pool||[]).forEach(w=>{ if(set.indexOf(w)<0&&set.length<5) set.push(w); }); const c=shuffle(set); return {c,a:c.indexOf(ans)}; };
const FP=["1/12","1/9","5/36","1/18","2/9","1/4","1/3","1/2","3/10","2/5"];
const cx=(k,v)=>(k===1?"":k)+v;
Object.assign(GEN,{
 moy:{n:"Moyennes",k:"moy",f(){ const t=R(0,2);
   if(t===0){ const n=R(3,5), m=R(10,13), notes=[]; let s=0; for(let i=0;i<n;i++){ const x=R(6,17); notes.push(x); s+=x; } const target=m+1, need=target*(n+1)-s; if(need<0||need>20) throw 0;
     const o=opts(need,[target,need-1,need+n,Math.round(s/n)]); return {q:"Notes : "+notes.join(", ")+". Quelle note faut-il au devoir suivant pour avoir "+target+" de moyenne ?",c:o.c,a:o.a,m:"Total visé "+target+" × "+(n+1)+" = "+target*(n+1)+" ; total actuel "+s+" ; il faut "+need+"."}; }
   if(t===1){ const a=R(10,30), b=R(10,30), ma=R(9,13), mb=R(12,17), tot=a*ma+b*mb, n=a+b; if(tot%n) throw 0; const r=tot/n;
     const o=opts(r,[(ma+mb)/2,r+1,r-1,ma]); return {q:a+" élèves ont "+ma+" de moyenne et "+b+" élèves ont "+mb+". Quelle est la moyenne de l’ensemble ?",c:o.c.map(x=>String(x).replace(".",",")),a:o.a,m:"("+a+" × "+ma+" + "+b+" × "+mb+") ÷ "+n+" = "+tot+" ÷ "+n+" = "+r+". La moyenne simple des deux est le piège."}; }
   const n=R(4,6), m=R(10,14), x=R(2,8), r=(n*m-x)/(n-1); if(r!==Math.floor(r)) throw 0;
   const o=opts(r,[m,m+1,(n*m)/(n-1),m-x/n].map(v=>Math.round(v*10)/10)); return {q:"La moyenne de "+n+" notes est "+m+". On retire la note "+x+". Nouvelle moyenne ?",c:o.c.map(v=>String(v).replace(".",",")),a:o.a,m:"Total "+n*m+" − "+x+" = "+(n*m-x)+", divisé par "+(n-1)+" = "+r+"."}; }},
 deb:{n:"Travail en commun",k:"deb",f(){ const pr=P([[3,6,2],[4,12,3],[6,12,4],[10,15,6],[12,24,8],[20,30,12],[6,3,2],[12,4,3],[15,10,6],[8,24,6]]);
   const o=opts(pr[2],[pr[0]+pr[1],(pr[0]+pr[1])/2,Math.min(pr[0],pr[1]),pr[2]+1]); return {q:"Un ouvrier fait un travail en "+pr[0]+" h, un autre en "+pr[1]+" h. Ensemble, en combien d’heures ?",c:o.c.map(x=>String(x).replace(".",",")+" h"),a:o.a,m:pr[0]+" × "+pr[1]+" ÷ ("+pr[0]+" + "+pr[1]+") = "+pr[2]+" h. Ensemble, c’est toujours plus court que le plus rapide seul."}; }},
 age:{n:"Problèmes d’âges",k:"age",f(){ const f=R(4,12), k=R(3,4), n=f*(k-2), p=k*f;
   const o=opts(p,[f,p+n,f+n,2*f]); return {q:"Un père a "+k+" fois l’âge de son fils. Dans "+n+" ans, il aura 2 fois son âge. Quel âge a le père aujourd’hui ?",c:o.c.map(x=>x+" ans"),a:o.a,m:"Dans "+n+" ans, l’écart ("+(k-1)+" × l’âge du fils) vaut l’âge du fils à ce moment-là : "+(k-1)+"f = f + "+n+" → f = "+f+", père "+p+" ans."}; }},
 eqn:{n:"Équations",k:"eqn",f(){ const t=R(0,1);
   if(t===0){ const g=R(12,40), p=R(3,g-2), s=g+p, d=g-p; const o=opts(g,[p,s/2,d,s-d]); return {q:"La somme de deux nombres vaut "+s+" et leur différence "+d+". Quel est le plus grand ?",c:o.c,a:o.a,m:"Grand = (somme + différence) ÷ 2 = ("+s+" + "+d+") ÷ 2 = "+g+"."}; }
   const x=R(2,15), a=R(3,7), c=R(1,a-1), b=R(-12,12), d=a*x+b-c*x; const o=opts(x,[-x,x+1,Math.round((d-b)/(a+c)),x*2]); return {q:a+"x "+(b<0?"− "+(-b):"+ "+b)+" = "+cx(c,"x")+" "+(d<0?"− "+(-d):"+ "+d)+". Que vaut x ?",c:o.c,a:o.a,m:(a-c)+"x = "+(d-b)+" → x = "+x+"."}; }},
 geo:{n:"Géométrie",k:"geo",f(){ const t=R(0,2);
   if(t===0){ const tr=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]), k=R(1,4); const a=tr[0]*k,b=tr[1]*k,h=tr[2]*k; const o=opts(h,[a+b,h+k,b+1,Math.round(Math.sqrt(a*a+b*b)*10)/10+1]); return {q:"Triangle rectangle : côtés de l’angle droit "+a+" et "+b+". Hypoténuse ?",c:o.c,a:o.a,m:"Triplet "+tr.join("-")+" × "+k+" → "+h+"."}; }
   if(t===1){ const r=R(2,12); const o=opts(2*r+"π",[r+"π",r*r+"π",4*r+"π",r*r*2+"π"]); return {q:"Un disque a une aire de "+r*r+"π cm². Son périmètre ?",c:o.c.map(x=>x+" cm"),a:o.a,m:"r² = "+r*r+" → r = "+r+" ; périmètre 2πr = "+2*r+"π."}; }
   const k=R(2,4), d=P(["l’aire","le volume"]), e=d==="l’aire"?2:3, ans=Math.pow(k,e); const o=opts(ans,[k,k*e,Math.pow(k,5-e),ans+1]); return {q:"On multiplie toutes les longueurs d’un solide par "+k+". Par combien est multiplié "+d+" ?",c:o.c,a:o.a,m:"Longueurs × k → aires × k², volumes × k³ : "+k+"^"+e+" = "+ans+"."}; }},
 denb:{n:"Dénombrement",k:"denb",f(){ const t=R(0,3), n=R(5,12);
   if(t===0){ const ans=n*(n-1)/2; const o=opts(ans,[n*(n-1),n*n,ans+n,2*n]); return {q:n+" personnes se serrent toutes la main une fois. Combien de poignées de main ?",c:o.c,a:o.a,m:n+" × "+(n-1)+" ÷ 2 = "+ans+" (on divise par 2 : A–B = B–A)."}; }
   if(t===1){ const ans=n*(n-1)*(n-2); const o=opts(ans,[ans/6,n*n*n,3*n,ans/2]); return {q:n+" coureurs : combien de podiums différents (or, argent, bronze) ?",c:o.c,a:o.a,m:"L’ordre compte : "+n+" × "+(n-1)+" × "+(n-2)+" = "+ans+"."}; }
   if(t===2){ const ans=n*(n-1)*(n-2)/6; const o=opts(ans,[n*(n-1)*(n-2),ans*2,3*n,n*(n-1)/2]); return {q:"Combien de comités de 3 personnes peut-on former parmi "+n+" ?",c:o.c,a:o.a,m:"L’ordre ne compte pas : "+n+" × "+(n-1)+" × "+(n-2)+" ÷ 6 = "+ans+"."}; }
   const w=P(["CRANE","PLUME","BRISE","TIGRE","LIVRE","SOLDE"]).slice(0,R(4,5)); const ans=fact(w.length); const o=opts(ans,[w.length*w.length,ans/2,ans*w.length,Math.pow(2,w.length)]); return {q:"Combien d’anagrammes (avec ou sans sens) du mot "+w+" ?",c:o.c,a:o.a,m:w.length+" lettres toutes différentes : "+w.length+"! = "+ans+"."}; }},
 prob:{n:"Probabilités",k:"denb",f(){ const t=R(0,1);
   if(t===0){ const s=R(4,10); let n=0; for(let a=1;a<=6;a++) for(let b=1;b<=6;b++) if(a+b===s) n++; const g=gcd(n,36), ans=(n/g)+"/"+(36/g); const o=strOpts(ans,[(n+1)+"/36","1/11","1/6",n+"/21"],FP); return {q:"On lance deux dés. Probabilité que la somme fasse "+s+" ?",c:o.c,a:o.a,m:n+" couples ordonnés sur 36 → "+ans+"."}; }
   const r=R(2,5), b=R(2,5), N=r+b, num=r*(r-1), den=N*(N-1), g=gcd(num,den), ans=(num/g)+"/"+(den/g), wr=r*r, wd=N*N, g2=gcd(wr,wd); const o=strOpts(ans,[(wr/g2)+"/"+(wd/g2),r+"/"+N,(r-1)+"/"+N,"1/"+N],FP); return {q:"Une urne contient "+r+" boules rouges et "+b+" bleues. On tire 2 boules sans remise. Probabilité qu’elles soient toutes les deux rouges ?",c:o.c,a:o.a,m:r+"/"+N+" × "+(r-1)+"/"+(N-1)+" = "+ans+". Sans remise : la 2e fraction change."}; }},
 arith:{n:"Arithmétique",k:"arith",f(){ const t=R(0,2);
   if(t===0){ const b=P([2,3,7,8,9]), e=R(20,2030); const cyc=[]; let x=b%10; for(let i=0;i<4;i++){ cyc.push(x); x=(x*b)%10; } const ans=cyc[(e-1)%4]; const o=opts(ans,[b%10,cyc[(e)%4],cyc[(e+1)%4],(ans+5)%10]); return {q:"Chiffre des unités de "+b+"^{"+e+"} ?",c:o.c,a:o.a,m:"Cycle des unités : "+cyc.join(", ")+" ; "+e+" = 4 × "+Math.floor((e-1)/4)+" + "+(((e-1)%4)+1)+" → "+ans+"."}; }
   if(t===1){ const a=P([4,6,8,9,10,12,15,18]), b=P([6,10,12,14,15,20,21,24]); if(a===b) throw 0; const l=a*b/gcd(a,b); const o=opts(l,[a*b,gcd(a,b),l*2,a+b]); return {q:"Deux phares clignotent toutes les "+a+" s et toutes les "+b+" s. Ils viennent de clignoter ensemble. Dans combien de secondes recommencent-ils ?",c:o.c.map(x=>x+" s"),a:o.a,m:"PPCM("+a+", "+b+") = "+l+"."}; }
   const ps=P([[2,3,3,1],[2,2,3,2],[2,4,3,1],[2,1,5,2],[3,2,5,1],[2,3,5,1]]); const n=Math.pow(ps[0],ps[1])*Math.pow(ps[2],ps[3]), ans=(ps[1]+1)*(ps[3]+1); const o=opts(ans,[ps[1]+ps[3],ps[1]*ps[3],ans+2,ans-1]); return {q:"Combien de diviseurs positifs a "+n+" ?",c:o.c,a:o.a,m:n+" = "+ps[0]+"^{"+ps[1]+"} × "+ps[2]+"^{"+ps[3]+"} → ("+ps[1]+" + 1)("+ps[3]+" + 1) = "+ans+"."}; }},
 fin:{n:"Intérêts",k:"fin",f(){ const t=R(0,1);
   if(t===0){ const c=P([1000,2000,5000,4000]), r=P([10,20]); const v=Math.round(c*Math.pow(1+r/100,2)); const o=opts(v,[c*(1+2*r/100),Math.round(c*(1+r/100)),c*2,v+100]); return {q:c+" € placés à "+r+" % par an, intérêts composés. Valeur au bout de 2 ans ?",c:o.c.map(x=>x+" €"),a:o.a,m:c+" × "+fr(1+r/100)+"² = "+v+" €. Les intérêts simples ("+c*(1+2*r/100)+" €) sont le piège."}; }
   const r=P([3,4,6,8,9,12]), ans=72/r; const o=opts(ans,[100/r,r,ans*2,ans+2].map(x=>Math.round(x))); return {q:"À "+r+" % par an (intérêts composés), en combien d’années un capital double-t-il environ ?",c:o.c.map(x=>x+" ans"),a:o.a,m:"Règle de 72 : 72 ÷ "+r+" ≈ "+ans+" ans."}; }},
 suite:{n:"Sommes de suites",k:"suite",f(){ const t=R(0,1);
   if(t===0){ const p=R(2,5), n=R(10,25), last=p*n, s=p*n*(n+1)/2; const o=opts(s,[n*(p+last)/2+last,p*n*n,s+p,(n+1)*(p+last)/2]); return {q:"Combien vaut "+p+" + "+2*p+" + "+3*p+" + … + "+last+" ?",c:o.c,a:o.a,m:n+" termes × ("+p+" + "+last+") ÷ 2 = "+s+"."}; }
   const n=R(8,30), last=2*n-1; const o=opts(n*n,[n*(n+1),(n-1)*n,last*n,n*n+n]); return {q:"Combien vaut 1 + 3 + 5 + … + "+last+" ?",c:o.c,a:o.a,m:"Il y a "+n+" impairs ; leur somme vaut "+n+"² = "+n*n+"."}; }},
 cm:{n:"Conditions minimales",k:"cm-alg",f(){ const t=R(0,5), C=CM_CH.slice();
   const mk=(q,a,m,k)=>({q,c:C,a,m,k:k||"cm-alg"});
   if(t===0){ const x=R(2,9), a=R(2,5), b=R(1,9); return mk("Que vaut x ?\n(1) "+a+"x + "+b+" = "+(a*x+b)+"\n(2) x² = "+x*x,0,"(1) : x = "+x+" ✓. (2) : x = "+x+" ou −"+x+" ✗. A."); }
   if(t===1){ const x=R(2,9), y=R(1,x-1); return mk("Que vaut x ?\n(1) x + y = "+(x+y)+"\n(2) x − y = "+(x-y),2,"Chacune seule a une infinité de solutions ; ensemble x = "+x+". C."); }
   if(t===2){ const s=R(4,12), k=R(2,5); return mk("Que vaut x + y ?\n(1) "+k+"x + "+k+"y = "+k*s+"\n(2) x = "+R(1,s-1)+"y",0,"(1) : x + y = "+s+" ✓. (2) : un rapport, sans valeur ✗. A."); }
   if(t===3){ const n=R(2,5); return mk("x est un réel. x est-il positif ?\n(1) x² = "+n*n+"\n(2) x³ = −"+n*n*n,1,"(1) : "+n+" ou −"+n+" ✗. (2) : x = −"+n+", réponse « non » certaine ✓. B."); }
   if(t===4){ const c=R(3,9); return mk("Quelle est l’aire d’un carré ?\n(1) Sa diagonale mesure "+c+"√2 cm.\n(2) Son périmètre mesure "+4*c+" cm.",3,"(1) : côté "+c+" ✓. (2) : côté "+c+" ✓. D.","cm-geo"); }
   const p=R(2,6)*10; return mk("Quel est le prix actuel d’un article ?\n(1) Il a augmenté de "+p+" %.\n(2) Le mois précédent, il avait baissé de "+(p/2)+" %.",4,"Uniquement des taux : aucun prix de référence ✗. E.","cm-pct"); }},
 dom:{n:"Dominos",k:"l-dom",f(){ const a=R(0,6), b=R(0,6), da=P([1,2,-1,3]), db=P([1,-1,2,-2,3]); const s=[0,1,2,3].map(i=>D(a+i*da,b+i*db)).join(" "), ans=D(a+4*da,b+4*db);
   const w=[D(b+4*db,a+4*da),D(a+4*da,b+3*db),D(a+3*da,b+4*db),D(a+4*da+1,b+4*db)]; const o=strOpts(ans,w); if(o.c.length<5) throw 0; return {q:"Quel domino complète la suite ?\n"+s+" [D:?|?]",c:o.c,a:o.a,m:"Haut "+(da>0?"+":"")+da+", bas "+(db>0?"+":"")+db+", en tournant de 0 à 6 (après 6 vient 0)."}; }},
 cart:{n:"Cartes",k:"l-cart",f(){ const S4=["H","S","D","C"], cy=R(2,3), suits=S4.slice(0,cy), v0=R(1,3), d=R(1,2); if(v0+4*d>10) throw 0; const card=i=>"[C:"+(v0+i*d)+suits[i%cy]+"]";
   const ans=card(4), w=["[C:"+(v0+4*d)+suits[3%cy]+"]","[C:"+(v0+3*d)+suits[4%cy]+"]","[C:"+(v0+4*d+1)+suits[4%cy]+"]","[C:"+(v0+4*d)+S4[3]+"]"]; const o=strOpts(ans,w); if(o.c.length<5) throw 0;
   return {q:"Quelle carte complète la suite ?\n"+[0,1,2,3].map(card).join(" ")+" [C:?]",c:o.c,a:o.a,m:"Valeur +"+d+" ; couleurs en boucle tous les "+cy+" : la 5e carte reprend la couleur n°"+(4%cy+1)+"."}; }},
 intr:{n:"Intrus",k:"l-intrus",f(){ const t=R(0,2); let L,bad,m;
   if(t===0){ const b=R(3,8); L=[0,1,2,3].map(i=>(b+i)*(b+i)); bad=L[2]+P([1,-1,2,3]); m="Les autres sont des carrés : "+L.join(", ")+"."; }
   else if(t===1){ const k=P([6,7,8,9,11,12]), s=R(2,5); L=[0,1,2,3].map(i=>k*(s+i)); bad=L[1]+P([1,2,-1]); m="Les autres sont des multiples de "+k+"."; }
   else { L=shuffle([11,13,17,19,23,29,31,37,41,43,47]).slice(0,4); bad=P([21,27,33,39,49,51,57,91]); m="Les autres sont des nombres premiers ; "+bad+" ne l’est pas."; }
   const all=shuffle(L.concat([bad])); return {q:"Quel nombre est l’intrus ?\n"+all.join(" · "),c:all.map(String),a:all.indexOf(bad),m}; }}
});
})();
