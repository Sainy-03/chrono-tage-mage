/* ================= Calcul rapide : 30 techniques de calcul mental, chacune avec règle, preuve, exemple et entraînement chronométré à réponse tapée =================
   Les techniques sont des identités algébriques classiques (dont deux méthodes dites « védiques » : duplex et multiplication croisée). Chaque générateur calcule lui-même la réponse et les étapes. */
(function(){
const nb=n=>{ const s=String(Math.round(n*1e6)/1e6).replace(".",","), i=s.indexOf(","), a=i<0?s:s.slice(0,i); return a.replace(/\B(?=(\d{3})+(?!\d))/g," ")+(i<0?"":s.slice(i)); };
const sg=d=>d<0?"− "+(-d):"+ "+d;
function carry(cols){ /* colonnes de gauche à droite → nombre, avec le détail des retenues */
  const st=[]; let c=0, out=""; for(let i=cols.length-1;i>=0;i--){ const v=cols[i]+c; if(i>0){ out=(v%10)+out; if(v>9||c) st.push((c?cols[i]+" + "+c+" (retenue) = "+v:v)+" → on écrit "+(v%10)+(v>9?", on retient "+Math.floor(v/10):"")); c=Math.floor(v/10); } else out=v+out; }
  return {n:+out,st}; }
/* Schéma en une ligne : étapes reliées par des flèches légendées. L = [texte, légende de la flèche qui suit] */
const flow=L=>'<div class="flow">'+L.map(([x,w],i)=>'<span class="fc'+(i===L.length-1?' g':'')+'">'+esc(x)+'</span>'+(i<L.length-1?'<span class="fa">'+(w?'<small style="font-size:12px;max-width:none">'+esc(w)+'</small>':'')+'→</span>':'')).join("")+'</div>';
/* Triangles pythagoriciens : trois côtés entiers et un angle droit. Dessin à l’échelle, u = côté cherché (0, 1 ou 2) */
const TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]], gcd=(a,b)=>b?gcd(b,a%b):a;
const trg=(a,b,c,u)=>{ const w=190, s=Math.min(w/b,110/a), W=b*s, H=Math.max(a*s,34), x=44, y=14, L=[a,b,c].map((v,i)=>i===u?"?":v), t=(X,Y,i,an)=>'<text x="'+X+'" y="'+Y+'" text-anchor="'+an+'" font-size="19" font-weight="800" fill="'+(i===u?"var(--red)":i===2?"var(--accent)":"var(--ink)")+'">'+L[i]+'</text>';
  return '<svg viewBox="0 0 270 '+(H+44)+'" class="trg" role="img" aria-label="Triangle rectangle, côtés '+L[0]+' et '+L[1]+', hypoténuse '+L[2]+'"><path d="M'+x+' '+y+'V'+(y+H)+'H'+(x+W)+'Z" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M'+x+' '+y+'L'+(x+W)+' '+(y+H)+'" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/><path d="M'+x+' '+(y+H-13)+'h13v13" fill="none" stroke="var(--ink)" stroke-width="2"/>'+t(x-8,y+H/2+7,0,"end")+t(x+W/2,y+H+23,1,"middle")+t(x+W/2+12,y+H/2-7,2,"start")+'</svg>'; };
const MULT={3:"6-8-10 · 9-12-15 · 12-16-20 · 15-20-25 · 30-40-50",5:"10-24-26 · 15-36-39 · 20-48-52",8:"16-30-34",7:"14-48-50",20:"40-42-58",9:"rare au test"};
const triAll=()=>'<div class="trs">'+TRI.map(([a,b,c],i)=>'<div class="trc'+(i<3?" top":"")+'"><b>'+a+' - '+b+' - '+c+'</b>'+trg(a,b,c)+'<span>'+a+'² + '+b+'² = '+a*a+' + '+b*b+' = '+c*c+' = '+c+'²</span><em>'+(MULT[a]==="rare au test"?MULT[a]:'Agrandis : '+MULT[a])+'</em></div>').join("")+'</div><p class="small" style="margin:0"><b>Piège :</b> avec 4 et 5, vérifie où est l’angle droit. Si 5 est le plus grand côté, l’autre vaut 3. Si 4 et 5 touchent l’angle droit, le grand côté vaut √41, pas 3.</p>';
/* Barres comparées : L = [nom, valeur, texte, 1 si c’est la réponse] */
const bars=L=>{ const m=Math.max(...L.map(x=>x[1])); return '<div class="rbs">'+L.map(x=>'<div class="rb'+(x[3]?" g":"")+'"><span>'+esc(x[0])+'</span><i><u style="width:'+Math.max(6,100*x[1]/m).toFixed(1)+'%"></u></i><b>'+esc(x[2])+'</b></div>').join("")+'</div>'; };
const T=[
 {id:"duo",n:"Travailler à deux",cat:"Raccourcis de problèmes",tgt:12,
  r:"Seul, l’un met a heures et l’autre b heures. Ensemble : (a × b) ÷ (a + b).",
  why:"En 1 heure, le premier fait 1/a du travail et le second 1/b. Ensemble : 1/a + 1/b = (a + b)/(a × b) du travail par heure. Le temps est l’inverse : (a × b)/(a + b).",
  when:"Deux robinets, deux ouvriers, deux machines. Contrôle rapide : la réponse est toujours plus petite que le plus rapide des deux.",
  g(){ const [a,b]=pick([[3,6],[4,12],[6,12],[10,15],[12,24],[20,30],[8,24],[6,30],[5,20],[9,18],[15,30],[12,36],[10,40],[14,35],[21,28],[24,40]]), x=a*b/(a+b); return {q:"Seuls : "+a+" h et "+b+" h. Ensemble, en heures",a:x,v:bars([["Le 1er seul",a,a+" h"],["Le 2e seul",b,b+" h"],["Ensemble",x,x+" h",1]]),s:["Multiplie : "+a+" × "+b+" = "+a*b+".","Additionne : "+a+" + "+b+" = "+(a+b)+".","Divise : "+a*b+" ÷ "+(a+b)+" = "+x+".","Vérifie : "+x+" est plus petit que "+a+". C’est normal, à deux on va plus vite."]}; }},
 {id:"allret",n:"Vitesse moyenne aller-retour",cat:"Raccourcis de problèmes",tgt:15,
  r:"Aller à la vitesse a, retour à la vitesse b, même distance. Moyenne : (2 × a × b) ÷ (a + b).",
  why:"Pour une distance d, le temps total est d/a + d/b et on a fait 2d. Vitesse moyenne = 2d ÷ (d/a + d/b). La distance d s’annule et il reste 2ab/(a + b).",
  when:"Dès que tu lis « aller » et « retour ». Le piège est la moyenne simple (a + b) ÷ 2 : elle est toujours trop grande, car on roule plus longtemps à la vitesse lente.",
  g(){ const [a,b]=pick([[60,40],[30,60],[60,90],[40,120],[50,75],[20,30],[12,4],[10,15],[80,120],[36,18],[90,45],[15,30],[24,40],[70,30]]), x=2*a*b/(a+b); return {q:"Aller à "+a+" km/h, retour à "+b+" km/h. Moyenne en km/h",a:x,v:bars([["Vitesse lente",Math.min(a,b),Math.min(a,b)+" km/h"],["Vraie moyenne",x,nb(x)+" km/h",1],["Piège",(a+b)/2,nb((a+b)/2)+" km/h"],["Vitesse rapide",Math.max(a,b),Math.max(a,b)+" km/h"]]),s:["Haut : 2 × "+a+" × "+b+" = "+nb(2*a*b)+".","Bas : "+a+" + "+b+" = "+(a+b)+".","Divise : "+nb(2*a*b)+" ÷ "+(a+b)+" = "+nb(x)+".","Le piège est "+nb((a+b)/2)+", la moyenne simple."]}; }},
 {id:"note",n:"La note qu’il me faut",cat:"Raccourcis de problèmes",tgt:12,
  r:"J’ai n notes et une moyenne. Pour gagner d points, il faut : nouvelle moyenne + n × d.",
  why:"La nouvelle note doit d’abord valoir la nouvelle moyenne. En plus, elle doit donner d points à chacune des n anciennes notes : n × d.",
  when:"« Quelle note faut-il au prochain contrôle ? », « un salarié arrive et la moyenne monte ».",
  g(){ const n=ri(3,6), m=ri(9,13), d=pick([.5,1,1,.5,1.5]), x=m+d+n*d; if(x>20) return this.g(); return {q:n+" notes, moyenne "+m+". Note pour passer à "+nb(m+d),a:x,v:flow([[nb(m+d),"nouvelle moyenne"],["+ "+n+" × "+nb(d),"points à donner"],[nb(x),""]]),s:["Il faut monter de "+nb(m+d)+" − "+m+" = "+nb(d)+".","Chacune des "+n+" notes demande "+nb(d)+" : "+n+" × "+nb(d)+" = "+nb(n*d)+".","Ajoute la nouvelle moyenne : "+nb(m+d)+" + "+nb(n*d)+" = "+nb(x)+".","Vérifie avec les totaux : "+(n+1)+" × "+nb(m+d)+" − "+n+" × "+m+" = "+nb(x)+"."]}; }},
 {id:"melange",n:"Mélange : la balance",cat:"Raccourcis de problèmes",tgt:18,
  r:"Mets les deux valeurs aux bouts et la moyenne entre les deux. Part du produit A = distance entre la moyenne et B, divisée par la distance totale.",
  why:"C’est comme une balance : plus la moyenne est proche de A, plus il y a de A. On obtient la formule en écrivant p × A + (1 − p) × B = moyenne, puis en isolant p.",
  when:"Mélange de cafés, d’alcools, de placements, moyenne de deux classes.",
  g(){ const p=pick([.2,.25,.4,.5,.6,.75,.8]), D=pick([10,20,40]), A=ri(5,20), B=A+D, m=p*A+(1-p)*B; if(m%1) return this.g(); return {q:"Café A à "+A+" €, café B à "+B+" €, mélange à "+m+" €. Part de A en %",a:p*100,v:'<div class="bal" role="img" aria-label="Moyenne '+m+' entre '+A+' et '+B+'"><i><s style="left:'+100*(m-A)/D+'%"></s></i><div><span>A<br><b>'+A+' €</b></span><span>B<br><b>'+B+' €</b></span></div><p>mélange : <b>'+m+' €</b></p></div>',s:["Distance totale : "+B+" − "+A+" = "+D+".","Pour la part de A, prends la distance de l’autre côté : "+B+" − "+m+" = "+(B-m)+".","Divise : "+(B-m)+" ÷ "+D+" = "+nb(p)+", soit "+nb(p*100)+" %.","Vérifie : le mélange est "+(p>.5?"plus proche de A, donc il y a plus de A.":p<.5?"plus proche de B, donc il y a moins de A.":"au milieu, donc moitié-moitié.")]}; }},
 {id:"cent",n:"Prendre 100",cat:"Raccourcis de problèmes",tgt:12,
  r:"Pas de prix dans l’énoncé ? Imagine 100. Applique les hausses et les baisses l’une après l’autre. L’écart avec 100 est la réponse en %.",
  why:"Un pourcentage est une part de 100. Si on part de 100, le résultat se lit tout de suite, et le vrai prix ne change rien.",
  when:"« Un prix augmente de 20 %, puis baisse de 10 % ». Le piège est d’additionner les pourcentages.",
  g(){ const a=pick([10,20,25,30,40,50,60]), b=pick([-10,-20,10,20,-5,50]), x=100*(1+a/100)*(1+b/100), r=Math.round((x-100)*100)/100; if(r<=0) return this.g(); return {q:"+ "+a+" %, puis "+(b>0?"+ ":"− ")+Math.abs(b)+" %. Hausse totale en %",a:r,v:flow([["100","+ "+a+" %"],[nb(100+a),(b>0?"+ ":"− ")+Math.abs(b)+" %"],[nb(x),""]]),s:["Pars de 100. Après + "+a+" % : "+(100+a)+".",Math.abs(b)+" % de "+(100+a)+" = "+nb((100+a)*Math.abs(b)/100)+". On "+(b>0?"ajoute":"enlève")+" : "+nb(x)+".","De 100 à "+nb(x)+" : + "+nb(r)+" %.","Le piège est "+(a+b)+" % : on n’additionne pas les pourcentages."]}; }},
 {id:"avant",n:"Retrouver le prix d’avant",cat:"Raccourcis de problèmes",tgt:10,
  r:"Le prix final est connu : divise-le par (1 + hausse) ou par (1 − baisse). N’enlève jamais le pourcentage au prix final.",
  why:"Prix final = prix de départ × (1 + hausse). Pour revenir en arrière, on fait l’opération inverse : on divise.",
  when:"« Après une hausse de 25 %, il coûte 50 €. Combien coûtait-il ? »",
  g(){ const t=pick([25,20,50,10,-20,-10,-25,-50,-40]), C=ri(2,24)*(t%25===0?20:10), F=C*(100+t)/100; return {q:"Après "+(t>0?"+ ":"− ")+Math.abs(t)+" % : "+nb(F)+" €. Prix avant",a:C,v:flow([[nb(C)+" €","× "+nb(1+t/100)],[nb(F)+" €","÷ "+nb(1+t/100)],[nb(C)+" €",""]]),s:[(t>0?"Hausse de "+t+" % : × ":"Baisse de "+(-t)+" % : × ")+nb(1+t/100)+".","Pour revenir en arrière : "+nb(F)+" ÷ "+nb(1+t/100)+" = "+nb(C)+".","Vérifie : "+nb(C)+" × "+nb(1+t/100)+" = "+nb(F)+"."]}; }},
 {id:"renc",n:"Deux trains se croisent",cat:"Raccourcis de problèmes",tgt:12,
  r:"Ils vont l’un vers l’autre : additionne les vitesses. Temps = distance ÷ (a + b). S’ils vont dans le même sens : soustrais.",
  why:"En 1 heure, l’un avance de a km et l’autre de b km. L’espace entre eux diminue donc de a + b km par heure.",
  when:"Trains, voitures, coureurs, et poursuites (dans ce cas : écart ÷ (a − b)).",
  g(){ const a=ri(4,12)*10, b=ri(3,9)*10, h=pick([1,1.5,2,2.5,3]), t=Math.random()<.65||a<=b, v=t?a+b:a-b, D=v*h; return {q:t?D+" km entre eux, "+a+" et "+b+" km/h, face à face. Temps en heures":"Il a "+D+" km d’avance à "+b+" km/h. Je roule à "+a+" km/h. Temps en heures",a:h,v:flow([[a+(t?" + ":" − ")+b,"par heure"],[v+" km/h",D+" ÷ "+v],[nb(h)+" h",""]]),s:[(t?"Face à face : on additionne. ":"Même sens : on soustrait. ")+a+(t?" + ":" − ")+b+" = "+v+" km/h.","Divise : "+D+" ÷ "+v+" = "+nb(h)+" h.",h%1?nb(h)+" h = "+Math.floor(h)+" h 30.":"Vérifie : "+v+" × "+h+" = "+D+"."]}; }},
 {id:"mains",n:"Poignées de main",cat:"Raccourcis de problèmes",tgt:8,
  r:"n personnes se serrent toutes la main : n × (n − 1) ÷ 2.",
  why:"Chacun serre n − 1 mains. Mais une poignée de main se fait à deux : on l’a comptée deux fois. On divise donc par 2.",
  when:"Matchs d’un tournoi, segments entre des points, équipes de deux. Pour les diagonales d’un polygone : on enlève les n côtés.",
  g(){ const n=ri(5,21), x=n*(n-1)/2; return {q:n+" personnes, chacune serre la main de toutes les autres. Poignées de main",a:x,v:flow([[n+" × "+(n-1),"chacun avec les autres"],["÷ 2","compté deux fois"],[String(x),""]]),s:["Chaque personne serre "+(n-1)+" mains : "+n+" × "+(n-1)+" = "+n*(n-1)+".","Chaque poignée est comptée deux fois : "+n*(n-1)+" ÷ 2 = "+x+"."]}; }},
 {id:"gauss",n:"Additionner une longue suite",cat:"Raccourcis de problèmes",tgt:12,
  r:"Nombres régulièrement espacés : (premier + dernier) × combien il y en a ÷ 2.",
  why:"Associe le premier et le dernier, le deuxième et l’avant-dernier : chaque paire a la même somme. Il y a deux fois moins de paires que de nombres.",
  when:"1 + 2 + … + 50, sièges d’une salle, économies qui augmentent chaque mois.",
  g(){ const d=pick([1,1,2,3,5]), p=ri(1,6), n=ri(8,30), l=p+(n-1)*d, x=(p+l)*n/2; return {q:p+" + "+(p+d)+" + "+(p+2*d)+" + … + "+l,a:x,v:flow([[p+" + "+l,"une paire"],["= "+(p+l),"× "+n+" ÷ 2"],[nb(x),""]]),s:["Combien de nombres ? ("+l+" − "+p+") ÷ "+d+" + 1 = "+n+".","Premier + dernier : "+p+" + "+l+" = "+(p+l)+".","("+(p+l)+" × "+n+") ÷ 2 = "+nb(x)+".","Le piège : oublier le + 1 quand on compte les nombres."]}; }},
 {id:"unite",n:"Dernier chiffre d’une puissance",cat:"Raccourcis de problèmes",tgt:10,
  r:"Les derniers chiffres tournent en boucle de 4. Divise l’exposant par 4 et regarde le reste.",
  why:"Seul le dernier chiffre compte quand on multiplie. Pour 7 : 7, 9, 3, 1, puis on recommence. Reste 1, 2, 3 : on prend le 1er, 2e, 3e. Reste 0 : on prend le 4e.",
  when:"« Quel est le chiffre des unités de 7²³ ? » Sert aussi à éliminer des réponses sans finir le calcul.",
  g(){ const b=pick([2,3,7,8]), n=ri(9,60), C=[1,2,3,4].map(i=>b**i%10), r=n%4, x=C[(r+3)%4]; return {q:"Dernier chiffre de "+b+" puissance "+n,a:x,v:'<div class="cyc" role="img" aria-label="Boucle '+C.join(", ")+'">'+C.map((c,i)=>'<span class="'+(i===(r+3)%4?"g":"")+'"><small>reste '+((i+1)%4)+'</small><b>'+c+'</b></span>').join("")+'</div>',s:["La boucle de "+b+" : "+C.join(", ")+".",n+" ÷ 4 : 4 × "+Math.floor(n/4)+" = "+4*Math.floor(n/4)+", reste "+r+".","Reste "+r+" : on prend le "+(r===0?"4e":r===1?"1er":r+"e")+" chiffre de la boucle, "+x+"."]}; }},
 {id:"triplet",n:"Triangles pythagoriciens",cat:"Triangles",tgt:6,fig:triAll,
  r:"Divise les deux côtés par le même nombre. Si tu reconnais 3-4-5, 5-12-13 ou 8-15-17, le 3e côté est donné : remultiplie.",
  why:"Dans un triangle avec un angle droit : petit côté² + autre côté² = grand côté². Avec 3, 4, 5 : 9 + 16 = 25. Si tu agrandis le triangle 3 fois, les trois côtés sont multipliés par 3 : 9, 12, 15.",
  when:"Diagonale d’un rectangle, échelle contre un mur, distance en ligne droite, hauteur d’un triangle.",
  g(){ const r=Math.random(), B=TRI[r<.5?0:r<.72?1:r<.84?2:r<.92?3:r<.97?4:5], k=B[0]===3?ri(1,12):B[0]===5?ri(1,5):B[0]<9?ri(1,3):1, [a,b,c]=B.map(x=>x*k), u=pick([2,2,2,0,1]), A=[a,b,c], N=B.join("-"), kn=[0,1,2].filter(i=>i!==u), cot=u===2?"Hypoténuse":"3e côté";
   return {q:u===2?"Côtés "+a+" et "+b+", hypoténuse":"Hypoténuse "+c+", un côté "+A[1-u]+", l’autre",a:A[u],q3:trg(a,b,c,u),v:trg(a,b,c),s:(k>1?["Divise par "+k+" : "+A[kn[0]]+" ÷ "+k+" = "+B[kn[0]]+" et "+A[kn[1]]+" ÷ "+k+" = "+B[kn[1]]+".","Tu reconnais "+N+". Il manque "+B[u]+".","Remultiplie : "+B[u]+" × "+k+" = "+A[u]+"."]:["Tu reconnais "+N+", à savoir par cœur. "+cot+" : "+A[u]+"."]).concat(["Vérifie : "+nb(a*a)+" + "+nb(b*b)+" = "+nb(c*c)+", et "+c+"² = "+nb(c*c)+"."])}; }},
 {id:"fin5",n:"Carré d’un nombre qui finit par 5",cat:"Carrés",tgt:4,
  r:"Prends les dizaines k, calcule k × (k + 1), puis colle 25 derrière.",
  why:"(10k + 5)² = 100k² + 100k + 25 = 100 × k(k + 1) + 25.",
  when:"Aires, carrés dans Pythagore, vérifier une racine (√5 625 = 75).",
  g(){ const k=ri(1,11), n=10*k+5, a=n*n; return {q:n+"²",a,s:["Dizaines : "+k+", et "+k+" × "+(k+1)+" = "+k*(k+1)+".","On colle 25 : "+nb(a)+"."]}; }},
 {id:"car2",n:"Carré d’un nombre à deux chiffres",cat:"Carrés",tgt:10,
  r:"Coupe en dizaines + unités : (a + b)² = a² + 2ab + b².",
  why:"C’est l’identité remarquable (a + b)², avec a = la dizaine ronde et b = les unités.",
  when:"Tous les carrés de 11 à 99 qui ne sont pas dans tes cartes.",
  g(){ let n; do n=ri(11,99); while(n%5===0); const a=Math.floor(n/10)*10, b=n-a; return {q:n+"²",a:n*n,s:["("+a+" + "+b+")² = "+a+"² + 2 × "+a+" × "+b+" + "+b+"².","= "+nb(a*a)+" + "+nb(2*a*b)+" + "+b*b+" = "+nb(n*n)+"."]}; }},
 {id:"duplex",n:"Carré par le duplex (méthode védique)",cat:"Carrés",tgt:15,
  r:"Le duplex d’un chiffre seul est son carré ; de deux chiffres, 2 × leur produit ; de trois chiffres abc, 2ac + b². Pour ab : a² | 2ab | b². Pour abc : a² | 2ab | 2ac + b² | 2bc | c². Puis on reporte les retenues de droite à gauche.",
  why:"C’est le développement de (100a + 10b + c)², rangé colonne par colonne : chaque colonne regroupe les termes d’un même rang (centaines, dizaines…).",
  when:"Carrés à 3 chiffres (112², 243²…) ou à 2 chiffres sans décomposer.",
  g(){ const three=Math.random()<.55; let n; if(three){ do n=ri(101,329); while(n%10===0); } else { do n=ri(21,99); while(n%10===0); }
   const d=String(n).split("").map(Number), cols=d.length===2?[d[0]**2,2*d[0]*d[1],d[1]**2]:[d[0]**2,2*d[0]*d[1],2*d[0]*d[2]+d[1]**2,2*d[1]*d[2],d[2]**2], r=carry(cols);
   const lab=d.length===2?["a² = "+d[0]+"²","2ab = 2 × "+d[0]+" × "+d[1],"b² = "+d[1]+"²"]:["a²","2ab","2ac + b²","2bc","c²"];
   return {q:n+"²",a:n*n,s:["Colonnes ("+lab.join(" | ")+") : "+cols.join(" | ")+".",...r.st,"Résultat : "+nb(n*n)+"."]}; }},
 {id:"pres50",n:"Carré près de 50",cat:"Carrés",tgt:6,
  r:"Écart d à 50 : les centaines valent 25 + d, puis on écrit d² sur deux chiffres.",
  why:"(50 + d)² = 2 500 + 100d + d² = 100 × (25 + d) + d².",
  when:"Carrés de 41 à 59.",
  g(){ let d; do d=ri(-9,9); while(!d); const n=50+d, a=n*n; return {q:n+"²",a,s:["Écart à 50 : "+sg(d)+".","Centaines : 25 "+sg(d)+" = "+(25+d)+".","Puis "+Math.abs(d)+"² = "+String(d*d).padStart(2,"0")+" sur deux chiffres → "+nb(a)+"."]}; }},
 {id:"pres100",n:"Carré près de 100",cat:"Carrés",tgt:6,
  r:"Écart d à 100 : on écrit 100 + 2d, puis d² sur deux chiffres.",
  why:"(100 + d)² = 10 000 + 200d + d² = 100 × (100 + 2d) + d².",
  when:"Carrés de 88 à 112.",
  g(){ let d; do d=ri(-9,9); while(!d); const n=100+d, a=n*n; return {q:n+"²",a,s:["Écart à 100 : "+sg(d)+".","100 + 2 × ("+d+") = "+(100+2*d)+".","Puis "+Math.abs(d)+"² = "+String(d*d).padStart(2,"0")+" → "+nb(a)+"."]}; }},
 {id:"racine",n:"Racine d’un carré parfait",cat:"Carrés",tgt:10,
  r:"Le dernier chiffre donne deux candidats pour l’unité ; l’encadrement entre deux dizaines donne la dizaine ; on tranche avec le carré du nombre qui finit par 5.",
  why:"Un carré qui finit par 1 vient de 1 ou 9 ; par 4 → 2 ou 8 ; par 9 → 3 ou 7 ; par 6 → 4 ou 6 ; par 5 → 5 ; par 0 → 0.",
  when:"Racines dans Pythagore, aires de carrés, équations x² = …",
  g(){ let r; do r=ri(13,99); while(r%10===0||r%10===5); const N=r*r, u=r%10, t=Math.floor(r/10)*10, c=[1,2,3,4,6,7,8,9].filter(x=>x*x%10===N%10), m5=t+5;
   return {q:"√"+nb(N),a:r,s:[nb(N)+" finit par "+(N%10)+" → l’unité est "+c.join(" ou ")+".",t+"² = "+nb(t*t)+" < "+nb(N)+" < "+(t+10)+"² = "+nb((t+10)**2)+" → entre "+t+" et "+(t+10)+".",m5+"² = "+nb(m5*m5)+(N<m5*m5?" > "+nb(N)+" → la plus petite":" < "+nb(N)+" → la plus grande")+" : "+r+"."]}; }},
 {id:"croix",n:"Multiplication croisée (2 chiffres × 2 chiffres)",cat:"Multiplier",tgt:12,
  r:"ab × cd : à gauche a × c, au milieu a × d + b × c (en croix), à droite b × d. Puis les retenues de droite à gauche.",
  why:"(10a + b)(10c + d) = 100ac + 10(ad + bc) + bd : trois colonnes, centaines, dizaines, unités.",
  when:"N’importe quel produit de deux nombres à deux chiffres, sans poser l’opération.",
  g(){ const x=ri(12,98), y=ri(12,98), [a,b]=[Math.floor(x/10),x%10], [c,d]=[Math.floor(y/10),y%10], cols=[a*c,a*d+b*c,b*d], r=carry(cols);
   return {q:x+" × "+y,a:x*y,s:["Gauche "+a+" × "+c+" = "+a*c+" ; croix "+a+" × "+d+" + "+b+" × "+c+" = "+(a*d+b*c)+" ; droite "+b+" × "+d+" = "+b*d+".","Colonnes : "+cols.join(" | ")+".",...r.st,"Résultat : "+nb(x*y)+"."]}; }},
 {id:"diffcar",n:"Produit autour d’un nombre rond",cat:"Multiplier",tgt:6,
  r:"(m − k) × (m + k) = m² − k² : repère le milieu rond m.",
  why:"Identité remarquable : (m − k)(m + k) = m² − k².",
  when:"47 × 53, 38 × 42, 195 × 205 : deux nombres à égale distance d’un rond.",
  g(){ const m=ri(2,9)*10, k=ri(1,9), a=(m-k)*(m+k); return {q:(m-k)+" × "+(m+k),a,s:["Milieu "+m+", écart "+k+".",m+"² − "+k+"² = "+nb(m*m)+" − "+k*k+" = "+nb(a)+"."]}; }},
 {id:"diz10",n:"Même dizaine, unités qui font 10",cat:"Multiplier",tgt:5,
  r:"Dizaine a × (a + 1), puis produit des unités sur deux chiffres.",
  why:"(10a + b)(10a + 10 − b) = 100a(a + 1) + b(10 − b).",
  when:"43 × 47, 62 × 68, 91 × 99… (même dizaine, unités 1+9, 2+8, 3+7, 4+6, 5+5).",
  g(){ const a=ri(1,9), b=ri(1,9), x=10*a+b, y=10*a+10-b, p=x*y; return {q:x+" × "+y,a:p,s:["Même dizaine "+a+", unités "+b+" + "+(10-b)+" = 10.",a+" × "+(a+1)+" = "+a*(a+1)+", puis "+b+" × "+(10-b)+" = "+String(b*(10-b)).padStart(2,"0")+" → "+nb(p)+"."]}; }},
 {id:"pres100x",n:"Deux nombres proches de 100",cat:"Multiplier",tgt:8,
  r:"Écarts x et y à 100 (avec leur signe) : à gauche 100 + x + y, à droite x × y sur deux chiffres.",
  why:"(100 + x)(100 + y) = 100 × (100 + x + y) + xy.",
  when:"97 × 94, 103 × 106, 98 × 92 : pratique avec les coefficients 0,97 ou 1,03.",
  g(){ const s=Math.random()<.5?-1:1, x=s*ri(1,9), y=s*ri(1,9), p=(100+x)*(100+y); return {q:(100+x)+" × "+(100+y),a:p,s:["Écarts : "+sg(x)+" et "+sg(y)+".","Gauche : 100 "+sg(x)+" "+sg(y)+" = "+(100+x+y)+".","Droite : "+x+" × "+y+" = "+String(x*y).padStart(2,"0")+" → "+nb(p)+"."]}; }},
 {id:"x11",n:"× 11",cat:"Multiplier",tgt:4,
  r:"Pour ab × 11 : écarte a et b, et mets a + b au milieu (avec retenue si ça dépasse 9).",
  why:"ab × 11 = ab × 10 + ab : les chiffres se décalent et s’additionnent.",
  when:"Tous les × 11, et × 1,1 (une hausse de 10 %).",
  g(){ const n=ri(12,99), a=Math.floor(n/10), b=n%10, p=n*11; return {q:n+" × 11",a:p,s:["Additionne les deux chiffres de "+n+" : "+a+" + "+b+" = "+(a+b)+".",a+b>9?"Écarte le "+a+" et le "+b+", puis écris "+(a+b-10)+" au milieu. Le 1 de "+(a+b)+" s’ajoute au "+a+" : "+a+" + 1 = "+(a+1)+".":"Écarte le "+a+" et le "+b+", puis écris "+(a+b)+" au milieu.","Résultat : "+n+" × 11 = "+nb(p)+"."]}; }},
 {id:"x5",n:"× 5, × 25, × 50, × 125",cat:"Multiplier",tgt:5,
  r:"× 5 = × 10 ÷ 2 ; × 25 = × 100 ÷ 4 ; × 50 = × 100 ÷ 2 ; × 125 = × 1 000 ÷ 8.",
  why:"5 = 10/2, 25 = 100/4, 50 = 100/2, 125 = 1 000/8.",
  when:"Prix, quantités, pourcentages de 25 %, 12,5 %…",
  g(){ const [m,p,dv]=pick([[5,10,2],[25,100,4],[50,100,2],[125,1000,8]]), n=ri(12,96), a=n*m; return {q:n+" × "+m,a,s:[n+" × "+nb(p)+" = "+nb(n*p)+".","÷ "+dv+" → "+nb(a)+"."]}; }},
 {id:"divvirg",n:"Diviser par un nombre à virgule",cat:"Diviser",tgt:8,
  r:"Fais disparaître la virgule du diviseur (le nombre après ÷) : multiplie les DEUX nombres par 10, ou par 100 s’il a deux chiffres après la virgule. Puis divise normalement.",
  why:"Une division est une fraction : 3,6 ÷ 0,4 = 3,6/0,4. Si tu multiplies le haut et le bas par 10, la fraction garde la même valeur : 36/4 = 9. Rien à corriger à la fin.",
  when:"Vitesses (36 km en 0,4 h), prix au kilo, retrouver un prix de départ (÷ 1,2). Contrôle : diviser par moins de 1 donne toujours un résultat plus grand.",
  g(){ const D=pick([2,3,4,5,6,7,8,9,12,15]), p=pick([1,1,2]), P=10**p, k=Math.random()<.35?10*ri(2,9):ri(2,12), N=D*k, n=nb(N/P), d=nb(D/P);
   return {q:n+" ÷ "+d,a:k,v:flow([[n+" ÷ "+d,"les deux × "+P],[nb(N)+" ÷ "+D,""],[nb(k),""]]),s:[d+" a "+p+" chiffre"+(p>1?"s":"")+" après la virgule → on multiplie les deux nombres par "+P+".",n+" × "+P+" = "+nb(N)+" et "+d+" × "+P+" = "+D+".",nb(N)+" ÷ "+D+" = "+nb(k)+"."]}; }},
 {id:"divhaut",n:"Diviser un nombre à virgule par un entier",cat:"Diviser",tgt:8,
  r:"Oublie la virgule, divise, puis remets-la : autant de chiffres après la virgule qu’au départ.",
  why:"7,2, c’est 72 ÷ 10. Donc 7,2 ÷ 6 = (72 ÷ 6) ÷ 10 = 12 ÷ 10 = 1,2.",
  when:"Moyennes, prix à l’unité, partage d’une somme en euros.",
  g(){ let d,k; do { d=ri(3,9); k=ri(3,19); } while(d*k%10===0); const p=pick([1,1,2]), P=10**p, N=d*k, n=nb(N/P);
   return {q:n+" ÷ "+d,a:k/P,v:flow([[n+" ÷ "+d,"sans virgule"],[N+" ÷ "+d+" = "+k,"÷ "+P],[nb(k/P),""]]),s:["Sans la virgule : "+N+" ÷ "+d+" = "+k+".",n+" a "+p+" chiffre"+(p>1?"s":"")+" après la virgule → on divise par "+P+" : "+k+" ÷ "+P+" = "+nb(k/P)+"."]}; }},
 {id:"divfrac",n:"÷ 0,5, ÷ 0,25, ÷ 0,2, ÷ 0,125",cat:"Diviser",tgt:5,
  r:"Transforme la division en multiplication : ÷ 0,5 = × 2 ; ÷ 0,25 = × 4 ; ÷ 0,2 = × 5 ; ÷ 0,125 = × 8 ; ÷ 0,1 = × 10.",
  why:"0,25 est un quart. Diviser par 0,25, c’est demander combien de quarts il y a : 4 dans chaque unité, donc × 4.",
  when:"Un quart d’heure (0,25 h), une demi-heure (0,5 h), retrouver un total quand on connaît 20 % ou 25 %.",
  g(){ const [d,m]=pick([["0,5",2],["0,25",4],["0,2",5],["0,125",8],["0,1",10]]), n=ri(3,48);
   return {q:n+" ÷ "+d,a:n*m,v:flow([[n+" ÷ "+d,d+" = 1/"+m],[n+" × "+m,""],[nb(n*m),""]]),s:[d+" = 1/"+m+" : il y en a "+m+" dans chaque unité.","Donc ÷ "+d+" = × "+m+" : "+n+" × "+m+" = "+nb(n*m)+"."]}; }},
 {id:"div5",n:"÷ 5, ÷ 25, ÷ 125",cat:"Diviser",tgt:6,
  r:"÷ 5 = × 2 ÷ 10 ; ÷ 25 = × 4 ÷ 100 ; ÷ 125 = × 8 ÷ 1 000.",
  why:"Diviser par 5, c’est multiplier par 2/10 = 0,2 (de même 1/25 = 0,04 et 1/125 = 0,008).",
  when:"Moyennes sur 5 ou 25 valeurs, prix unitaires, fractions en décimaux.",
  g(){ const [d,m,p]=pick([[5,2,10],[25,4,100],[125,8,1000]]), n=ri(13,480), a=n/d; return {q:n+" ÷ "+d,a,s:[n+" × "+m+" = "+nb(n*m)+".","÷ "+nb(p)+" → "+nb(a)+"."]}; }},
 {id:"x9",n:"× 9, × 99, × 999",cat:"Multiplier",tgt:6,
  r:"× 9 = × 10 − une fois ; × 99 = × 100 − une fois ; × 999 = × 1 000 − une fois.",
  why:"9 = 10 − 1, 99 = 100 − 1, 999 = 1 000 − 1.",
  when:"Prix en 9,99 €, coefficients 0,99, × 0,9 (−10 %).",
  g(){ const [m,p]=pick([[9,10],[99,100],[999,1000]]), n=ri(12,89), a=n*m; return {q:n+" × "+m,a,s:[n+" × "+nb(p)+" = "+nb(n*p)+".","− "+n+" → "+nb(a)+"."]}; }},
 {id:"compens",n:"Arrondir puis corriger",cat:"Multiplier",tgt:8,
  r:"Remplace le nombre par le rond le plus proche, multiplie, puis retire (ou ajoute) l’écart × l’autre nombre.",
  why:"(R − e) × m = R × m − e × m.",
  when:"398 × 7, 49 × 6, 1 997 × 3 : un facteur tout près d’un rond.",
  g(){ const R=pick([20,30,40,50,60,70,80,90,100,200,300,400,500]), e=pick([-3,-2,-1,1,2]), n=R+e, m=ri(3,9), a=n*m; return {q:n+" × "+m,a,s:[n+" = "+R+" "+sg(e)+".",R+" × "+m+" = "+nb(R*m)+", puis "+sg(e*m)+" → "+nb(a)+"."]}; }},
 {id:"pctinv",n:"Inverser un pourcentage",cat:"Pourcentages",tgt:5,
  r:"x % de y = y % de x : choisis le sens le plus facile.",
  why:"x/100 × y = y/100 × x : la multiplication ne dépend pas de l’ordre.",
  when:"16 % de 25, 8 % de 50, 36 % de 75 : retourne-le, c’est immédiat.",
  g(){ const y=pick([25,50,20,75]), st={25:4,50:2,20:5,75:4}[y]; let x; do x=st*ri(2,24); while(x===y||x>96); const a=x*y/100; return {q:x+" % de "+y,a,s:["= "+y+" % de "+x+".",y+" % = "+{25:"÷ 4",50:"÷ 2",20:"÷ 5",75:"÷ 4 puis × 3"}[y]+" → "+nb(a)+"."]}; }}
];
const BY={}; T.forEach(t=>BY[t.id]=t);
const M=()=>S.meta.cr||(S.meta.cr={}); /* id → {b: meilleur score /10, t: temps moyen (s) de cette meilleure série, m: maîtrisée} */
const parse=s=>{ const v=String(s).replace(/\s/g,"").replace(",",".").replace("−","-"); return v===""||isNaN(+v)?null:+v; };

/* ---------- Page ---------- */
let OPEN=null;
window.pageCalcul=function(){
  const st=M(), done=T.filter(t=>st[t.id]&&st[t.id].m).length;
  let h='<section class="card stack"><p style="margin:0">'+T.length+' techniques de calcul mental utiles au TAGE MAGE. Pour chacune : la règle, pourquoi elle marche, un exemple corrigé, puis une série de 10 à taper au chrono.</p>'
   +'<div class="ubar"><i style="width:'+Math.round(100*done/T.length)+'%"></i></div><p class="tiny muted" style="margin:0">'+done+' / '+T.length+' maîtrisées (10/10 sous le temps cible).</p>'
   +'<button type="button" class="btn pri" data-act="c-mix">Série mélangée · 15 questions</button></section>';
  ["Raccourcis de problèmes","Triangles","Carrés","Multiplier","Diviser","Pourcentages"].forEach(cat=>{
    h+='<h2 class="sec">'+cat+'</h2><div class="stack">';
    T.filter(t=>t.cat===cat).forEach(t=>{ const s=st[t.id], op=OPEN===t.id, ex=op?t.g():null;
      h+='<article class="card stack crt'+(s&&s.m?" ok":"")+'"><button type="button" class="crh" data-act="c-open" data-id="'+t.id+'" aria-expanded="'+op+'"><span class="grow"><b>'+esc(t.n)+'</b><span class="tiny muted">'+(s?"meilleur : "+s.b+"/10 en "+s.t+" s par question"+(s.m?" · maîtrisée ✓":""):"pas encore travaillée")+' · cible '+t.tgt+' s</span></span><span aria-hidden="true">'+(op?"−":"+")+'</span></button>'
       +(op?(t.fig?t.fig():'')+'<p style="margin:0"><b>Règle :</b> '+esc(t.r)+'</p><p class="small" style="margin:0"><b>Pourquoi ça marche :</b> '+esc(t.why)+'</p><p class="small muted" style="margin:0"><b>Au TAGE MAGE :</b> '+esc(t.when)+'</p><div class="crex"><b>Exemple : '+esc(ex.q)+' = '+nb(ex.a)+'</b>'+(ex.v||'')+'<ol>'+ex.s.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol><button type="button" class="btn sm" data-act="c-open" data-id="'+t.id+'" data-keep="1">Autre exemple</button></div><button type="button" class="btn pri" data-act="c-go" data-id="'+t.id+'">S’entraîner · 10 questions</button>':'')+'</article>'; });
    h+='</div>'; });
  APP().innerHTML='<div class="stack">'+h+'</div>';
};

/* ---------- Série chronométrée à réponse tapée ---------- */
let SE=null;
function draw(){
  let box=document.getElementById("crs"); if(!box){ box=document.createElement("div"); box.id="crs"; box.className="rap"; document.body.appendChild(box); }
  if(!SE){ box.remove(); document.body.style.overflow=""; return; }
  document.body.style.overflow="hidden";
  const i=SE.i, n=SE.q.length, top='<div class="ses-top"><button type="button" class="btn sm" data-act="c-close" aria-label="Quitter">✕</button><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+i+'"><i style="width:'+Math.round(100*i/n)+'%"></i></div><span class="small muted">'+i+'/'+n+'</span></div>';
  if(i>=n){ const ok=SE.r.filter(x=>x.ok).length, avg=Math.round(SE.r.reduce((a,x)=>a+x.t,0)/n*10)/10;
    box.innerHTML='<div class="rap-in">'+top+'<div class="card stack"><h3 style="margin:0">Série terminée</h3><p class="sum-big" style="margin:0">'+ok+' / '+n+'</p><p class="small" style="margin:0">'+nb(avg)+' s par question en moyenne'+(SE.t?' (cible : '+SE.t.tgt+' s). '+(SE.mast?"Technique maîtrisée ✓":ok<n?"Vise 10/10 avant de chercher la vitesse.":"Tout juste : maintenant, accélère."):".")+'</p>'
     +(SE.r.some(x=>!x.ok)?'<div class="small"><b>À revoir :</b> '+SE.r.filter(x=>!x.ok).map(x=>esc(x.q)+" = "+nb(x.a)).join(" ; ")+'</div>':'')+'<div class="row"><button type="button" class="btn grow" data-act="c-again">Recommencer</button><button type="button" class="btn grow" data-act="c-close">Terminer</button></div></div></div>'; return; }
  const it=SE.q[i], R=SE.last;
  box.innerHTML='<div class="rap-in">'+top+'<div class="card stack" style="text-align:center"><span class="tiny muted">'+esc(BY[it.k].n)+'</span>'+(it.q3?(R?it.v:it.q3):'')+'<p class="crq"'+(it.q3?' style="font-size:20px"':'')+'>'+esc(it.q)+' = ?</p>'
   +(R?'<p class="res '+(R.ok?"ok":"ko")+'" style="margin:0">'+(R.ok?"Juste":"Faux : tu as mis "+esc(R.in))+' · '+nb(R.t)+' s</p><p class="crq">= '+nb(it.a)+'</p>'+COR.stepsBox(it.q,nb(it.a),it.s,R.ok,"c"+i+it.q)+'<button type="button" class="btn pri" data-act="c-next" id="crnext">Suivante</button>'
     :'<form data-cr="1" class="stack"><input id="crin" class="inp" inputmode="decimal" autocomplete="off" aria-label="Ta réponse" placeholder="Ta réponse" style="text-align:center;font-size:22px"><button type="submit" class="btn pri">Valider</button></form>')+'</div></div>';
  const f=document.getElementById(R?"crnext":"crin"); if(f) f.focus(); if(!R) SE.t0=performance.now();
}
function start(ids,n,t){ const q=[]; for(let k=0;k<n;k++){ const id=ids[k%ids.length]; q.push(Object.assign({k:id},BY[id].g())); } SE={q:ids.length>1?shuffle(q):q,i:0,r:[],t,ids,n,last:null}; draw(); }
document.addEventListener("submit",e=>{ if(!e.target.closest("[data-cr]")||!SE) return; e.preventDefault();
  const v=parse(document.getElementById("crin").value); if(v===null){ toast("Tape un nombre."); return; }
  const it=SE.q[SE.i], t=Math.round((performance.now()-SE.t0)/100)/10, ok=Math.abs(v-it.a)<1e-9; SE.last={ok,t,in:document.getElementById("crin").value}; SE.r.push({ok,t,q:it.q,a:it.a});
  if(ok&&t<=BY[it.k].tgt){ SE.i++; SE.last=null; } /* juste et rapide : on enchaîne sans s’arrêter sur la correction */
  if(SE.i>=SE.q.length) finish(); draw(); });
function finish(){ if(!SE.t) return; const ok=SE.r.filter(x=>x.ok).length, avg=Math.round(SE.r.reduce((a,x)=>a+x.t,0)/SE.r.length*10)/10, st=M(), o=st[SE.t.id];
  SE.mast=ok===SE.q.length&&avg<=SE.t.tgt; if(!o||ok>o.b||(ok===o.b&&avg<o.t)||SE.mast) st[SE.t.id]={b:Math.max(ok,o?o.b:0),t:o&&o.b>ok?o.t:avg,m:SE.mast||!!(o&&o.m)}; if(window.JEU) JEU.hit("tk:"+SE.t.id,ok>=8); if(window.PROF) PROF.mark("calc"); touchMeta(); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-act^='c-']"); if(!b) return; const a=b.dataset.act;
  if(a==="c-open"){ OPEN=b.dataset.keep||OPEN!==b.dataset.id?b.dataset.id:null; pageCalcul(); return; }
  if(a==="c-go"){ start([b.dataset.id],10,BY[b.dataset.id]); return; }
  if(a==="c-mix"){ start(shuffle(T.map(t=>t.id)),15,null); return; }
  if(!SE) return;
  if(a==="c-next"){ SE.i++; SE.last=null; if(SE.i>=SE.q.length) finish(); draw(); return; }
  if(a==="c-again"){ start(SE.ids,SE.n,SE.t); return; }
  if(a==="c-close"){ SE=null; draw(); if(route()==="calcul") pageCalcul(); else render(); } });
window.CR={triAll,T,carry,nb,play:id=>start([id],10,BY[id])}; /* exposé pour les tests */
})();
